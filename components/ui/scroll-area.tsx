import * as React from "react"
import {
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive,
  ScrollAreaThumb,
  ScrollAreaViewport,
  createScrollAreaController,
} from "@ui-sdk/react/scroll-area"
import { cn } from "cn"

function ScrollArea({
  className,
  children,
  role,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  onScroll,
  viewportRef,
  scrollbar = <ScrollBar />,
  ...props
}: Omit<
  React.ComponentProps<typeof ScrollAreaPrimitive>,
  "className" | "children" | "onScroll"
> & {
  className?: string
  children?: React.ReactNode
  /** Runs when the viewport scrolls. The root itself never scrolls. */
  onScroll?: React.UIEventHandler<HTMLDivElement>
  /** The element that scrolls, for virtualizers and scroll restoration. `ref` is the root. */
  viewportRef?: React.Ref<HTMLDivElement>
  /**
   * The scrollbars. Pass your own (a fragment for both axes), or `null` for
   * the browser's. Without a horizontal bar, a long link or file name wraps;
   * with one, the content grows as wide as it needs.
   */
  scrollbar?: React.ReactElement | null
}) {
  return (
    <ScrollAreaPrimitive className={cn("relative", className)} {...props}>
      <ScrollAreaViewport
        ref={viewportRef}
        onScroll={onScroll}
        role={role}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        // Reaching the end stops there instead of scrolling the page, but only
        // on an axis that scrolls: a box that can't scroll would still catch
        // the wheel, and a sideways swipe meant to go back.
        className="size-full rounded-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-overflow-y:overscroll-y-contain [[data-overflow-x]>&]:overscroll-x-contain"
      >
        <ScrollAreaContent className="wrap-break-word">
          {children}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      {scrollbar}
      <ScrollAreaCorner />
    </ScrollAreaPrimitive>
  )
}

function ScrollBar({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ScrollAreaScrollbarPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ScrollAreaScrollbarPrimitive
      className={cn(
        "flex touch-none p-px opacity-0 transition-opacity duration-(--duration-state) ease-(--easing-state) select-none data-visible:opacity-100 data-horizontal:h-2.5 data-horizontal:flex-col data-vertical:w-2.5",
        className
      )}
      {...props}
    >
      <ScrollAreaThumb className="relative flex-1 rounded-full bg-foreground/20 forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none" />
    </ScrollAreaScrollbarPrimitive>
  )
}

export { ScrollArea, ScrollBar, createScrollAreaController }
