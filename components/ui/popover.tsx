import * as React from "react"
import {
  Popover,
  PopoverArrow as PopoverArrowPrimitive,
  PopoverClose,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger,
} from "@ui-sdk/react/popover"
import { cn } from "cn"

function PopoverContent({
  className,
  sideOffset = 4,
  ...props
}: Omit<React.ComponentProps<typeof PopoverContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PopoverContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "w-72 origin-(--transform-origin) rounded-xl bg-popover p-4 text-sm wrap-break-word text-popover-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function PopoverTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof PopoverTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PopoverTitlePrimitive
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof PopoverDescriptionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <PopoverDescriptionPrimitive
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

function PopoverArrow({
  className,
  ...props
}: Omit<React.ComponentProps<typeof PopoverArrowPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PopoverArrowPrimitive
      className={cn(
        "size-2.5 rotate-45 border border-foreground/6 bg-popover data-[side=bottom]:-top-1.25 data-[side=bottom]:border-r-0 data-[side=bottom]:border-b-0 data-[side=left]:-right-1.25 data-[side=left]:border-b-0 data-[side=left]:border-l-0 data-[side=right]:-left-1.25 data-[side=right]:border-t-0 data-[side=right]:border-r-0 data-[side=top]:-bottom-1.25 data-[side=top]:border-t-0 data-[side=top]:border-l-0 dark:border-foreground/10",
        className
      )}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
  PopoverArrow,
}
