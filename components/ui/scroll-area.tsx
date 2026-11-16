import * as React from "react"
import {
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area"
import { cn } from "cn"

function ScrollArea({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ScrollAreaPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ScrollAreaPrimitive className={cn("relative", className)} {...props}>
      <ScrollAreaViewport className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <ScrollAreaContent>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollBar />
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
        "flex touch-none p-px opacity-0 transition-opacity duration-150 select-none data-visible:opacity-100 motion-reduce:transition-none data-horizontal:h-2.5 data-horizontal:flex-col data-vertical:w-2.5",
        className
      )}
      {...props}
    >
      <ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
    </ScrollAreaScrollbarPrimitive>
  )
}

export { ScrollArea, ScrollBar }
