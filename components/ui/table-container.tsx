"use client"

import * as React from "react"
import { layoutMotion } from "@/lib/layout-motion"

const moveRows = layoutMotion("table-row")

/** Whether the element scrolls. `ref` goes on it. */
function useScrolls() {
  const [scrolls, setScrolls] = React.useState(false)
  const ref = React.useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    const resize = new ResizeObserver(() =>
      setScrolls(
        getComputedStyle(el).overflowX !== "visible" &&
          (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
      )
    )
    resize.observe(el)
    for (const child of el.children) resize.observe(child)
    const cleanup = moveRows(el)
    return () => {
      resize.disconnect()
      cleanup?.()
    }
  }, [])
  return { scrolls, ref }
}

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
      className="relative w-full overflow-x-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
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
