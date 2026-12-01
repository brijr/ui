import * as React from "react"
import {
  HoverCard,
  HoverCardArrow as HoverCardArrowPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger,
  createHoverCardController,
} from "@ui-sdk/react/hover-card"
import { cn } from "cn"

function HoverCardContent<Payload = unknown>({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof HoverCardContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <HoverCardContentPrimitive<Payload>
      align={align}
      side={side}
      sideOffset={sideOffset}
      className={cn(
        // The arrow hangs outside the popup, so one with an arrow can't scroll.
        "w-64 max-w-(--available-width) origin-(--transform-origin) overscroll-contain rounded-xl bg-popover p-4 text-sm wrap-break-word text-popover-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) outline-none not-has-[>[data-slot=hover-card-arrow]]:max-h-(--available-height) not-has-[>[data-slot=hover-card-arrow]]:overflow-y-auto data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function HoverCardArrow({
  className,
  ...props
}: Omit<React.ComponentProps<typeof HoverCardArrowPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <HoverCardArrowPrimitive
      className={cn(
        "size-2.5 rotate-45 border border-foreground/6 bg-popover data-[side=bottom]:-top-1.25 data-[side=bottom]:border-r-0 data-[side=bottom]:border-b-0 data-[side=left]:-right-1.25 data-[side=left]:border-b-0 data-[side=left]:border-l-0 data-[side=right]:-left-1.25 data-[side=right]:border-t-0 data-[side=right]:border-r-0 data-[side=top]:-bottom-1.25 data-[side=top]:border-t-0 data-[side=top]:border-l-0 dark:border-foreground/10",
        className
      )}
      {...props}
    />
  )
}

export {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardArrow,
  createHoverCardController,
}
