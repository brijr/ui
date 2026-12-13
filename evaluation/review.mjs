// Runs inside the page. Measure painted content, including text nodes inside
// flex items where scrollWidth alone misses a lost padding inset.
export function inspectLayout() {
  const failures = []
  const review = new Set()
  const root = document.documentElement
  const rect = (el) => el.getBoundingClientRect()
  const visible = (el) =>
    el.clientWidth > 1 &&
    el.clientHeight > 1 &&
    getComputedStyle(el).visibility === "visible" &&
    !el.closest("[aria-hidden=true], [inert]")
  const label = (el) =>
    (el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 55)
  const scale = [12, 13, 14, 16, 18, 20, 24, 30, 36, 48]
  const border = (s) =>
    ["Top", "Right", "Bottom", "Left"].every(
      (k) => parseFloat(s["border" + k + "Width"]) > 0
    )
  if (root.scrollWidth > root.clientWidth)
    failures.push(
      "document overflow by " + (root.scrollWidth - root.clientWidth) + "px"
    )
  for (const el of document.querySelectorAll("body *")) {
    if (!(el instanceof HTMLElement) || !visible(el)) continue
    const style = getComputedStyle(el)
    const bounds = rect(el)
    if (
      el.matches(
        "[data-slot=segmented-control][data-orientation=horizontal] [data-slot=segmented-control-item]"
      )
    ) {
      // Measure only in-flow children. A range spanning an entire subtree
      // includes the unclipped text of visually hidden announcements.
      const ink = [...el.childNodes].flatMap((node) => {
        if (node instanceof Element)
          return ["fixed", "absolute"].includes(getComputedStyle(node).position)
            ? []
            : [...node.getClientRects()]
        if (node.nodeType !== 3 || !node.textContent.trim()) return []
        const range = new Range()
        range.selectNodeContents(node)
        return [...range.getClientRects()]
      })
      const left = Math.min(...ink.map((r) => r.left)) - bounds.left
      const right = bounds.right - Math.max(...ink.map((r) => r.right))
      if (
        left + 1 < parseFloat(style.paddingLeft) ||
        right + 1 < parseFloat(style.paddingRight)
      )
        failures.push(
          "segment inset " +
            label(el) +
            " " +
            Math.min(left, right).toFixed(1) +
            "px"
        )
    }
    const text = [...el.childNodes].some(
      (n) => n.nodeType === 3 && n.textContent.trim()
    )
    if (text && !el.closest("figure, pre, code")) {
      if (!scale.includes(parseFloat(style.fontSize)))
        review.add("type " + style.fontSize + " " + label(el))
      if (
        ["hidden", "clip"].includes(style.overflowX) &&
        style.textOverflow !== "ellipsis" &&
        el.scrollWidth > el.clientWidth + 1
      )
        review.add("clipped text " + label(el))
    }
    if (
      el.matches("div,section,article,aside") &&
      border(style) &&
      border(getComputedStyle(el.parentElement))
    )
      review.add("nested frames " + label(el))
    if (el.matches("ul,ol,tbody")) {
      const rows = [...el.children].filter(visible)
      if (rows.length < 3) continue
      const boxes = rows.map(rect)
      if (boxes.some((b, i) => i && b.top < boxes[i - 1].bottom - 1)) continue
      const spread = (values) => Math.max(...values) - Math.min(...values)
      const gaps = boxes.slice(1).map((b, i) => b.top - boxes[i].bottom)
      if (spread(gaps) > 1) review.add("uneven gaps " + label(el))
      if (
        spread(boxes.map((b) => b.left)) > 1 ||
        spread(boxes.map((b) => b.right)) > 1
      )
        review.add("row edges " + label(el))
      if (rows.every((row) => border(getComputedStyle(row))))
        review.add("boxed rows " + label(el))
    }
  }
  return { failures, review: [...review] }
}
