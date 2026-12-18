"use client"

import * as React from "react"
import {
  Resizable as ResizablePrimitive,
  ResizableHandle as ResizableHandlePrimitive,
  ResizablePanel as ResizablePanelPrimitive,
  createResizableController,
} from "@ui-sdk/react/resizable"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

function Resizable({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ResizablePrimitive>, "className"> & {
  className?: string
}) {
  // A saved layout is restored once the group attaches, after the first
  // paint. Panels animate only from the frame after, so a page never loads
  // moving.
  const [settled, setSettled] = React.useState(false)
  React.useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSettled(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <ResizablePrimitive
      data-settled={settled || undefined}
      className={cn("size-full min-w-0", className)}
      {...props}
    />
  )
}

function ResizablePanel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ResizablePanelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ResizablePanelPrimitive
      className={cn(
        // Collapsing and expanding animate. A drag doesn't, so the handle
        // stays under the pointer, except for the snap when it crosses into a
        // collapse. Nor do the arrow keys or Enter on a focused handle.
        "min-h-0 min-w-0 overflow-auto transition-none duration-(--duration-layout) ease-(--easing-move) in-data-dragging:duration-0 [:has(>[data-slot=resizable-handle]:focus-visible)>&]:duration-0 [[data-dragging]:has(>[data-collapsed]+[data-dragging],>[data-dragging]+[data-collapsed])>&]:duration-(--duration-layout) motion-safe:[[data-settled]>&]:transition-[flex-basis]",
        // A scroll area that fills the panel keeps its focus ring inside, where
        // the panel's edge can't cut it off.
        "[&>[data-slot=scroll-area]>[data-slot=scroll-area-viewport]]:focus-visible:ring-inset",
        className
      )}
      {...props}
    />
  )
}

/**
 * The line between two panels. Name it with `aria-label`. UI SDK widens its
 * hit area for mouse and touch, so the line itself stays 1px. Put a
 * `ResizableGrip` inside to show it can be dragged.
 */
function ResizableHandle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ResizableHandlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ResizableHandlePrimitive
      className={cn(
        "group/resizable-handle relative z-1 flex shrink-0 items-center justify-center bg-border transition-colors outline-none focus-visible:bg-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-dragging:bg-ring data-hovering:bg-ring/50 data-hovering:data-dragging:bg-ring data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none data-disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function ResizableGrip({
  className,
  render,
  ...props
}: Omit<PartProps<"span">, "className"> & { className?: string }) {
  return renderElement(
    "span",
    {
      "data-slot": "resizable-grip",
      "aria-hidden": true,
      className: cn(
        // The line takes 24px of touch on its own. The grip reaches 44px, so it doesn't cover the panels' content.
        "absolute shrink-0 rounded-full bg-control transition-colors group-data-dragging/resizable-handle:bg-ring group-data-hovering/resizable-handle:bg-ring group-data-[orientation=horizontal]/resizable-handle:h-6 group-data-[orientation=horizontal]/resizable-handle:w-1 group-data-[orientation=vertical]/resizable-handle:h-1 group-data-[orientation=vertical]/resizable-handle:w-6 forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-11 pointer-coarse:after:-translate-1/2",
        className
      ),
      ...props,
    },
    render
  )
}

export {
  Resizable,
  ResizablePanel,
  ResizableHandle,
  ResizableGrip,
  createResizableController,
}
