import * as React from "react"

// What Tab reaches inside a scroller. Focusing one scrolls the scroller, so a
// scroller that holds one needs no tab stop of its own.
const focusable = [
  "a[href]",
  "area[href]",
  "button:not(:disabled)",
  "input:not(:disabled, [type=hidden])",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "iframe",
  "audio[controls]",
  "video[controls]",
  "summary",
  "[contenteditable]:not([contenteditable=false])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ")

type Names = { "aria-label"?: string; "aria-labelledby"?: string }

/**
 * Gives a scroller with nothing focusable in it a tab stop, so the keyboard
 * can scroll it: Safari's Tab and a dialog's focus trap skip it otherwise.
 * While it scrolls, it is a group named by the caller's label, by the title
 * of the dialog around it, or "Content". Merge the result into the
 * scroller's props, before the caller's own.
 */
function useScrollStop({
  "aria-label": label,
  "aria-labelledby": labelledBy,
}: Names) {
  // The id of the dialog's title, "" without one, or null while the
  // scroller needs no stop.
  const [title, setTitle] = React.useState<string | null>(null)
  const ref = React.useCallback((el: HTMLElement | null) => {
    if (!el) return
    const update = () => {
      const scrolls =
        el.scrollHeight - el.clientHeight > 1 ||
        el.scrollWidth - el.clientWidth > 1
      const holdsFocusable = Array.from(el.querySelectorAll(focusable)).some(
        (node) => !node.closest("[inert]") && node.getClientRects().length > 0
      )
      setTitle(
        scrolls && !holdsFocusable
          ? (el
              .closest("[role=dialog], [role=alertdialog]")
              ?.getAttribute("aria-labelledby") ?? "")
          : null
      )
    }
    // The content's size decides whether it scrolls; new or changed
    // controls decide whether it needs the stop.
    const resize = new ResizeObserver(update)
    const watched = new WeakSet<Element>()
    const watchChildren = () => {
      for (const child of el.children) {
        if (watched.has(child)) continue
        watched.add(child)
        resize.observe(child)
      }
    }
    resize.observe(el)
    watchChildren()
    const mutation = new MutationObserver(() => {
      watchChildren()
      update()
    })
    mutation.observe(el, {
      childList: true,
      subtree: true,
      attributeFilter: [
        "contenteditable",
        "disabled",
        "hidden",
        "href",
        "inert",
        "tabindex",
      ],
    })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [])

  if (title === null) return { ref }
  return {
    ref,
    tabIndex: 0,
    role: "group",
    "aria-label": label ?? (labelledBy || title ? undefined : "Content"),
    "aria-labelledby": labelledBy ?? (label ? undefined : title || undefined),
  }
}

export { useScrollStop }
