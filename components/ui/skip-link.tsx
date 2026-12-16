"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

/**
 * The first thing in the page for keyboard users: hidden until it has focus,
 * then a pill at the top that jumps past the header. Point `href` at the
 * main content's id.
 */
function SkipLink({
  href = "#main",
  className,
  render,
  children = "Skip to content",
  onClick,
  ...props
}: Omit<PartProps<"a">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
}) {
  return renderElement(
    "a",
    {
      "data-slot": "skip-link",
      href,
      className: cn(
        // A pill as wide as its label, inside both edges of the window, or of
        // the box when `absolute`. A label that wraps, as at 200% text, keeps
        // its words clear of the corners, and stays one box when `static`
        // keeps it in the flow. The insets are physical, like the notch they clear;
        // with both set, the page's direction picks the side, as start and end did.
        "fixed top-[calc(--spacing(2)+env(safe-area-inset-top))] right-[calc(--spacing(2)+env(safe-area-inset-right))] left-[calc(--spacing(2)+env(safe-area-inset-left))] z-50 inline-block w-fit rounded-4xl bg-popover px-3 py-1.5 text-sm text-foreground shadow-(--elevation-popup) outline-none not-focus:sr-only focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5",
        className
      ),
      // The browser follows the hash; focus goes along too, so the next Tab
      // starts after the header in every browser.
      onClick(event: React.MouseEvent<HTMLAnchorElement>) {
        onClick?.(event)
        if (event.defaultPrevented || !href.startsWith("#")) return
        const target = document.getElementById(idFromHash(href.slice(1)))
        if (!target) return
        if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1")
        }
        target.focus()
      },
      children,
      ...props,
    },
    render
  )
}

/** An encoded id like `%C3%BCbersicht`, or one with a bare `%` left as it is. */
function idFromHash(hash: string) {
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}

export { SkipLink }
