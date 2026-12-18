import { expect, test, type Page } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { observeDemo, waitForDemo } from "./demo-ready"

// Windows high contrast replaces every author color with a few system colors
// and drops shadows and gradients. Each page is read with its own colors,
// then forced, so a state or shape that only color told apart shows up.
test.use({ reducedMotion: "reduce" })
test.describe.configure({ mode: "parallel" })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  await observeDemo(page)
})

async function visit(page: Page, path: string) {
  const response = await page.goto("/lab/" + path, {
    waitUntil: "domcontentloaded",
  })
  expect(response?.status(), path).toBe(200)
  await waitForDemo(page)
  // Colors switch at once, so nothing is read halfway through a fade.
  await page.addStyleTag({
    content: "*, ::before, ::after { transition: none !important }",
  })
  await settle(page)
}

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    // Entrances run to their end; spinners and other loops never do.
    const ending = document.getAnimations().filter((animation) => {
      const end = animation.effect?.getComputedTiming().endTime
      return typeof end === "number" && Number.isFinite(end)
    })
    await Promise.race([
      Promise.all(
        ending.map((animation) => animation.finished.catch(() => {}))
      ),
      new Promise((done) => setTimeout(done, 2000)),
    ])
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done()))
    )
  })
}

type Pass = "own colors" | "forced" | "forced dark"

/**
 * The first pass, in the page's own colors, notes every shape painted only by
 * a background, every surface edged only by a shadow, and every state that
 * looks different from a sibling without it. The forced passes check those
 * still show, that text stays readable and that focus rings stand out.
 */
function survey({ pass, scope }: { pass: Pass; scope: string }) {
  type Shape = {
    el: Element
    pseudo: "" | "::before" | "::after"
    surface: boolean
  }
  type Pair = { el: Element; peer: Element; state: string }
  const store = window as unknown as { fcShapes: Shape[]; fcPairs: Pair[] }

  // Indicators sit under a selected item that forced colors fills with
  // Highlight, and the crop handles sit on the photo, which keeps its colors.
  const exempt = new Set([
    "tabs-indicator",
    "segmented-control-indicator",
    "image-cropper-handle",
  ])
  const states = [
    "data-selected",
    "data-checked",
    "data-pressed",
    "data-current",
    "data-active",
    "data-today",
    "data-range-start",
    "data-range-end",
    "data-range-middle",
    "data-open",
    "data-complete",
    "data-indeterminate",
    "aria-pressed=true",
    "aria-selected=true",
    "aria-checked=true",
    "aria-checked=mixed",
    "aria-current",
  ]

  const roots = [...document.querySelectorAll(scope)]
  const all = roots.flatMap((root) => [...root.querySelectorAll("*")])
  const lab = (el: Element) => !!el.closest("[data-specimen-action]")
  const visible = (el: Element) => {
    const r = el.getBoundingClientRect()
    return (
      r.width > 0 &&
      r.height > 0 &&
      el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
    )
  }

  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!
  const parsed = new Map<string, number[]>()
  // Computed colors come back as rgb(), oklch() or color-mix() results.
  function rgba(color: string) {
    let value = parsed.get(color)
    if (value) return value
    const m = color.match(/^rgba?\(([^)]+)\)$/)
    if (m) {
      const [r, g, b, a = 1] = m[1]
        .split(/[\s,/]+/)
        .filter(Boolean)
        .map(parseFloat)
      value = [r, g, b, a]
    } else {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = "#000"
      ctx.fillStyle = color
      ctx.fillRect(0, 0, 1, 1)
      const d = ctx.getImageData(0, 0, 1, 1).data
      value = [d[0], d[1], d[2], d[3] / 255]
    }
    parsed.set(color, value)
    return value
  }
  const probe = document.createElement("div")
  probe.style.cssText = "forced-color-adjust:none;background:Canvas"
  document.body.append(probe)
  const page = rgba(getComputedStyle(probe).backgroundColor)
  probe.remove()
  const forced = pass !== "own colors"
  const sameRGB = (a: number[], b: number[]) =>
    a.slice(0, 3).every((v, i) => Math.abs(v - b[i]) < 2)

  // What paints a box: a fill that isn't the page, borders and an outline.
  function fill(s: CSSStyleDeclaration) {
    const bg = rgba(s.backgroundColor)
    const image = s.backgroundImage
    const solid =
      bg[3] >= 0.1 && !(forced && sameRGB(bg, page)) ? bg.join() : ""
    const layer = image.includes("url(")
      ? "image"
      : image.includes("gradient(")
        ? "gradient"
        : ""
    return [solid, layer].filter(Boolean).join(" ")
  }
  function edges(s: CSSStyleDeclaration) {
    const sides = ["top", "right", "bottom", "left"].map((side) => {
      const width = parseFloat(s.getPropertyValue(`border-${side}-width`))
      const style = s.getPropertyValue(`border-${side}-style`)
      const color = rgba(s.getPropertyValue(`border-${side}-color`))
      return width > 0 && style !== "none" && style !== "hidden" && color[3] > 0
        ? `${width} ${style} ${color.join()}`
        : ""
    })
    const outline =
      s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0
        ? `${s.outlineWidth} ${s.outlineStyle} ${rgba(s.outlineColor).join()} ${s.outlineOffset}`
        : ""
    return [...sides, outline].filter(Boolean).join("|")
  }
  // A shadow with an offset or a blur lifts a surface; a ring has neither.
  const elevated = (shadow: string) =>
    shadow !== "none" &&
    shadow.split(/,(?![^(]*\))/).some((layer) => {
      const color = layer.match(/[a-z-]+\([^)]*\)/)?.[0] ?? ""
      if (color && rgba(color)[3] === 0) return false
      const [x = 0, y = 0, blur = 0] = layer
        .replace(color, "")
        .split(/\s+/)
        .filter((part) => part.endsWith("px"))
        .map(parseFloat)
      return x !== 0 || y !== 0 || blur > 0
    })
  function look(s: CSSStyleDeclaration) {
    return [
      fill(s),
      edges(s),
      rgba(s.color).join(),
      s.textDecorationLine,
      s.fontWeight,
      s.opacity,
      s.visibility,
      s.boxShadow,
      s.transform,
      s.rotate,
      s.scale,
      s.translate,
      s.clipPath,
      s.forcedColorAdjust,
      s.fill,
      s.stroke,
    ].join(";")
  }
  function pseudoLook(el: Element, pseudo: string) {
    const s = getComputedStyle(el, pseudo)
    if (s.content === "none" || s.display === "none") return ""
    return `${pseudo}{${look(s)} ${Math.round(parseFloat(s.width))}x${Math.round(parseFloat(s.height))}}`
  }
  // An element's look with everything drawn inside it, placed relative to it.
  function signature(el: Element) {
    const box = el.getBoundingClientRect()
    const parts = [
      look(getComputedStyle(el)),
      pseudoLook(el, "::before"),
      pseudoLook(el, "::after"),
    ]
    for (const d of el.querySelectorAll("*")) {
      if (!visible(d)) continue
      const r = d.getBoundingClientRect()
      const at = d.textContent?.trim()
        ? ""
        : `@${Math.round((r.left - box.left) / 2)},${Math.round((r.top - box.top) / 2)},${Math.round(r.width / 2)}x${Math.round(r.height / 2)}`
      parts.push(
        `${d.tagName}${at}[${look(getComputedStyle(d))}${pseudoLook(d, "::before")}${pseudoLook(d, "::after")}]`
      )
    }
    return parts.join("\n")
  }
  const has = (el: Element, state: string) => {
    const [name, value] = state.split("=")
    const current = el.getAttribute(name)
    if (current === null || current === "false") return false
    return !value || current === value
  }
  const name = (el: Element, pseudo = "") => {
    const slot = el.getAttribute("data-slot")
    const host = slot
      ? ""
      : el.closest("[data-slot]")?.getAttribute("data-slot")
    const label = (el.getAttribute("aria-label") ?? el.textContent ?? "")
      .trim()
      .slice(0, 24)
    const where = el.closest("[id$=-body]") ?? el.closest("section[id]")
    return `${host ? host + " > " : ""}${slot ?? el.tagName.toLowerCase()}${pseudo}${label ? ` "${label}"` : ""} in #${where?.id}`
  }

  // Colors against everything painted under them.
  const luminance = ([r, g, b]: number[]) => {
    const f = (v: number) =>
      (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
  }
  const over = (top: number[], base: number[]) =>
    [0, 1, 2].map((i) => top[i] * top[3] + base[i] * (1 - top[3])).concat(1)
  function backdrop(el: Element) {
    const layers: number[][] = []
    for (let up: Element | null = el; up; up = up.parentElement) {
      const bg = rgba(getComputedStyle(up).backgroundColor)
      if (bg[3] > 0) layers.push(bg)
      if (bg[3] >= 0.99) break
    }
    return layers.reverse().reduce((base, layer) => over(layer, base), page)
  }
  function contrast(el: Element) {
    const fg = rgba(getComputedStyle(el).color)
    const bg = backdrop(el)
    const a = luminance(over(fg, bg))
    const b = luminance(bg)
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  }
  const dimmed = (el: Element) => {
    for (let up: Element | null = el; up; up = up.parentElement)
      if (parseFloat(getComputedStyle(up).opacity) < 1) return true
    return false
  }
  const report = {
    /** How many shapes, surfaces and states the first pass noted. */
    parts: 0,
    shapes: [] as string[],
    states: [] as string[],
    text: [] as string[],
    rings: [] as string[],
  }

  if (pass === "own colors") {
    store.fcShapes = []
    store.fcPairs = []
    for (const el of all) {
      if (lab(el) || !visible(el) || el.closest("svg")) continue
      const slot = el.getAttribute("data-slot")
      if (slot && exempt.has(slot)) continue
      const kit = slot ?? el.closest("[data-slot]")
      if (!kit) continue
      const r = el.getBoundingClientRect()
      const empty =
        !el.textContent?.trim() &&
        !el.querySelector(
          "img, svg, video, canvas, iframe, picture, textarea, select"
        ) &&
        !/^(IMG|VIDEO|CANVAS|IFRAME|PICTURE|INPUT|TEXTAREA|SELECT)$/.test(
          el.tagName
        )
      // A kit part of any size, or a small mark inside one: demos fill
      // their previews with bigger placeholder blocks.
      const mark = !!slot || Math.min(r.width, r.height) <= 16
      const s = getComputedStyle(el)
      if (empty && mark && fill(s) && !edges(s))
        store.fcShapes.push({ el, pseudo: "", surface: false })
      else if (
        slot &&
        elevated(s.boxShadow) &&
        rgba(s.backgroundColor)[3] >= 0.5 &&
        !edges(s) &&
        r.width >= 32 &&
        r.height >= 32
      )
        store.fcShapes.push({ el, pseudo: "", surface: true })
      for (const pseudo of ["::before", "::after"] as const) {
        const p = getComputedStyle(el, pseudo)
        if (p.content !== '""' || p.display === "none") continue
        if (parseFloat(p.width) < 1 || parseFloat(p.height) < 1) continue
        if (fill(p) && !edges(p))
          store.fcShapes.push({ el, pseudo, surface: false })
      }
    }
    for (const state of states) {
      const [attr] = state.split("=")
      for (const el of all) {
        const slot = el.getAttribute("data-slot")
        if (!slot || !el.hasAttribute(attr) || !has(el, state)) continue
        if (lab(el) || !visible(el)) continue
        let peer: Element | null = null
        for (
          let up = el.parentElement, i = 0;
          up && i < 4 && !peer;
          up = up.parentElement, i++
        )
          peer =
            [...up.querySelectorAll(`[data-slot="${slot}"]`)].find(
              (other) =>
                other !== el &&
                other.tagName === el.tagName &&
                visible(other) &&
                !states.some((s) => has(other, s)) &&
                other.hasAttribute("data-disabled") ===
                  el.hasAttribute("data-disabled") &&
                other.getAttribute("data-size") === el.getAttribute("data-size")
            ) ?? null
        if (peer && signature(el) !== signature(peer))
          store.fcPairs.push({ el, peer, state })
      }
    }
    report.parts = store.fcShapes.length + store.fcPairs.length
    return report
  }

  if (pass === "forced") {
    for (const { el, pseudo, surface } of store.fcShapes) {
      if (!el.isConnected || !visible(el)) continue
      const s = getComputedStyle(el, pseudo || null)
      if (surface) {
        if (!edges(s)) report.shapes.push(name(el, pseudo) + ": no edge")
        continue
      }
      // What shows under it: the fills of the boxes that cover all of it,
      // its own element's included for a pseudo-element.
      const box = el.getBoundingClientRect()
      const layers: number[][] = []
      for (let up = pseudo ? el : el.parentElement; up; up = up.parentElement) {
        const r = up.getBoundingClientRect()
        const covers =
          r.left <= box.left + 0.5 &&
          r.right >= box.right - 0.5 &&
          r.top <= box.top + 0.5 &&
          r.bottom >= box.bottom - 0.5
        if (!covers) continue
        const paint = rgba(getComputedStyle(up).backgroundColor)
        if (paint[3] > 0) layers.push(paint)
        if (paint[3] >= 0.99) break
      }
      const under = layers
        .reverse()
        .reduce((base, layer) => over(layer, base), page)
      const bg = rgba(s.backgroundColor)
      const image = s.backgroundImage
      const shows =
        !!edges(s) ||
        (bg[3] >= 0.1 && !sameRGB(over(bg, under), under)) ||
        image.includes("url(") ||
        (s.forcedColorAdjust === "none" && image.includes("gradient("))
      if (!shows) report.shapes.push(name(el, pseudo) + ": no paint")
    }
    const shown = new Map<Element, boolean>()
    for (const { el, peer } of store.fcPairs)
      if (el.isConnected && peer.isConnected && visible(el) && visible(peer))
        shown.set(el, signature(el) !== signature(peer))
    for (const { el, state } of store.fcPairs) {
      if (shown.get(el) !== false) continue
      // A part inside an item that already shows the state, like the title of
      // a timeline item whose marker shows it, needs no look of its own.
      let covered = false
      for (let up = el.parentElement; up && !covered; up = up.parentElement)
        covered = shown.get(up) === true
      if (!covered) report.states.push(`${state} on ${name(el)}`)
    }
  }

  function readText(scope: Element[], when: string) {
    for (const el of scope) {
      const own = [...el.childNodes].some(
        (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim()
      )
      if (!own || lab(el) || el.closest("svg") || !visible(el)) continue
      if (el.closest(":disabled, [data-disabled], [aria-disabled=true]"))
        continue
      if (rgba(getComputedStyle(el).color)[3] < 0.1 || dimmed(el)) continue
      const ratio = contrast(el)
      if (ratio < 4.5)
        report.text.push(`${name(el)} ${when}: ${ratio.toFixed(2)}:1`)
    }
  }
  readText(all, "at rest")

  // Icons in a region that keeps its own colors, like a row filled with
  // Highlight, need 3:1 against that fill.
  for (const svg of all) {
    if (!svg.matches("svg.lucide") || lab(svg) || !visible(svg)) continue
    const s = getComputedStyle(svg)
    if (s.forcedColorAdjust !== "none" || dimmed(svg)) continue
    if (svg.closest(":disabled, [data-disabled], [aria-disabled=true]"))
      continue
    const ratio = contrast(svg)
    if (ratio < 3) report.text.push(`${name(svg)} icon: ${ratio.toFixed(2)}:1`)
  }

  // Focus each item that holds a state and find its ring on what's under it.
  const focusable = all.filter(
    (el) =>
      el.matches(
        "button, a[href], input:not([type=hidden]), [tabindex], [role=tab], [role=radio], [role=option], [role=treeitem]"
      ) &&
      states.some((state) => has(el, state)) &&
      !lab(el) &&
      visible(el) &&
      !el.matches(":disabled, [aria-disabled=true]")
  ) as HTMLElement[]
  for (const el of focusable) {
    el.focus({ focusVisible: true } as FocusOptions)
    if (document.activeElement !== el || !el.matches(":focus-visible")) continue
    const s = getComputedStyle(el)
    const ring = rgba(s.outlineColor)
    const under = backdrop(
      parseFloat(s.outlineOffset) < 0 ? el : el.parentElement!
    )
    if (
      s.outlineStyle === "none" ||
      parseFloat(s.outlineWidth) === 0 ||
      sameRGB(ring, under)
    )
      report.rings.push(`${name(el)}: ${s.outlineStyle} ${s.outlineColor}`)
    readText([el, ...el.querySelectorAll("*")], "focused")
  }
  ;(document.activeElement as HTMLElement | null)?.blur()
  report.text = [...new Set(report.text)]
  return report
}

function read(page: Page, pass: Pass, scope: string) {
  return page.evaluate(survey, { pass, scope })
}

for (const entry of labEntries) {
  for (const path of entry.pin
    ? [entry.name, entry.name + "#pin"]
    : [entry.name]) {
    test(`${path}: states, shapes, text and focus survive forced colors`, async ({
      page,
    }) => {
      await visit(page, path)
      if (path.endsWith("#pin"))
        await expect(
          page
            .locator(
              "main section[id] [data-open]:is([data-slot$=-content], [data-slot$=-popup])"
            )
            .first()
        ).toBeVisible()
      // A page that fills the window, like chat, has no sections.
      const scope = entry.fill ? "main" : "main section[id]"
      await read(page, "own colors", scope)
      await page.emulateMedia({ forcedColors: "active" })
      await settle(page)
      const light = await read(page, "forced", scope)
      await page.emulateMedia({ forcedColors: "active", colorScheme: "dark" })
      await page.evaluate(() => document.documentElement.classList.add("dark"))
      await settle(page)
      const dark = await read(page, "forced dark", scope)
      expect.soft(light.shapes, "shapes and edges that vanish").toEqual([])
      expect.soft(light.states, "states that look like their peers").toEqual([])
      expect.soft(light.text, "text under 4.5:1, icons under 3:1").toEqual([])
      expect.soft(light.rings, "focus rings lost on their fill").toEqual([])
      expect
        .soft(dark.text, "text under 4.5:1, icons under 3:1, in dark")
        .toEqual([])
      expect.soft(dark.rings, "focus rings lost in dark").toEqual([])
    })
  }
}

// Popups that only a press opens: their handles, separators and current
// items need the same care.
const pressed = [
  {
    name: "drawer",
    trigger: "Snap points",
    shows: "[data-slot=drawer-handle]",
  },
  { name: "drawer", trigger: "Own grip", shows: "[data-slot=drawer-grip]" },
  { name: "sheet", trigger: "Handle", shows: "[aria-label=Resize]" },
  {
    name: "context-menu",
    trigger: "View options",
    shows: "[role=separator]",
    scope: "[role=menu]",
  },
  {
    name: "mobile-nav",
    trigger: "Menu",
    shows: "[aria-current=page]",
    width: 390,
  },
]

for (const {
  name,
  trigger,
  shows,
  scope = "[role=dialog]",
  width,
} of pressed) {
  test(`${name}, opened with ${trigger}: parts survive forced colors`, async ({
    page,
  }) => {
    if (width) await page.setViewportSize({ width, height: 844 })
    await visit(page, name)
    const sections = page.locator("main section[id]")
    // A context menu opens on a right click anywhere in its area.
    if (name === "context-menu")
      await sections
        .getByText(trigger, { exact: true })
        .first()
        .click({ button: "right" })
    else
      await sections
        .getByRole("button", { name: trigger, exact: true })
        .first()
        .click()
    // The sheet driver loads lazily and shows the content once it's bound.
    await expect(page.locator(scope).locator(shows).first()).toBeVisible()
    await settle(page)
    const own = await read(page, "own colors", scope)
    expect(own.parts, "parts to check").toBeGreaterThan(0)
    await page.emulateMedia({ forcedColors: "active" })
    await settle(page)
    const forced = await read(page, "forced", scope)
    expect.soft(forced.shapes, "shapes and edges that vanish").toEqual([])
    expect.soft(forced.states, "states that look like their peers").toEqual([])
    expect.soft(forced.text, "text under 4.5:1, icons under 3:1").toEqual([])
    expect.soft(forced.rings, "focus rings lost on their fill").toEqual([])
  })
}
