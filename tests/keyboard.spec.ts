import { expect, test, type Page } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { observeDemo } from "./demo-ready"
import {
  bodyCases,
  keyboardFocus,
  openPopup,
  popupCases,
  settled,
  visit,
} from "./popup-cases"

test.beforeEach(async ({ page }) => observeDemo(page))

type Stop = {
  done?: true
  id?: string
  name?: string
  problems?: string[]
  /** The composite widget the stop belongs to, when it is one of its items. */
  composite?: string | null
}

/**
 * Reads the focused element after a Tab. Runs in the page. A ring is a box
 * shadow with a spread of 2px or more, or a solid outline, on the element, a
 * pseudo-element, its thumb, its active OTP slot, an ancestor or a descendant.
 * Focus outside `root` ends the walk.
 */
function readStop(root: string): Stop {
  const el = document.activeElement as HTMLElement | null
  if (!el || el === document.body || !el.closest(root)) return { done: true }

  const tagged = el as HTMLElement & { __stop?: string }
  tagged.__stop ??= Math.random().toString(36).slice(2)
  const label =
    el.getAttribute("aria-label") ||
    (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 32)
  const name = `${el.closest("section[id]")?.id ?? ""} › ${el.tagName.toLowerCase()}${
    el.dataset.slot ? "[" + el.dataset.slot + "]" : ""
  } “${label}”`
  const problems: string[] = []

  // Native media controls and parts shown deliberately without styles (no
  // class at all) keep the browser's own focus indicator. A command palette's
  // field draws no ring by design: it holds the caret in an open palette.
  const exempt =
    el.matches("video, audio") ||
    (!!el.dataset.slot && !el.hasAttribute("class")) ||
    el.matches("[role=dialog] [data-variant=default] [data-slot=command-input]")

  const thumb = el.closest<HTMLElement>("[data-slot=slider-thumb]")
  const face = thumb ?? el
  const r = face.getBoundingClientRect()
  if (
    !face.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) ||
    r.width < 1 ||
    r.height < 1
  )
    problems.push("focus is on something you can't see")
  if (el.closest("[inert], [aria-hidden=true], [hidden]"))
    problems.push("focus is inside hidden content")
  if (!el.matches(":focus-visible")) problems.push("no :focus-visible")
  // `outline-none` also hides a focus outline set by width alone.
  const classes = typeof el.className === "string" ? el.className : ""
  if (
    /(^|\s)focus-visible:outline-\d/.test(classes) &&
    getComputedStyle(el).outlineStyle === "none"
  )
    problems.push("focus outline set but not drawn")

  function ring(node: Element, pseudo?: string) {
    const s = getComputedStyle(node, pseudo)
    let outer = 0
    let inset = 0
    if (s.boxShadow !== "none")
      for (const layer of s.boxShadow.split(/,(?![^(]*\))/)) {
        if (/\/ 0\)|rgba\(0, 0, 0, 0\)/.test(layer)) continue
        const n = layer.replace(/[a-z-]+\([^)]*\)/g, "").match(/-?[\d.]+px/g)
        const spread = parseFloat(n?.[3] ?? "0")
        // A spread of thousands of pixels is a scrim, like the cropper's.
        if (spread >= 50) continue
        if (layer.includes("inset")) inset = Math.max(inset, spread)
        else outer = Math.max(outer, spread)
      }
    if (s.outlineStyle !== "none" && s.outlineStyle !== "auto") {
      // A negative offset draws the outline inside the box.
      const width = parseFloat(s.outlineWidth)
      const reach = width + (parseFloat(s.outlineOffset) || 0)
      if (reach > 0) outer = Math.max(outer, reach)
      else inset = Math.max(inset, width)
    }
    return { outer, inset }
  }

  const candidates: [Element, string | undefined][] = [
    [el, undefined],
    [el, "::before"],
    [el, "::after"],
  ]
  if (thumb) candidates.push([thumb, undefined])
  const otp = el
    .closest("[data-slot=otp-input]")
    ?.querySelector("[data-slot=otp-input-slot][data-active]")
  if (otp) candidates.push([otp, undefined])
  for (let p = el.parentElement, i = 0; p && i < 5; p = p.parentElement, i++)
    candidates.push([p, undefined])
  el.querySelectorAll("*").forEach((child) =>
    candidates.push([child, undefined])
  )

  let owner: Element | null = null
  let width = { outer: 0, inset: 0 }
  for (const [node, pseudo] of candidates) {
    const w = ring(node, pseudo)
    if (w.outer >= 2 || w.inset >= 2) {
      owner = node
      width = w
      break
    }
  }
  // A native range input draws its ring on the thumb pseudo-element.
  const nativeThumb =
    el.matches("input[type=range]") &&
    classes.includes("focus-visible:[&::-webkit-slider-thumb]:ring")
  if (!owner && !exempt && !nativeThumb) problems.push("no focus ring")

  if (owner && width.outer >= 2) {
    const o = owner.getBoundingClientRect()
    const box = {
      left: o.left - width.outer,
      top: o.top - width.outer,
      right: o.right + width.outer,
      bottom: o.bottom + width.outer,
    }
    // A resizable handle is a line, so its ends meet the panels' frame.
    const line = owner.getAttribute("role") === "separator"
    const tall = o.height > o.width
    // Nothing outside the top layer clips what is in it.
    for (
      let p = owner.parentElement;
      p && p !== document.body;
      p = p.matches(":popover-open, :modal") ? null : p.parentElement
    ) {
      const s = getComputedStyle(p)
      if (s.overflowX === "visible" && s.overflowY === "visible") continue
      const pr = p.getBoundingClientRect()
      const left = pr.left + parseFloat(s.borderLeftWidth)
      const top = pr.top + parseFloat(s.borderTopWidth)
      const margin =
        s.overflowX === "clip" ? parseFloat(s.overflowClipMargin) || 0 : 0
      const view = {
        left: left - margin,
        top: top - margin,
        right: left + p.clientWidth + margin,
        bottom: top + p.clientHeight + margin,
      }
      const sides: string[] = []
      if (s.overflowX !== "visible" && !(line && !tall)) {
        if (box.left < view.left - 1) sides.push("start")
        if (box.right > view.right + 1) sides.push("end")
      }
      if (s.overflowY !== "visible" && !(line && tall)) {
        if (box.top < view.top - 1) sides.push("top")
        if (box.bottom > view.bottom + 1) sides.push("bottom")
      }
      if (sides.length) {
        problems.push(
          `ring clipped at the ${sides.join(" and ")} by ${
            (p as HTMLElement).dataset.slot ??
            p.tagName.toLowerCase() +
              "." +
              [...p.classList].slice(0, 3).join(".")
          }`
        )
        break
      }
    }
  }

  // Composite widgets hold one tab stop for all their items.
  const items: Record<string, string> = {
    radiogroup: "[role=radio]",
    tablist: "[role=tab]",
    toolbar: "*",
    menubar: "[role=menuitem]",
    listbox: "[role=option]",
    tree: "[role=treeitem]",
    grid: "[role=gridcell], [role=gridcell] *",
    "toggle-group": "[data-slot=toggle]",
    timeline: "[data-slot=timeline-item]",
    "file-input-list": "[data-slot=file-input-item]",
  }
  let composite: Element | null = null
  for (
    let p = el.parentElement?.closest(
      "[role=radiogroup], [role=tablist], [role=toolbar], [role=menubar], [role=listbox], [role=tree], [role=grid], [data-slot=toggle-group], [data-slot=timeline], [data-slot=file-input-list]"
    );
    p;
    p = p.parentElement?.closest(
      "[role=radiogroup], [role=tablist], [role=toolbar], [role=menubar], [role=listbox], [role=tree], [role=grid], [data-slot=toggle-group], [data-slot=timeline], [data-slot=file-input-list]"
    )
  )
    composite = p
  let compositeId: string | null = null
  if (composite) {
    const kind =
      (composite as HTMLElement).dataset.slot === "toggle-group" ||
      (composite as HTMLElement).dataset.slot === "timeline" ||
      (composite as HTMLElement).dataset.slot === "file-input-list"
        ? (composite as HTMLElement).dataset.slot!
        : composite.getAttribute("role")!
    if (el.matches(items[kind])) {
      const c = composite as HTMLElement & { __stop?: string }
      c.__stop ??= Math.random().toString(36).slice(2)
      compositeId = `${c.__stop} ${kind} “${c.getAttribute("aria-label") ?? ""}”`
    }
  }

  return {
    id: tagged.__stop,
    name,
    problems: exempt
      ? problems.filter((p) => p !== "no :focus-visible")
      : problems,
    composite: compositeId,
  }
}

async function sweep(page: Page, name: string) {
  await visit(page, name, true)
  await page.evaluate(() => {
    const start =
      document.querySelector<HTMLElement>("main [data-specimen-action]") ??
      document.querySelector<HTMLElement>("main")!
    if (!start.matches("button, a")) start.tabIndex = -1
    start.focus()
  })
  const stops: Stop[] = []
  const seen = new Set<string>()
  let repeats = 0
  for (let i = 0; i < 300; i++) {
    await page.keyboard.press("Tab")
    const stop = await page.evaluate(readStop, "main")
    if (stop.done) break
    // Native date fields and media controls keep several stops inside one
    // element.
    if (seen.has(stop.id!)) {
      if (++repeats > 12) break
      continue
    }
    repeats = 0
    seen.add(stop.id!)
    stops.push(stop)
  }
  return stops
}

const pages = labEntries.map((entry) => entry.name)
const halves = [pages.slice(0, pages.length / 2), pages.slice(pages.length / 2)]

test.describe.configure({ mode: "parallel" })

for (const [half, names] of halves.entries()) {
  test(`every tab stop shows an unclipped ring on visible content (${half + 1} of 2)`, async ({
    page,
  }) => {
    test.setTimeout(150_000)
    for (const name of names) {
      const stops = await sweep(page, name)
      expect(stops.length, name).toBeGreaterThan(0)
      const problems = stops.flatMap((s) =>
        s.problems!.map((p) => `${s.name}: ${p}`)
      )
      expect.soft(problems, name).toEqual([])
      const count = new Map<string, number>()
      for (const s of stops)
        if (s.composite)
          count.set(s.composite, (count.get(s.composite) ?? 0) + 1)
      const extra = [...count]
        .filter(([, n]) => n > 1)
        .map(([c, n]) => `${c} has ${n} tab stops`)
      expect.soft(extra, name + " composite widgets").toEqual([])
    }
  })
}

test("invalid controls keep a visible focus ring", async ({ page }) => {
  const names = [
    "input",
    "textarea",
    "select",
    "combobox",
    "autocomplete",
    "number-input",
    "date-input",
    "time-input",
    "date-picker",
    "input-otp",
    "checkbox",
    "radio-group",
    "switch",
    "slider",
    "field",
  ]
  for (const name of names) {
    await visit(page, name, true)
    const controls = page.locator(
      "main [aria-invalid=true]:is(input, textarea, button, [tabindex='0'], [role=combobox], [role=spinbutton])"
    )
    const total = await controls.count()
    expect(total, name).toBeGreaterThan(0)
    for (let i = 0; i < total; i++) {
      const control = controls.nth(i)
      if (
        !(await control.isVisible()) &&
        !(await control.evaluate(
          (el) => !!el.closest("[data-slot=slider-thumb]")
        ))
      )
        continue
      await keyboardFocus(page, control)
      const [focused, rest] = await control.evaluate(async (el) => {
        // The ring is on the control, its thumb, its OTP slot or its group.
        const owner =
          el.closest("[data-slot=slider-thumb]") ??
          el
            .closest("[data-slot=otp-input]")
            ?.querySelector("[data-slot=otp-input-slot][data-active]") ??
          [el, el.parentElement, el.parentElement?.parentElement].find(
            (n) =>
              n && getComputedStyle(n).boxShadow.match(/ 0px 0px 0px [2-9]/)
          ) ??
          el
        const read = () => getComputedStyle(owner).boxShadow
        const shown = read()
        ;(el as HTMLElement).blur()
        // The OTP slot drops its active state on the next render.
        await new Promise<void>((done) =>
          requestAnimationFrame(() => requestAnimationFrame(() => done()))
        )
        return [shown, read()]
      })
      expect
        .soft(focused, `${name} invalid control ${i} changes on focus`)
        .not.toBe(rest)
      // The invalid focus ring is destructive at 60%; under half, it fades
      // into the error tint around it.
      const alpha = Math.max(
        0,
        ...[...focused.matchAll(/\/ ([\d.]+)\)[^,]* 0px 0px 0px [2-9]/g)].map(
          (m) => Number(m[1])
        )
      )
      expect
        .soft(alpha, `${name} invalid control ${i} ring strength`)
        .toBeGreaterThanOrEqual(0.5)
    }
  }
})

for (const c of popupCases) {
  test(`${c.name} opens from the keyboard and Escape returns focus to its trigger`, async ({
    page,
  }) => {
    const trigger = await openPopup(page, c)
    const popup = c.popup(page)
    await expect(popup).toBeVisible()
    await settled(page)
    if (c.focus === "popup")
      await expect
        .poll(() => popup.evaluate((el) => el.contains(document.activeElement)))
        .toBe(true)
    else await expect(trigger).toBeFocused()

    if (c.name === "toast") {
      // F6 reaches the toast without moving focus there on its own.
      await page.keyboard.press("F6")
      await expect
        .poll(() => popup.evaluate((el) => el.contains(document.activeElement)))
        .toBe(true)
    }

    if (c.modal) {
      // Every stop inside shows its ring, and Tab never leaves.
      await popup.evaluate((el) => el.setAttribute("data-test-root", ""))
      const problems = new Set<string>()
      for (const key of ["Tab", "Shift+Tab"])
        for (let i = 0; i < 12; i++) {
          await page.keyboard.press(key)
          const stop = await page.evaluate(readStop, "[data-test-root]")
          expect(stop.done, `${key} ${i + 1} stays in the ${c.name}`).toBe(
            undefined
          )
          for (const p of stop.problems!) problems.add(`${stop.name}: ${p}`)
        }
      expect.soft([...problems], c.name).toEqual([])
    }

    await page.keyboard.press("Escape")
    await expect(popup).toBeHidden()
    await expect(trigger).toBeFocused()
  })
}

for (const c of bodyCases) {
  test(`a ${c.name} body that scrolls with only text in it takes a tab stop`, async ({
    page,
  }) => {
    await openPopup(page, c)
    const popup = c.popup(page)
    await expect(popup).toBeVisible()
    await settled(page)
    const body = popup.locator(`[data-slot=${c.name}-body]`)
    await expect(body).toHaveAttribute("tabindex", "0")
    // The dialog's title names it.
    await expect(body).toHaveRole("group")
    const title = await popup.getAttribute("aria-labelledby")
    expect(title, "the dialog is named by its title").toBeTruthy()
    await expect(body).toHaveAccessibleName(
      (await page.locator(`[id="${title}"]`).innerText()).trim()
    )
    let reached = false
    for (let i = 0; i < 8 && !reached; i++) {
      await page.keyboard.press("Tab")
      reached = await body.evaluate((el) => el === document.activeElement)
    }
    expect(reached, "Tab reaches the body").toBe(true)
    await popup.evaluate((el) => el.setAttribute("data-test-root", ""))
    const stop = await page.evaluate(readStop, "[data-test-root]")
    expect(stop.problems, "its ring").toEqual([])
    const top = () => body.evaluate((el) => el.scrollTop)
    // Chromium drops a key that lands just as a smooth scroll comes to rest,
    // so PageDown waits for the ArrowDown scroll to end.
    await body.evaluate((el) => {
      const ended = new Promise((done) => {
        el.addEventListener("scrollend", done, { once: true })
        setTimeout(done, 2000)
      })
      Object.assign(el, { ended })
    })
    await page.keyboard.press("ArrowDown")
    await body.evaluate((el) => Reflect.get(el, "ended"))
    const down = await top()
    expect(down, "ArrowDown scrolls the body").toBeGreaterThan(0)
    await page.keyboard.press("PageDown")
    await expect.poll(top).toBeGreaterThan(down)
  })
}

test("a dialog body takes no tab stop while it holds a control or fits", async ({
  page,
}) => {
  // On a short window the sheet's form scrolls, but its fields are the stops.
  await page.setViewportSize({ width: 1080, height: 300 })
  await openPopup(
    page,
    popupCases.find((c) => c.name === "sheet")!
  )
  await settled(page)
  const form = page.getByRole("dialog").locator("[data-slot=sheet-body]")
  expect(
    await form.evaluate((el) => el.scrollHeight > el.clientHeight + 1),
    "the form scrolls"
  ).toBe(true)
  await expect(form).not.toHaveAttribute("tabindex")

  // A long list that fits a tall window needs no stop, until the window
  // shrinks and it scrolls.
  await page.setViewportSize({ width: 1080, height: 2400 })
  await openPopup(
    page,
    bodyCases.find((c) => c.name === "alert-dialog")!
  )
  await settled(page)
  const list = page
    .getByRole("alertdialog")
    .locator("[data-slot=alert-dialog-body]")
  expect(
    await list.evaluate((el) => el.scrollHeight > el.clientHeight + 1),
    "the list fits"
  ).toBe(false)
  await expect(list).not.toHaveAttribute("tabindex")
  await page.setViewportSize({ width: 1080, height: 600 })
  await expect(list).toHaveAttribute("tabindex", "0")
})

test("menus move by arrows, Home, End and typing, and skip into submenus", async ({
  page,
}) => {
  const c = popupCases.find((c) => c.name === "dropdown-menu")!
  const trigger = await openPopup(page, c)
  const menu = page.getByRole("menu")
  const focused = () =>
    page.evaluate(() => document.activeElement?.textContent?.trim() ?? "")
  await expect.poll(focused).toBe("New tab")
  await page.keyboard.press("End")
  const last = await focused()
  await page.keyboard.press("Home")
  await expect.poll(focused).toBe("New tab")
  await page.keyboard.press("ArrowUp")
  await expect.poll(focused).toBe(last)
  // Typing finds an item by name.
  await page.keyboard.press("p")
  await expect.poll(focused).toMatch(/^Print/)
  await page.keyboard.press("Home")
  await page.keyboard.press("ArrowDown")
  await expect.poll(focused).toMatch(/^Share/)
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("menu")).toHaveCount(2)
  await page.keyboard.press("ArrowLeft")
  await expect(page.getByRole("menu")).toHaveCount(1)
  await expect.poll(focused).toMatch(/^Share/)
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("composite widgets follow their arrow, Home and End keys", async ({
  page,
}) => {
  // Tab into the first widget of the example, then compare where each key
  // lands. `value` reads the widget's state after the keys.
  const active = () =>
    page.evaluate(() => {
      const el = document.activeElement as HTMLInputElement | null
      const id = el?.getAttribute("aria-activedescendant")
      const target = id ? document.getElementById(id) : el
      return (
        target?.getAttribute("aria-label") ||
        target?.textContent ||
        (target as HTMLInputElement | null)?.labels?.[0]?.textContent ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim()
    })

  /** `state` is a selector that matches once the keys land; `stays` keeps focus put. */
  type Check = [
    keys: string[],
    expected: string | RegExp,
    state?: string,
    stays?: boolean,
  ]
  const widgets: { name: string; start: string; checks: Check[] }[] = [
    {
      name: "radio-group",
      start: "#example [role=radio][tabindex='0']",
      checks: [
        [["ArrowDown"], /./, "[role=radio][aria-checked=true]:focus"],
        [["ArrowUp"], /./, "[role=radio][aria-checked=true]:focus"],
      ],
    },
    {
      name: "tabs",
      start: "#example [role=tab][aria-selected=true]",
      checks: [
        [["End"], /./, "[role=tab][aria-selected=true]:focus"],
        [["Home"], /./, "[role=tab][aria-selected=true]:focus"],
        [["ArrowRight"], /./, "[role=tab][aria-selected=true]:focus"],
      ],
    },
    {
      name: "toggle-group",
      start: "#example [data-slot=toggle][tabindex='0']",
      checks: [
        [["ArrowRight"], /./, "[data-slot=toggle]:focus"],
        [["Space"], /./, "[data-slot=toggle][aria-pressed=true]:focus", true],
      ],
    },
    {
      name: "segmented-control",
      start: "#example [role=radio][tabindex='0']",
      checks: [[["ArrowRight"], /./, "[role=radio][aria-checked=true]:focus"]],
    },
    {
      name: "toolbar",
      start: "#example [role=toolbar] [tabindex='0']",
      checks: [
        [["End"], /./, "[role=toolbar] :focus"],
        [["Home"], /./, "[role=toolbar] :focus"],
        [["ArrowRight"], /./, "[role=toolbar] :focus"],
      ],
    },
    {
      name: "menubar",
      start: "#example [role=menubar] [tabindex='0']",
      checks: [
        [["ArrowRight"], "Edit"],
        [["Home"], "File"],
      ],
    },
    {
      name: "listbox",
      start: "#example [role=option][tabindex='0']",
      checks: [
        [["End"], /./, "[role=option][aria-selected=true]:focus"],
        [["Home"], /./, "[role=option][aria-selected=true]:focus"],
      ],
    },
    {
      name: "tree",
      start: "#example [role=treeitem][tabindex='0']",
      checks: [
        [["ArrowDown"], /./, "[role=treeitem]:focus"],
        [["Home"], /./, "[role=treeitem]:focus"],
      ],
    },
    {
      name: "calendar",
      start: "#example [role=grid] [tabindex='0']",
      checks: [
        [["ArrowRight"], /./, "[role=grid] :focus"],
        [["PageDown"], /./, "[role=grid] :focus"],
      ],
    },
    {
      name: "timeline",
      start: "#example [data-slot=timeline-item][tabindex='0']",
      checks: [[["ArrowDown"], /./, "[data-slot=timeline-item]:focus"]],
    },
    {
      name: "rating",
      start: "#example [role=radio][tabindex='0']",
      checks: [[["ArrowRight"], /./, "[role=radio][aria-checked=true]:focus"]],
    },
  ]

  for (const w of widgets) {
    await visit(page, w.name)
    const start = page.locator(w.start).first()
    await keyboardFocus(page, start)
    let before = await active()
    for (const [keys, expected, state, stays] of w.checks) {
      for (const key of keys) await page.keyboard.press(key)
      const now = await active()
      if (typeof expected === "string")
        expect.soft(now, `${w.name} ${keys}`).toBe(expected)
      else {
        expect.soft(now, `${w.name} ${keys}`).toMatch(expected)
        if (stays) expect.soft(now, `${w.name} ${keys} stays`).toBe(before)
        else expect.soft(now, `${w.name} ${keys} moves`).not.toBe(before)
      }
      if (state)
        expect
          .soft(await page.locator(state).count(), `${w.name} ${keys} ${state}`)
          .toBe(1)
      before = now
    }
  }
})

test("a moving marquee holds still at its start for the keyboard", async ({
  page,
}) => {
  await visit(page, "marquee", true)
  const row = page.locator("main [data-slot=marquee-viewport]:has(a)").first()
  const track = row.locator("[data-slot=marquee-track]")
  // Carry the row most of a loop on, so its first items sit past the start,
  // where scrolling can't reach them.
  await track.evaluate((el) => {
    for (const a of el.getAnimations())
      a.currentTime = Number(a.effect!.getTiming().duration) * 0.8
  })
  const links = row.locator("[data-slot=marquee-content]:not([inert]) a")
  await keyboardFocus(page, links.first())
  const count = await links.count()
  for (let i = 0; i < count; i++) {
    if (i) await page.keyboard.press("Tab")
    await expect(links.nth(i)).toBeFocused()
    // The item and its 3px ring are inside the row's clip.
    const [item, box] = await Promise.all([
      links.nth(i).boundingBox(),
      row.boundingBox(),
    ])
    expect(item!.x - 3, `link ${i} start`).toBeGreaterThanOrEqual(box!.x - 0.5)
    expect(item!.x + item!.width + 3, `link ${i} end`).toBeLessThanOrEqual(
      box!.x + box!.width + 0.5
    )
  }
  // Leaving starts the row again.
  await page.keyboard.press("Tab")
  await expect
    .poll(() => track.evaluate((el) => el.getAnimations()[0]?.playState))
    .toBe("running")
})

test("state shown on screen is exposed to assistive technology", async ({
  page,
}) => {
  test.setTimeout(120_000)
  for (const { name } of labEntries) {
    await visit(page, name, true)
    const mismatches = await page.evaluate(() => {
      const out: string[] = []
      const describe = (el: Element) =>
        `${el.closest("section[id]")?.id} ${el.tagName.toLowerCase()}[${(el as HTMLElement).dataset.slot}] “${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 24)}”`
      for (const el of document.querySelectorAll("main [data-pressed]"))
        if (
          el.getAttribute("aria-pressed") !== "true" &&
          el.getAttribute("aria-checked") !== "true" &&
          el.getAttribute("aria-selected") !== "true"
        )
          out.push(describe(el) + " looks pressed without aria-pressed")
      for (const el of document.querySelectorAll(
        "main [data-checked]:is(button, [role])"
      ))
        if (
          el.getAttribute("aria-checked") !== "true" &&
          el.getAttribute("aria-selected") !== "true"
        )
          out.push(describe(el) + " looks checked without aria-checked")
      for (const el of document.querySelectorAll(
        "main [data-selected]:is([role=tab], [role=option], [role=treeitem], [role=gridcell])"
      ))
        if (el.getAttribute("aria-selected") !== "true")
          out.push(describe(el) + " looks selected without aria-selected")
      for (const el of document.querySelectorAll(
        "main :is(button, [role=button], a)[data-open]"
      ))
        if (
          el.getAttribute("aria-expanded") !== "true" &&
          !el.closest("[popover]")
        )
          out.push(describe(el) + " opens without aria-expanded")
      for (const el of document.querySelectorAll(
        "main [data-active]:is(a, button)"
      ))
        if (
          !el.hasAttribute("aria-current") &&
          !el.hasAttribute("aria-selected")
        )
          out.push(describe(el) + " marked active without aria-current")
      return out
    })
    expect.soft(mismatches, name).toEqual([])
    // A toggle keeps its name; aria-pressed says whether it is on.
    const renamed = await page.evaluate(async () => {
      const out: string[] = []
      const label = (el: Element) =>
        (el.getAttribute("aria-label") ?? el.textContent ?? "")
          .replace(/\s+/g, " ")
          .trim()
      const frame = () =>
        new Promise<void>((done) =>
          requestAnimationFrame(() => requestAnimationFrame(() => done()))
        )
      const toggles = [
        ...document.querySelectorAll<HTMLElement>(
          "main button[aria-pressed]:not(:disabled, [aria-disabled=true])"
        ),
      ].filter((el) => el.checkVisibility())
      for (const el of toggles) {
        const before = label(el)
        const pressed = el.getAttribute("aria-pressed")
        el.click()
        await frame()
        if (el.getAttribute("aria-pressed") === pressed) continue
        if (label(el) !== before)
          out.push(
            `${el.closest("section[id]")?.id} “${before}” becomes “${label(el)}” when pressed`
          )
        el.click()
        await frame()
      }
      return out
    })
    expect.soft(renamed, name + " toggles").toEqual([])
  }
})

test("streamed text stays out of live regions and the answer is announced once", async ({
  page,
}) => {
  const live =
    "[aria-live]:not([aria-live=off]), [role=log], [role=status], [role=alert], [role=marquee], [role=timer]"
  for (const name of [
    "message",
    "markdown",
    "conversation",
    "prompt-input",
    "chat",
  ]) {
    await visit(page, name, true)
    const streaming = page.locator(
      "main :is([data-status=streaming], [data-streaming])"
    )
    const quiet = await streaming.evaluateAll(
      (els, live) => els.filter((el) => el.closest(live)).length,
      live
    )
    expect.soft(quiet, name + " streaming text inside a live region").toBe(0)
  }

  await visit(page, "message", true)
  const announcer = page.locator("[data-ui-sdk-announcer]")
  const reply = page.locator("#status [data-from=assistant]").last()
  await page.getByRole("button", { name: "Start streaming" }).click()
  await expect(reply).toHaveAttribute("data-status", "streaming")
  await expect(reply).toHaveAttribute("aria-busy", "true")
  expect(await reply.evaluate((el, live) => !!el.closest(live), live)).toBe(
    false
  )
  const text = (await reply.innerText()).trim().slice(0, 40)
  await expect(announcer.filter({ hasText: text })).toHaveCount(0)
  await page.getByRole("button", { name: "Finish" }).click()
  await expect(reply).toHaveAttribute("data-status", "done")
  await expect(announcer.filter({ hasText: text })).toHaveCount(1)
})
