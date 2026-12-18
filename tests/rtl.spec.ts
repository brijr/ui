import { expect, test, type Page } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { observeDemo, waitForDemo } from "./demo-ready"

// Each page is read left to right, then turned right to left in place.
test.use({ reducedMotion: "reduce" })
test.describe.configure({ mode: "parallel" })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  await observeDemo(page)
})

async function visit(page: Page, name: string) {
  const response = await page.goto("/lab/" + name, {
    waitUntil: "domcontentloaded",
  })
  expect(response?.status(), name).toBe(200)
  await waitForDemo(page)
  await settle(page)
}

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done()))
    )
  })
}

/**
 * Which way each arrow and chevron points across the page, after every
 * rotate, scale and transform between it and the root. The first call tags
 * the icons, so the second reads the same ones.
 */
function arrows(whole: boolean) {
  // Examples that set their own direction keep it. The root has none until
  // the page turns.
  const island = (el: Element) => {
    const set = el.parentElement?.closest("[dir]")
    return !!set && set !== document.documentElement
  }
  const pattern =
    /^lucide-(?:(?:circle|square)-)?(?:chevrons?|arrow|arrow-big|move)-(?:(up|down)-)?(left|right)$/
  const degrees = (angle: string) => {
    const value = parseFloat(angle)
    if (angle.endsWith("turn")) return value * 360
    if (angle.endsWith("grad")) return value * 0.9
    if (angle.endsWith("rad")) return (value * 180) / Math.PI
    return value
  }
  const own = (el: Element) => {
    const s = getComputedStyle(el)
    let m = new DOMMatrix()
    if (s.rotate !== "none") {
      const parts = s.rotate.split(" ")
      const angle = degrees(parts[parts.length - 1])
      const axis =
        parts.length === 4
          ? parts.slice(0, 3).map(parseFloat)
          : parts.length === 2
            ? { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[parts[0]]!
            : [0, 0, 1]
      m = m.rotateAxisAngle(axis[0], axis[1], axis[2], angle)
    }
    if (s.scale !== "none") {
      const [x, y = x] = s.scale
        .split(" ")
        .map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v)))
      m = m.scale(x, y)
    }
    if (s.transform !== "none") m = m.multiply(new DOMMatrix(s.transform))
    return m
  }
  const found: { id: string; dx: number; name: string }[] = []
  // A page that fills the window, like chat, has no sections.
  const icons = document.querySelectorAll(
    (whole ? "main" : "main section[id]") + " svg"
  )
  for (const [i, svg] of icons.entries()) {
    const match = [...svg.classList].map((c) => c.match(pattern)).find(Boolean)
    if (!match || svg.closest("[data-specimen-action]") || island(svg)) continue
    if (!svg.checkVisibility({ checkOpacity: true })) continue
    let id = svg.getAttribute("data-rtl-icon")
    if (!id) svg.setAttribute("data-rtl-icon", (id = String(i)))
    let m = new DOMMatrix()
    for (
      let el: Element | null = svg;
      el && el !== document.documentElement;
      el = el.parentElement
    )
      m = own(el).multiply(m)
    const x = match[2] === "left" ? -1 : 1
    const y = match[1] === "up" ? -1 : match[1] === "down" ? 1 : 0
    const host = svg.closest("[data-slot]")
    const where = svg.closest("[id$=-body]") ?? svg.closest("section[id]")
    const label = (host?.getAttribute("aria-label") ?? host?.textContent ?? "")
      .trim()
      .slice(0, 24)
    found.push({
      id,
      dx: m.a * x + m.c * y,
      name: `${match[0]} in ${host?.getAttribute("data-slot")}${label ? ` "${label}"` : ""} in #${where?.id}`,
    })
  }
  return found
}

/** Anything that sticks out past the window and isn't clipped on the way. */
function overflow() {
  const root = document.documentElement
  const width = root.clientWidth
  const out: string[] = []
  if (root.scrollWidth > width)
    out.push(`the page scrolls ${root.scrollWidth - width}px sideways`)
  for (const el of document.querySelectorAll("main *")) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    if (r.left >= -1 && r.right <= width + 1) continue
    if (!el.checkVisibility() || getComputedStyle(el).position === "fixed")
      continue
    let clipped = false
    for (let up = el.parentElement; up && !clipped; up = up.parentElement) {
      if (getComputedStyle(up).overflowX === "visible") continue
      const b = up.getBoundingClientRect()
      clipped = b.left >= -1 && b.right <= width + 1
    }
    if (!clipped)
      out.push(
        `${el.getAttribute("data-slot") ?? el.tagName.toLowerCase()} at ${Math.round(r.left)} to ${Math.round(r.right)} in #${el.closest("section[id]")?.id}`
      )
  }
  return [...new Set(out)].slice(0, 10)
}

/** Tags each row of items that arrow keys move along, at most eight. */
function rows(whole: boolean) {
  const island = (el: Element) => {
    const set = el.parentElement?.closest("[dir]")
    return !!set && set !== document.documentElement
  }
  const kinds: [string, string][] = [
    ["[data-slot=tabs-list]:not([aria-orientation=vertical])", "[role=tab]"],
    ["[data-slot=radio-group]", "[role=radio]"],
    ["[data-slot=segmented-control]", "[role=radio]"],
    [
      "[data-slot=toolbar]:not([data-orientation=vertical])",
      "button, [role=radio], [role=checkbox], a[href]",
    ],
    ["[data-slot=menubar]", "[role=menuitem]"],
    ["[data-slot=listbox][aria-orientation=horizontal]", "[role=option]"],
    [
      "[data-slot=toggle-group]:not([data-orientation=vertical])",
      "[data-slot=toggle]",
    ],
    ["[role=grid]", "[role=gridcell] [tabindex], [role=gridcell][tabindex]"],
  ]
  const groups: string[] = []
  for (const [rootSelector, itemSelector] of kinds)
    for (const root of document.querySelectorAll(
      (whole ? "main " : "main section[id] ") + rootSelector
    )) {
      if (groups.length >= 8) break
      if (root.closest("[data-specimen-action]") || island(root)) continue
      const items = [...root.querySelectorAll(itemSelector)].filter(
        (item) =>
          item.checkVisibility() &&
          !item.matches(":disabled, [data-disabled], [aria-disabled=true]")
      )
      if (items.length < 2) continue
      const xs = items.map((item) => item.getBoundingClientRect().x)
      const ys = items.map((item) => item.getBoundingClientRect().y)
      const across = Math.max(...xs) - Math.min(...xs)
      if (
        across <= Math.max(...ys) - Math.min(...ys) &&
        rootSelector !== "[role=grid]"
      )
        continue
      const id = String(groups.length)
      root.setAttribute("data-rtl-row", id)
      for (const item of items) item.setAttribute("data-rtl-item", id)
      const where = root.closest("[id$=-body]") ?? root.closest("section[id]")
      groups.push(
        `${root.getAttribute("data-slot") ?? root.getAttribute("role")} "${(root.getAttribute("aria-label") ?? "").slice(0, 24)}" in #${where?.id}`
      )
    }
  return groups
}

for (const { name, fill } of labEntries) {
  test(`${name}: arrows, layout and arrow keys follow right-to-left text`, async ({
    page,
  }) => {
    await visit(page, name)
    const whole = !!fill
    const before = await page.evaluate(arrows, whole)
    await page.evaluate(() =>
      document.documentElement.setAttribute("dir", "rtl")
    )
    await settle(page)
    const after = new Map(
      (await page.evaluate(arrows, whole)).map(({ id, dx }) => [id, dx])
    )
    // An arrow that points along the line turns around with it.
    const unmirrored = before
      .filter(({ id, dx }) => {
        const now = after.get(id)
        return Math.abs(dx) >= 0.5 && now !== undefined && now * dx > 0
      })
      .map(({ name }) => name)
    expect
      .soft(unmirrored, "arrows that keep pointing the same way")
      .toEqual([])
    expect.soft(await page.evaluate(overflow), "overflow at 1080px").toEqual([])

    const groups = await page.evaluate(rows, whole)
    const wrong: string[] = []
    for (const [id, group] of groups.entries()) {
      // Focus the row's current item and press toward a neighbour: left
      // when there is one on the left.
      const from = await page.evaluate((id) => {
        const middle = (el: Element) => {
          const r = el.getBoundingClientRect()
          return r.x + r.width / 2
        }
        const items = [
          ...document.querySelectorAll<HTMLElement>(`[data-rtl-item="${id}"]`),
        ]
        const start = items.find((item) => item.tabIndex === 0) ?? items[0]
        start.focus()
        if (document.activeElement !== start) return null
        const x = middle(start)
        return { x, left: items.some((item) => middle(item) < x - 1) }
      }, String(id))
      if (!from) continue
      const key = from.left ? "ArrowLeft" : "ArrowRight"
      await page.keyboard.press(key)
      const moved = await page.evaluate((x) => {
        const r = document.activeElement!.getBoundingClientRect()
        return r.x + r.width / 2 - x
      }, from.x)
      if (from.left ? moved > -1 : moved < 1)
        wrong.push(`${key} moved focus ${Math.round(moved)}px in ${group}`)
      await page.keyboard.press("Escape")
    }
    expect.soft(wrong, "arrow keys against the text").toEqual([])

    await page.setViewportSize({ width: 390, height: 844 })
    await settle(page)
    expect.soft(await page.evaluate(overflow), "overflow at 390px").toEqual([])
  })
}

// The sheet sides that follow the text, opened in a page served right to left.
async function rightToLeft(page: Page, name: string) {
  await page.route(new RegExp(`/lab/${name}$`), async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replace("<html ", '<html dir="rtl" ')
    await route.fulfill({ response, body })
  })
  await visit(page, name)
  expect(await page.evaluate(() => document.dir)).toBe("rtl")
}

test("the default sheet opens from the end edge, the left in right-to-left text", async ({
  page,
}) => {
  await rightToLeft(page, "sheet")
  await page
    .locator("#example")
    .getByRole("button", { name: "Edit profile" })
    .click()
  const sheet = page.getByRole("dialog", { name: "Edit profile" })
  await expect(sheet).toBeVisible()
  await expect(sheet).toHaveAttribute("data-side", "left")
  const box = (await sheet.boundingBox())!
  expect(box.x).toBeLessThan(1)
  expect(box.x + box.width).toBeLessThan(page.viewportSize()!.width - 1)
})

test("the mobile sidebar opens from the start edge, the right in right-to-left text", async ({
  page,
}) => {
  await rightToLeft(page, "sidebar")
  const shell = page
    .locator("[data-slot=sidebar-wrapper]")
    .filter({ hasNot: page.locator("[data-slot=sidebar]") })
  await shell.getByRole("button", { name: "Toggle sidebar" }).click()
  const sheet = page.getByRole("dialog")
  await expect(sheet).toBeVisible()
  await expect(sheet).toHaveAttribute("data-side", "right")
  const box = (await sheet.boundingBox())!
  expect(box.x).toBeGreaterThan(1)
  expect(box.x + box.width).toBeGreaterThan(page.viewportSize()!.width - 1)
})
