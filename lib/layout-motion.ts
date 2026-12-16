// Measure the resting layout, then let the browser interpolate the real height.
// Only structural edits start motion. Loading fonts, resizing a window and
// manually resizing a textarea must never start a transition.
type Point = { x: number; y: number }

// A single edit can resize nested controls, e.g. a file arrives as its
// validation error clears. Measure their natural sizes in the same frame.
const layoutAnimations = new WeakSet<Animation>()

function destination(box: HTMLElement, moving: string) {
  const effects = box
    .getAnimations({ subtree: true })
    .filter((animation) => layoutAnimations.has(animation))
    .map((animation) => animation.effect as KeyframeEffect)
  const targets = effects.map((effect) => effect.target)
  for (const effect of effects) effect.target = null
  try {
    return measure(box, moving)
  } finally {
    effects.forEach((effect, i) => {
      effect.target = targets[i]
    })
  }
}

function measure(box: HTMLElement, moving: string) {
  const positions = new Map<HTMLElement, Point>()
  if (moving) {
    const origin = box.getBoundingClientRect()
    for (const part of box.querySelectorAll<HTMLElement>(moving)) {
      // A hidden part, like a chip folded into the count, has no place to
      // move from or to. Measured, it would sit at the window's corner.
      if (!part.getClientRects().length) continue
      const rect = part.getBoundingClientRect()
      positions.set(part, {
        x: rect.left - origin.left,
        y: rect.top - origin.top,
      })
    }
  }
  return {
    height: getComputedStyle(box).height,
    width: box.offsetWidth,
    positions,
  }
}

type LayoutOptions = { parent?: boolean; moving?: string }

function layoutMotion(
  slot: string | null,
  { parent, moving = "" }: LayoutOptions = {}
) {
  return (node: HTMLElement | null) => {
    if (!node || !node.animate || typeof ResizeObserver === "undefined") return
    // A file list disappears when empty. Include its gap and the controls
    // below it in the same measurement, including in a prompt composer.
    const box = parent ? node.parentElement : node
    if (!box) return

    let previous: ReturnType<typeof measure> | undefined
    let resize: Animation | undefined
    const moves = new Map<HTMLElement, Animation>()

    function stop() {
      resize?.cancel()
      resize = undefined
      for (const animation of moves.values()) animation.cancel()
      moves.clear()
    }

    const area = node instanceof HTMLTextAreaElement ? node : null
    const field = slot === "field-error"
    const output = node instanceof HTMLOutputElement

    // WebKit can clamp the viewport to the shorter document before the
    // mutation observer runs. Remember only the current interaction frame.
    let scroll = 0
    let frame = 0
    function rememberScroll() {
      scroll = window.scrollY
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        scroll = 0
      })
    }
    // A button outside the box can shrink it too, such as Clear above a list.
    const listener: EventTarget = area ? box : box.ownerDocument
    const events = area ? ["beforeinput"] : ["click", "keydown"]
    for (const event of events)
      listener.addEventListener(event, rememberScroll, true)

    function update(box: HTMLElement) {
      if (!previous || !box.isConnected) return
      const style = getComputedStyle(box)
      if (area && !resize && style.height === previous.height) return
      const time = style.getPropertyValue("--duration-layout").trim()
      const duration = parseFloat(time) * (time.endsWith("ms") ? 1 : 1000)
      const easing = style.getPropertyValue("--easing-move").trim()
      if (
        !(duration > 0) ||
        !easing ||
        style.height === "auto" ||
        (!output && (!box.offsetWidth || previous.width !== box.offsetWidth)) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        stop()
        previous = measure(box, moving)
        return
      }

      // On a second edit, start from the interpolated frame, not the old end.
      const from =
        resize && resize.playState !== "finished"
          ? style.height
          : previous.height
      // Typing again on the same line should not restart a growing field.
      const next = destination(box, moving)
      if (!moving && next.height === previous.height) return
      const positions = previous.positions
      for (const part of moves.keys()) {
        const point = positions.get(part)
        if (!point || !part.isConnected) continue
        const [x, y] = getComputedStyle(part).translate.split(" ")
        point.x += parseFloat(x) || 0
        point.y += parseFloat(y) || 0
      }
      stop()
      previous = next
      const timing = { duration, easing }
      if (from !== previous.height) {
        const delta = parseFloat(from) - parseFloat(next.height)
        const clamped =
          delta > 0 &&
          scroll > window.scrollY &&
          scroll - window.scrollY <= Math.ceil(delta) &&
          window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight

        const animation = box.animate(
          {
            height: [from, previous.height],
            // Preserve scroll offsets in lists, tables and multiline inputs.
            ...(style.overflowY === "visible" &&
              delta < 0 && {
                overflow: ["clip", "clip"],
              }),
          },
          timing
        )
        layoutAnimations.add(animation)
        // Restore only the lost range. Native scrolling follows the shrinking
        // document from here, without a scroll handler or a second animation.
        if (clamped) window.scrollTo({ top: scroll, behavior: "instant" })
        resize = animation
        animation.onfinish = () => {
          if (resize === animation) resize = undefined
        }
      }
      for (const [part, point] of previous.positions) {
        const old = positions.get(part)
        if (!old) continue
        const x = old.x - point.x
        const y = old.y - point.y
        if (!x && !y) continue
        const animation = part.animate(
          { translate: [`${x}px ${y}px`, "0px 0px"] },
          timing
        )
        layoutAnimations.add(animation)
        moves.set(part, animation)
        animation.onfinish = () => {
          if (moves.get(part) === animation) moves.delete(part)
        }
      }
    }

    // Observe resting geometry only. Starting an animation from inside a
    // resize callback would expose the final height for a frame.
    const observer = new ResizeObserver(() => {
      if (!output && previous && previous.width !== box.offsetWidth) stop()
      if (!resize && !moves.size) previous = measure(box, moving)
    })
    observer.observe(box)

    // Native editing changes the value. Controlled updates and the SDK's
    // auto-resize fallback can also update the text node or inline height.
    let value = area?.value
    function edit() {
      if (!area || area.value === value) return
      value = area.value
      update(area)
    }
    area?.addEventListener("input", edit)

    const changed = (part: Node | null) =>
      part instanceof HTMLElement && part.dataset.slot === slot
    const changes = new MutationObserver((records) => {
      if (area) return edit()
      if (
        slot === null ||
        records.some((record) => {
          if (record.type === "attributes") return changed(record.target)
          if (
            field &&
            (changed(record.target) || changed(record.target.parentNode))
          )
            return true
          return [...record.addedNodes, ...record.removedNodes].some(changed)
        })
      )
        update(box)
    })
    changes.observe(node, {
      childList: true,
      subtree: true,
      characterData: slot === null || field,
      attributeFilter: area ? ["style"] : ["hidden"],
    })
    return () => {
      cancelAnimationFrame(frame)
      for (const event of events)
        listener.removeEventListener(event, rememberScroll, true)
      area?.removeEventListener("input", edit)
      observer.disconnect()
      changes.disconnect()
      stop()
    }
  }
}

const resizeText = layoutMotion(null)

export { layoutMotion, resizeText }
