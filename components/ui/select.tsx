import * as React from "react"
import {
  Select,
  SelectContent as SelectContentPrimitive,
  SelectGroup,
  SelectGroupLabel as SelectGroupLabelPrimitive,
  SelectItem as SelectItemPrimitive,
  SelectItemIcon,
  SelectItemIndicator,
  SelectLabel as SelectLabelPrimitive,
  SelectSeparator as SelectSeparatorPrimitive,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue,
  SelectValueIcon,
  createSelectController,
  type ListData,
} from "@ui-sdk/react/select"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { cn } from "cn"

function SelectFieldLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof SelectLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SelectLabelPrimitive
      className={cn("text-sm select-none data-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof SelectTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  size?: "sm" | "default"
}) {
  return (
    <SelectTriggerPrimitive
      data-size={size}
      className={cn(
        // The value reads in the direction of its own text, so a long value
        // in the other direction still shows its start. It still sits at the
        // page's start, which `text-start` would turn around with the text.
        "relative flex w-fit max-w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-input bg-transparent py-1 ps-3 pe-2.5 text-base whitespace-nowrap transition-colors outline-none select-none not-data-disabled:not-data-readonly:hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:not-data-readonly:active:bg-muted aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-placeholder:text-muted-foreground data-readonly:bg-muted/50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=sm]:ps-2.5 data-[size=sm]:pe-2 *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:flex-1 *:data-[slot=select-value]:truncate *:data-[slot=select-value]:[unicode-bidi:plaintext] *:data-[slot=select-value]:ltr:text-left *:data-[slot=select-value]:rtl:text-right dark:bg-input/30 dark:not-data-disabled:not-data-readonly:hover:bg-input/50 dark:not-data-disabled:not-data-readonly:active:bg-input/50 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-readonly:bg-muted/50 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.25 pointer-coarse:data-[size=sm]:after:-inset-y-1.75 pointer-fine:text-sm data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon aria-hidden="true" className="size-4" />
    </SelectTriggerPrimitive>
  )
}

function SelectContent({
  className,
  sideOffset = 4,
  ...props
}: Omit<React.ComponentProps<typeof SelectContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SelectContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        // A list opened or closed from the keyboard skips the animation.
        "max-h-(--available-height) max-w-(--available-width) min-w-[var(--anchor-width)] origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl bg-popover p-1 wrap-anywhere text-popover-foreground shadow-(--elevation-popup) outline-none data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-(--duration-popup) data-[presentation=popover]:ease-(--easing-enter) data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-ending-style:duration-(--duration-popup-exit) data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-[modality=keyboard]:transition-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[calc(0.25rem+env(safe-area-inset-bottom))] motion-safe:data-[presentation=popover]:data-ending-style:scale-97 motion-safe:data-[presentation=popover]:data-starting-style:scale-95",
        className
      )}
      {...props}
    />
  )
}

function SelectLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof SelectGroupLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SelectGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

/** The old name of `SelectLabel`, a group's label. */
const SelectGroupLabel = SelectLabel

function SelectItem<T = string>({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof SelectItemPrimitive<T>>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <SelectItemPrimitive<T>
      className={cn(
        // The label reads in the direction of its own text.
        "relative flex w-full cursor-default items-center gap-2 rounded-lg py-1.5 ps-2 pe-8 text-sm outline-none select-none [unicode-bidi:plaintext] not-data-[highlighted]:active:bg-accent not-data-[highlighted]:active:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground in-data-[modality=keyboard]:data-[highlighted]:inset-ring-2 in-data-[modality=keyboard]:data-[highlighted]:inset-ring-ring/50 pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <SelectItemIndicator className="absolute end-2 flex size-4 items-center justify-center">
        <CheckIcon aria-hidden="true" className="size-4" />
      </SelectItemIndicator>
    </SelectItemPrimitive>
  )
}

function SelectSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof SelectSeparatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SelectSeparatorPrimitive
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Select,
  SelectFieldLabel,
  SelectGroup,
  SelectLabel,
  SelectGroupLabel,
  SelectValue,
  SelectValueIcon,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectSeparator,
  createSelectController,
  type ListData,
}
