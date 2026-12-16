"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlIndicator as SegmentedControlIndicatorPrimitive,
  SegmentedControlItem as SegmentedControlItemPrimitive,
  createSegmentedControlController,
} from "@ui-sdk/react/segmented-control"
import { cn } from "cn"

const revealed = new WeakSet<HTMLElement>()

function scrollToCheckedItem(root: HTMLElement) {
  const item = root.querySelector('[role="radio"][aria-checked="true"]')
  if (!item || root.scrollWidth <= root.clientWidth) return
  const edge = root.getBoundingClientRect()
  const box = item.getBoundingClientRect()
  if (box.left < edge.left) root.scrollLeft -= edge.left - box.left
  else if (box.right > edge.right) root.scrollLeft += box.right - edge.right
}

/**
 * A row that scrolls shows its checked item when it first lays out, so a
 * value past the edge isn't hidden. It checks again once web fonts have loaded
 * and resized the items, unless someone has scrolled the row.
 */
function revealCheckedItem(root: HTMLElement | null) {
  if (!root || !root.clientWidth || revealed.has(root)) return
  revealed.add(root)
  scrollToCheckedItem(root)
  const left = root.scrollLeft
  if (!("fonts" in document)) return
  document.fonts.ready.then(() => {
    if (root.isConnected && root.scrollLeft === left) scrollToCheckedItem(root)
  })
}

function SegmentedControl<T extends string = string>({
  className,
  size = "default",
  children,
  indicator = <SegmentedControlIndicator />,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlPrimitive<T>>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  size?: "sm" | "default"
  /** The marker behind the checked item. Pass your own, or `null` for none. */
  indicator?: React.ReactElement | null
}) {
  return (
    <SegmentedControlPrimitive<T>
      data-size={size}
      className={cn(
        // A row too long for its container scrolls, and clips at its edges. On
        // touch it grows, since a hit area can't reach past them.
        "group/segmented-control relative isolate inline-flex h-9 w-fit max-w-full items-center rounded-lg bg-muted p-0.5 text-muted-foreground aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[orientation=horizontal]:[scrollbar-width:none] data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overscroll-x-contain data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=horizontal]:data-[size=sm]:h-8 dark:aria-invalid:ring-destructive/40 pointer-coarse:data-[orientation=horizontal]:h-11 pointer-coarse:data-[orientation=horizontal]:data-[size=sm]:h-11",
        className
      )}
      {...mergeProps({ ref: revealCheckedItem }, props)}
    >
      {indicator}
      {children}
    </SegmentedControlPrimitive>
  )
}

function SegmentedControlIndicator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlIndicatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SegmentedControlIndicatorPrimitive
      className={cn(
        // It slides by transform and resizes to the item. It doesn't slide into
        // its first place, or after an arrow key: the marker lands with focus.
        "absolute top-0 left-0 -z-1 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) translate-x-(--segmented-control-indicator-left) translate-y-(--segmented-control-indicator-top) rounded-md bg-card shadow-(--elevation-control) duration-(--duration-layout) ease-(--easing-move) not-data-visible:hidden group-has-focus-visible/segmented-control:duration-0 data-[activation-direction=none]:duration-0 motion-safe:transition-[translate,width,height] dark:bg-foreground/15",
        className
      )}
      {...props}
    />
  )
}

function SegmentedControlItem({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlItemPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        // A checked item past the edge of a scrolling row is in view from the
        // first paint where the browser supports it, before revealCheckedItem.
        "group-data-[orientation=horizontal]/segmented-control:data-checked:snap-end group-data-[orientation=horizontal]/segmented-control:data-checked:[scroll-initial-target:nearest]",
        // The touch minimum replaces the implicit content minimum. Size from
        // the label first so a longer neighbor keeps its padding and scrolls.
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors outline-none select-none group-has-focus-visible/segmented-control:duration-0 group-data-[orientation=vertical]/segmented-control:h-auto group-data-[orientation=vertical]/segmented-control:min-h-8 group-data-[orientation=vertical]/segmented-control:flex-none group-data-[orientation=vertical]/segmented-control:justify-start group-data-[orientation=vertical]/segmented-control:py-1.5 group-data-[orientation=vertical]/segmented-control:text-start group-data-[orientation=vertical]/segmented-control:wrap-anywhere group-data-[orientation=vertical]/segmented-control:whitespace-normal not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset group-aria-invalid/segmented-control:focus-visible:ring-destructive/60 not-data-disabled:active:text-foreground dark:group-aria-invalid/segmented-control:focus-visible:ring-destructive/70 pointer-coarse:min-w-11 pointer-coarse:shrink-0 pointer-coarse:basis-auto pointer-coarse:group-data-[orientation=vertical]/segmented-control:min-h-11 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5 pointer-coarse:group-data-[orientation=vertical]/segmented-control:after:inset-y-0 data-checked:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  createSegmentedControlController,
}
