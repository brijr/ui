"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

/**
 * A bar that sticks to the top of the page and draws its bottom edge once the
 * page scrolls past `threshold`, setting `data-scrolled`. Its height and
 * layout are yours. Children can follow the state with
 * `group-data-scrolled/site-header:`.
 */
function SiteHeader({
  className,
  render,
  threshold = 8,
  ...props
}: Omit<PartProps<"header">, "className"> & {
  className?: string
  /** How far the window scrolls, in pixels, before the header shows its edge. */
  threshold?: number
}) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [threshold])

  return renderElement(
    "header",
    {
      "data-slot": "site-header",
      "data-scrolled": scrolled || undefined,
      className: cn(
        // The edge is always there, transparent until scrolled, so it never moves the page.
        "group/site-header sticky top-0 z-40 border-b border-transparent bg-background transition-[border-color] duration-(--duration-state) ease-(--easing-state) data-scrolled:border-border",
        className
      ),
      ...props,
    },
    render
  )
}

export { SiteHeader }
