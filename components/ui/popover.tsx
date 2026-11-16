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
        "w-72 origin-(--transform-origin) rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-md transition-[opacity,scale] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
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
        "size-2.5 rotate-45 border bg-popover data-[side=bottom]:border-r-0 data-[side=bottom]:border-b-0 data-[side=left]:border-b-0 data-[side=left]:border-l-0 data-[side=right]:border-t-0 data-[side=right]:border-r-0 data-[side=top]:border-t-0 data-[side=top]:border-l-0",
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
