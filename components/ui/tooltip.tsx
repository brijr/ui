import * as React from "react"
import {
  Tooltip as TooltipPrimitive,
  TooltipArrow as TooltipArrowPrimitive,
  TooltipContent as TooltipContentPrimitive,
  TooltipShortcut as TooltipShortcutPrimitive,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/react/tooltip"
import { cn } from "cn"

function Tooltip({
  delay = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive>) {
  return <TooltipPrimitive delay={delay} {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 6,
  ...props
}: Omit<React.ComponentProps<typeof TooltipContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TooltipContentPrimitive
      side={side}
      sideOffset={sideOffset}
      className={cn(
        "w-fit origin-(--transform-origin) rounded-md bg-primary px-2.5 py-1 text-xs text-balance text-primary-foreground shadow-md transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function TooltipArrow({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TooltipArrowPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TooltipArrowPrimitive
      className={cn("size-2 rotate-45 rounded-[2px] bg-primary", className)}
      {...props}
    />
  )
}

function TooltipShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TooltipShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TooltipShortcutPrimitive
      className={cn("ms-1.5 text-primary-foreground/70", className)}
      {...props}
    />
  )
}

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipArrow,
  TooltipShortcut,
  createTooltipController,
}
