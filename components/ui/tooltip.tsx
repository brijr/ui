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
  delay = 500,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive>) {
  return <TooltipPrimitive delay={delay} {...props} />
}

function TooltipContent<Payload = unknown>({
  className,
  side = "top",
  sideOffset = 6,
  ...props
}: Omit<
  React.ComponentProps<typeof TooltipContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <TooltipContentPrimitive<Payload>
      side={side}
      sideOffset={sideOffset}
      className={cn(
        // The first tooltip grows in and every tooltip fades out. One that
        // opens at once because a neighbour was just open skips its entrance,
        // and the neighbour it replaces drops its fade, so the two never
        // overlap while the pointer sweeps along a toolbar.
        "w-fit max-w-[min(20rem,var(--available-width))] origin-(--transform-origin) rounded-md bg-primary px-2.5 py-1 text-xs text-balance wrap-break-word text-primary-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-instant:not-data-ending-style:transition-none data-starting-style:opacity-0 motion-safe:data-starting-style:scale-97 [:root:has([data-slot=tooltip-content][data-instant][data-open])_&]:data-ending-style:transition-none",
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
      className={cn(
        "size-2 rotate-45 rounded-[2px] bg-primary data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1",
        className
      )}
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
