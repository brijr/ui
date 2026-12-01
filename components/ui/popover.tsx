import * as React from "react"
import {
  Popover,
  PopoverArrow as PopoverArrowPrimitive,
  PopoverClose,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  PopoverShortcut as PopoverShortcutPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger,
  createPopoverController,
} from "@ui-sdk/react/popover"
import { cn } from "cn"

function PopoverContent<Payload = unknown>({
  className,
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof PopoverContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <PopoverContentPrimitive<Payload>
      sideOffset={sideOffset}
      className={cn(
        // The arrow hangs outside the popup, so one with an arrow can't scroll.
        "w-72 max-w-(--available-width) origin-(--transform-origin) overscroll-contain rounded-xl bg-popover p-4 text-sm wrap-break-word text-popover-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) outline-none not-has-[>[data-slot=popover-arrow]]:max-h-(--available-height) not-has-[>[data-slot=popover-arrow]]:overflow-y-auto data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:scale-95 data-starting-style:opacity-0 data-[presentation=sheet]:mx-auto data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-lg data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[calc(1rem+env(safe-area-inset-bottom))] data-[presentation=sheet]:transition-none data-[presentation=sheet]:data-ending-style:scale-100 data-[presentation=sheet]:data-ending-style:opacity-100 data-[presentation=sheet]:data-starting-style:scale-100 data-[presentation=sheet]:data-starting-style:opacity-100 motion-reduce:transition-none",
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
      className={cn("font-medium text-balance text-foreground", className)}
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
      className={cn("text-pretty text-muted-foreground", className)}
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

function PopoverShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof PopoverShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PopoverShortcutPrimitive
      className={cn(
        "text-xs text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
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
  PopoverShortcut,
  createPopoverController,
}
