import * as React from "react"
import {
  HoverCard,
  HoverCardArrow as HoverCardArrowPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger,
  createHoverCardController,
} from "@ui-sdk/react/hover-card"
import { cn } from "cn"

function HoverCardContent({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 4,
  ...props
}: Omit<React.ComponentProps<typeof HoverCardContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <HoverCardContentPrimitive
      align={align}
      side={side}
      sideOffset={sideOffset}
      className={cn(
        "w-64 origin-(--transform-origin) rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-md transition-[opacity,scale] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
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
        "size-2.5 rotate-45 border bg-popover data-[side=bottom]:border-r-0 data-[side=bottom]:border-b-0 data-[side=left]:border-b-0 data-[side=left]:border-l-0 data-[side=right]:border-t-0 data-[side=right]:border-r-0 data-[side=top]:border-t-0 data-[side=top]:border-l-0",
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
