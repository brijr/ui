"use client"

import * as React from "react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"

const moveRows = layoutMotion("table-row")

/** Whether the element scrolls. `ref` goes on it. */
function useScrolls() {
  const [scrolls, setScrolls] = React.useState(false)
  const ref = React.useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    // Mark each side that hides columns, so the fade shows only there.
    // scrollLeft runs negative right to left.
    const edges = () => {
      const hidden = el.scrollWidth - el.clientWidth
      const scrolled = Math.abs(el.scrollLeft)
      el.toggleAttribute("data-overflow-x", hidden > 1)
      el.toggleAttribute("data-at-x-start", scrolled < 1)
      el.toggleAttribute("data-at-x-end", hidden - scrolled < 1)
    }
    const resize = new ResizeObserver(() => {
      setScrolls(
        getComputedStyle(el).overflowX !== "visible" &&
          (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
      )
      edges()
    })
    resize.observe(el)
    for (const child of el.children) resize.observe(child)
    el.addEventListener("scroll", edges, { passive: true })
    const cleanup = moveRows(el)
    return () => {
      resize.disconnect()
      el.removeEventListener("scroll", edges)
      cleanup?.()
    }
  }, [])
  return { scrolls, ref }
}

// Only a table that scrolls keeps a sideways swipe at its end from paging
// back: a box that can't scroll still stops the gesture in Chrome.
// A table cut off at an edge fades out there, so it reads as one that
// scrolls even where scrollbars stay hidden. Keyboard focus drops the fade,
// which would clip the ring.
const edgeFade =
  "[--fade-end:transparent] [--fade-start:transparent] [--fade-to:right] rtl:[--fade-to:left] data-at-x-end:[--fade-end:#000] data-at-x-start:[--fade-start:#000] not-focus-visible:data-overflow-x:[mask-image:linear-gradient(to_var(--fade-to),var(--fade-start),#000_1.5rem,#000_calc(100%-1.5rem),var(--fade-end))]"

/** The scroller around a Table. When it scrolls it is a tab stop, which Safari doesn't make it. */
function TableContainer({
  children,
  "aria-label": label,
  "aria-labelledby": labelledBy,
}: Pick<
  React.ComponentProps<"div">,
  "children" | "aria-label" | "aria-labelledby"
>) {
  const { scrolls, ref } = useScrolls()

  return (
    <div
      ref={ref}
      data-slot="table-container"
      className={cn(
        "relative w-full overflow-x-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-overflow-x:overscroll-x-contain",
        edgeFade
      )}
      {...(scrolls && {
        tabIndex: 0,
        role: "group",
        "aria-label": label ?? (labelledBy ? undefined : "Table"),
        "aria-labelledby": labelledBy,
      })}
    >
      {children}
    </div>
  )
}

export { TableContainer }
