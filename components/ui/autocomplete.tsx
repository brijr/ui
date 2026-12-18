"use client"

import * as React from "react"
import {
  Autocomplete as AutocompletePrimitive,
  AutocompleteArrow as AutocompleteArrowPrimitive,
  AutocompleteClear as AutocompleteClearPrimitive,
  AutocompleteContent as AutocompleteContentPrimitive,
  AutocompleteEmpty as AutocompleteEmptyPrimitive,
  AutocompleteGroup,
  AutocompleteGroupLabel as AutocompleteGroupLabelPrimitive,
  AutocompleteInput as AutocompleteInputPrimitive,
  AutocompleteItem as AutocompleteItemPrimitive,
  AutocompleteItemIcon as AutocompleteItemIconPrimitive,
  AutocompleteItemText as AutocompleteItemTextPrimitive,
  AutocompleteLabel as AutocompleteLabelPrimitive,
  AutocompleteList as AutocompleteListPrimitive,
  AutocompleteSeparator as AutocompleteSeparatorPrimitive,
  AutocompleteStatus as AutocompleteStatusPrimitive,
  AutocompleteTrigger as AutocompleteTriggerPrimitive,
  createAutocompleteController,
  type ListData,
} from "@ui-sdk/react/autocomplete"
import { ChevronDownIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import {
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
} from "@/components/ui/input"

// The popup lines up with the whole box, not the bare input inside it.
const AutocompleteBoxContext = React.createContext<{
  box: HTMLElement | null
  setBox: (box: HTMLElement | null) => void
} | null>(null)

function Autocomplete(
  props: React.ComponentProps<typeof AutocompletePrimitive>
) {
  const [box, setBox] = React.useState<HTMLElement | null>(null)
  const context = React.useMemo(() => ({ box, setBox }), [box])

  return (
    <AutocompleteBoxContext.Provider value={context}>
      <AutocompletePrimitive {...props} />
    </AutocompleteBoxContext.Provider>
  )
}

/** Names the input without a `Field`. `AutocompleteLabel` heads a group. */
function AutocompleteFieldLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteLabelPrimitive
      className={cn("text-sm select-none data-disabled:opacity-50", className)}
      {...props}
    />
  )
}

/**
 * The text field in its box, with any buttons inside its end. `className`
 * sizes and places the box. The popup lines up with the box.
 */
function AutocompleteInput({
  className,
  clear = null,
  trigger = null,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteInputPrimitive>,
  "className"
> & {
  className?: string
  /** Empties the text. Pass `<AutocompleteClear />` to show one. */
  clear?: React.ReactElement | null
  /** Opens the suggestions. Pass `<AutocompleteTrigger />` to show one. */
  trigger?: React.ReactElement | null
}) {
  const context = React.useContext(AutocompleteBoxContext)

  return (
    <div
      ref={context?.setBox}
      data-slot="autocomplete-input-group"
      className={cn(
        inputGroupClassName,
        "has-[button]:pe-0.75 has-[input[data-disabled]]:cursor-not-allowed has-[input[data-disabled]]:bg-input/50 has-[input[data-disabled]]:opacity-50 has-[input[data-readonly]]:bg-muted/50 dark:has-[input[data-disabled]]:bg-input/80",
        // The box dims alone.
        "has-[input[data-disabled]]:**:data-disabled:opacity-100",
        className
      )}
    >
      <AutocompleteInputPrimitive
        // Typing picks from suggestions, so autocorrect would fight it.
        autoCorrect="off"
        className={cn(inputGroupControlClassName, "[unicode-bidi:plaintext]")}
        {...props}
      />
      {clear}
      {trigger}
    </div>
  )
}

function AutocompleteTrigger({
  className,
  children,
  "aria-label": label = "Show suggestions",
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteTriggerPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteTriggerPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <ChevronDownIcon aria-hidden="true" />}
    </AutocompleteTriggerPrimitive>
  )
}

/** Hides while the field is empty. */
function AutocompleteClear({
  className,
  children,
  "aria-label": label = "Clear",
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteClearPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteClearPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </AutocompleteClearPrimitive>
  )
}

function AutocompleteContent({
  className,
  sideOffset = 4,
  anchor,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteContentPrimitive>,
  "className"
> & {
  className?: string
}) {
  const context = React.useContext(AutocompleteBoxContext)

  return (
    <AutocompleteContentPrimitive
      sideOffset={sideOffset}
      anchor={anchor ?? context?.box ?? undefined}
      className={cn(
        // Suggestions opened by typing, or closed from the keyboard, skip the
        // animation.
        "flex max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[min(--spacing(40),var(--available-width))] origin-(--transform-origin) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) outline-none data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-(--duration-popup) data-[presentation=popover]:ease-(--easing-enter) data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-ending-style:duration-(--duration-popup-exit) data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-[modality=keyboard]:transition-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] motion-safe:data-[presentation=popover]:data-ending-style:scale-97 motion-safe:data-[presentation=popover]:data-starting-style:scale-95",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteArrow({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteArrowPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteArrowPrimitive
      className={cn(
        "size-2.5 rotate-45 border border-foreground/6 bg-popover data-[side=bottom]:-top-1.25 data-[side=bottom]:border-r-0 data-[side=bottom]:border-b-0 data-[side=left]:-right-1.25 data-[side=left]:border-b-0 data-[side=left]:border-l-0 data-[side=right]:-left-1.25 data-[side=right]:border-t-0 data-[side=right]:border-r-0 data-[side=top]:-bottom-1.25 data-[side=top]:border-t-0 data-[side=top]:border-l-0 dark:border-foreground/10",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AutocompleteListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AutocompleteListPrimitive
      className={cn(
        "max-h-80 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain wrap-anywhere outline-none not-empty:p-1",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteEmpty({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteEmptyPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteEmptyPrimitive
      className={cn(
        "text-sm text-muted-foreground not-empty:px-3 not-empty:py-2.5",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteStatus({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteStatusPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteStatusPrimitive
      className={cn(
        "text-xs text-muted-foreground not-empty:px-3 not-empty:py-2",
        className
      )}
      {...props}
    />
  )
}

/** Heads an `AutocompleteGroup`. */
function AutocompleteLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteGroupLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function AutocompleteItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AutocompleteItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AutocompleteItemPrimitive
      className={cn(
        // Bare text in an item reads in the direction of its own text.
        "relative flex w-full cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none [unicode-bidi:plaintext] not-data-highlighted:active:bg-accent not-data-highlighted:active:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground in-data-[modality=keyboard]:data-highlighted:inset-ring-2 in-data-[modality=keyboard]:data-highlighted:inset-ring-ring/50 pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteItemIcon({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteItemIconPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteItemIconPrimitive
      className={cn(
        "flex shrink-0 items-center justify-center data-mirror:rtl:-scale-x-100",
        className
      )}
      {...props}
    />
  )
}

/**
 * The suggestion's label, with what the text matched marked. A long label
 * wraps; a virtualized list with a fixed row height can pass `truncate`. It
 * reads in the direction of its own text.
 */
function AutocompleteItemText({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteItemTextPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteItemTextPrimitive
      className={cn(
        "min-w-0 [unicode-bidi:plaintext] [&_mark]:bg-transparent [&_mark]:text-inherit [&_mark]:underline [&_mark]:underline-offset-2 forced-colors:[&_mark]:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteSeparator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AutocompleteSeparatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AutocompleteSeparatorPrimitive
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Autocomplete,
  AutocompleteFieldLabel,
  AutocompleteInput,
  AutocompleteTrigger,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteArrow,
  AutocompleteList,
  AutocompleteEmpty,
  AutocompleteStatus,
  AutocompleteGroup,
  AutocompleteLabel,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteSeparator,
  createAutocompleteController,
  type ListData,
}
