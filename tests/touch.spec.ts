import { expect, test, type Page } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { observeDemo, waitForDemo } from "./demo-ready"

// A phone: touch input, a coarse pointer and every pattern open.
test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce",
})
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
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done()))
    )
  })
}

/**
 * Measures every pressable thing in the page's previews. Its hit area is its
 * own box or its `::after`, whichever reaches further in each direction; a
 * text field counts the bordered box around it.
 */
function measureTargets(whole: boolean) {
  const pressable = [
    "a[href]",
    "button",
    "input:not([type=hidden])",
    "select",
    "textarea",
    "summary",
    "[contenteditable]:not([contenteditable=false])",
    ...[
      "button",
      "link",
      "checkbox",
      "radio",
      "switch",
      "tab",
      "menuitem",
      "menuitemcheckbox",
      "menuitemradio",
      "option",
      "treeitem",
      "slider",
      "spinbutton",
      "combobox",
      "textbox",
      "searchbox",
    ].map((role) => `[role=${role}]`),
  ].join(",")
  const textEntry =
    "input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button],[type=submit],[type=reset],[type=color],[type=image]), textarea, [contenteditable]:not([contenteditable=false]), [role=spinbutton], [role=textbox], [role=searchbox], input[role=combobox]"
  // Settled as design decisions: half stars are half a star wide, and a
  // crop's handles sit on its edges, over each other on a small crop.
  const exempt =
    "[data-slot=rating-radio], [data-slot=image-cropper-selection], [data-slot=image-cropper-handle]"

  type Box = { left: number; top: number; right: number; bottom: number }
  const box = (r: DOMRect | Box): Box => ({
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
  })
  const union = (a: Box, b: Box | null): Box =>
    b
      ? {
          left: Math.min(a.left, b.left),
          top: Math.min(a.top, b.top),
          right: Math.max(a.right, b.right),
          bottom: Math.max(a.bottom, b.bottom),
        }
      : a
  // Scrolling and clipping ancestors cut what a finger can reach.
  function clip(el: Element, r: Box): Box {
    const out = { ...r }
    for (let a = el.parentElement; a && a !== document.body;) {
      const s = getComputedStyle(a)
      const b = a.getBoundingClientRect()
      if (s.overflowX !== "visible") {
        out.left = Math.max(out.left, b.left)
        out.right = Math.min(out.right, b.right)
      }
      if (s.overflowY !== "visible") {
        out.top = Math.max(out.top, b.top)
        out.bottom = Math.min(out.bottom, b.bottom)
      }
      a = a.parentElement
    }
    return out
  }
  function afterBox(el: Element): Box | null {
    const s = getComputedStyle(el, "::after")
    if (s.content === "none" || s.display === "none") return null
    if (s.position !== "absolute" || s.pointerEvents === "none") return null
    // The pseudo is placed inside the padding box of its element, or of the
    // nearest positioned box around it.
    let host = el
    while (
      host.parentElement &&
      getComputedStyle(host).position === "static" &&
      getComputedStyle(host).transform === "none"
    )
      host = host.parentElement
    const b = host.getBoundingClientRect()
    const own = getComputedStyle(host)
    const x = b.left + parseFloat(own.borderLeftWidth)
    const y = b.top + parseFloat(own.borderTopWidth)
    const w = parseFloat(s.width)
    const h = parseFloat(s.height)
    let left = x + parseFloat(s.left)
    let top = y + parseFloat(s.top)
    const [tx = "0px", ty = "0px"] =
      s.translate === "none" ? [] : s.translate.split(" ")
    left += tx.endsWith("%") ? (parseFloat(tx) / 100) * w : parseFloat(tx)
    top += ty.endsWith("%") ? (parseFloat(ty) / 100) * h : parseFloat(ty)
    return { left, top, right: left + w, bottom: top + h }
  }
  const describe = (el: Element) =>
    [
      el.getAttribute("data-slot") ?? el.tagName.toLowerCase(),
      JSON.stringify(
        (el.getAttribute("aria-label") ?? el.textContent ?? "")
          .trim()
          .slice(0, 24)
      ),
      "in #" + (el.closest("[id$=-body]") ?? el.closest("section[id]"))?.id,
    ].join(" ")

  type Target = {
    el: Element
    name: string
    hit: Box
    reach: Box
    field: Element | null
    exempt: boolean
  }
  const targets: Target[] = []
  // A page that fills the window, like chat, has no sections.
  const scope = whole ? "main" : "main section[id] [data-lab-press=demo]"
  for (let el of document.querySelectorAll(scope + " :is(" + pressable + ")")) {
    if (
      el.matches(":disabled, [aria-disabled=true], [data-disabled]") ||
      el.closest("[inert], [aria-hidden=true], [data-specimen-action]") ||
      !el.checkVisibility({ checkVisibilityCSS: true })
    )
      continue
    // A hidden input, too small or see-through, stands for the control
    // drawn around it, which carries the hit area.
    const pressed = el
    const shown = (e: Element) => {
      const r = e.getBoundingClientRect()
      const opaque = getComputedStyle(e).opacity !== "0"
      return r.width > 2 && r.height > 2 && (opaque || !!afterBox(e))
    }
    while (el.parentElement && !shown(el)) el = el.parentElement
    if (!shown(el)) continue
    // A slider takes a press anywhere along its control.
    el = el.closest("[data-slot=slider-control]") ?? el
    const rect = el.getBoundingClientRect()
    if (targets.some((t) => t.el === el)) continue
    const s = getComputedStyle(el)
    if (s.pointerEvents === "none") continue
    // Text links and text-sized triggers carry no hit area in this kit:
    // a decision recorded in the touch audit, not something to catch here.
    const lineHeight = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.5
    const plain =
      s.display === "inline" ||
      (["Top", "Right", "Bottom", "Left"].every(
        (side) =>
          parseFloat(
            s.getPropertyValue(`border-${side.toLowerCase()}-width`)
          ) === 0
      ) &&
        !el.matches(textEntry) &&
        !!el.textContent?.trim() &&
        rect.height <= lineHeight + 4 &&
        !afterBox(el))
    if (plain) continue
    let field: Element | null = null
    if (el.matches(textEntry))
      for (
        let a = el.parentElement, i = 0;
        a && i < 3;
        a = a.parentElement, i++
      ) {
        const fs = getComputedStyle(a)
        if (
          parseFloat(fs.borderTopWidth) >= 1 &&
          parseFloat(fs.borderBottomWidth) >= 1
        ) {
          field = a
          break
        }
      }
    const reach = union(
      box(field ? field.getBoundingClientRect() : rect),
      afterBox(el)
    )
    const hit = clip(el, union(box(rect), afterBox(el)))
    if (hit.right - hit.left < 1 || hit.bottom - hit.top < 1) continue
    targets.push({
      el,
      name: describe(el),
      hit,
      reach,
      field,
      exempt: pressed.matches(exempt) || el.matches(exempt),
    })
  }

  const small = targets
    .filter(
      (t) =>
        !t.exempt &&
        (t.reach.right - t.reach.left < 43.5 ||
          t.reach.bottom - t.reach.top < 43.5)
    )
    .map(
      (t) =>
        `${t.name}: ${Math.round(t.reach.right - t.reach.left)}x${Math.round(t.reach.bottom - t.reach.top)}`
    )
  const overlaps: string[] = []
  for (const [i, a] of targets.entries())
    for (const b of targets.slice(i + 1)) {
      if (a.exempt && b.exempt) continue
      // Parts inside one another, like a combobox's buttons over its input,
      // and the segments of one field share their area on purpose.
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue
      if (a.field?.contains(b.el) || b.field?.contains(a.el)) continue
      const own = (x: Target, y: Target) => {
        const r = x.el.getBoundingClientRect()
        const o = y.el.getBoundingClientRect()
        return (
          r.left <= o.left + 0.5 &&
          r.right >= o.right - 0.5 &&
          r.top <= o.top + 0.5 &&
          r.bottom >= o.bottom - 0.5
        )
      }
      if (own(a, b) || own(b, a)) continue
      const w =
        Math.min(a.hit.right, b.hit.right) - Math.max(a.hit.left, b.hit.left)
      const h =
        Math.min(a.hit.bottom, b.hit.bottom) - Math.max(a.hit.top, b.hit.top)
      if (w > 0.5 && h > 0.5)
        overlaps.push(
          `${a.name} and ${b.name} by ${Math.round(Math.min(w, h))}px`
        )
    }
  const fonts = [...document.querySelectorAll(scope + " *")]
    .filter(
      (el) =>
        el.matches(textEntry) &&
        el.checkVisibility() &&
        el.getBoundingClientRect().width > 2 &&
        parseFloat(getComputedStyle(el).fontSize) < 16
    )
    .map((el) => `${describe(el)}: ${getComputedStyle(el).fontSize}`)
  return { small, overlaps, fonts }
}

for (const { name, fill } of labEntries) {
  test(`${name}: each tap target reaches 44px and covers no other`, async ({
    page,
  }) => {
    await visit(page, name)
    const { small, overlaps, fonts } = await page.evaluate(
      measureTargets,
      !!fill
    )
    expect.soft(small, "targets under 44px").toEqual([])
    expect.soft(overlaps, "overlapping hit areas").toEqual([])
    // Text under 16px makes iOS zoom the page when the field takes focus.
    expect.soft(fonts, "text fields under 16px").toEqual([])
  })
}
