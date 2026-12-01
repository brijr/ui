"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxChip as ComboboxChipPrimitive,
  ComboboxChipRemove as ComboboxChipRemovePrimitive,
  ComboboxChips as ComboboxChipsPrimitive,
  ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive,
  ComboboxClear as ComboboxClearPrimitive,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxCreate as ComboboxCreatePrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroup,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemIcon,
  ComboboxItemIndicator,
  ComboboxItemText as ComboboxItemTextPrimitive,
  ComboboxLabel as ComboboxLabelPrimitive,
  ComboboxList as ComboboxListPrimitive,
  ComboboxSelectAll as ComboboxSelectAllPrimitive,
  ComboboxSeparator as ComboboxSeparatorPrimitive,
  ComboboxStatus as ComboboxStatusPrimitive,
  ComboboxTrigger as ComboboxTriggerPrimitive,
  ComboboxValue,
  ComboboxValueIcon,
  createComboboxController,
  type ListData,
} from "@ui-sdk/react/combobox"
import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import {
  inputClassName,
  inputGroupButtonClassName,
  inputGroupClassName,
} from "@/components/ui/input"

function ComboboxFieldLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxLabelPrimitive
      className={cn(
        "text-sm leading-snug font-medium select-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/**
 * The text field, with its buttons inside its end. `className` sizes and
 * places the whole control. For chips use `ComboboxChipsInput`, and inside the
 * popup use `ComboboxSearch`.
 */
function ComboboxInput({
  className,
  clear = null,
  trigger = <ComboboxInputTrigger />,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxInputPrimitive>, "className"> & {
  className?: string
  /** Empties the value. Pass `<ComboboxClear />` to show one. */
  clear?: React.ReactElement | null
  /** Opens the list. Pass your own, or `null` for none. */
  trigger?: React.ReactElement | null
}) {
  return (
    <div
      data-slot="combobox-input-group"
      className={cn("relative flex w-full min-w-0 items-center", className)}
    >
      <ComboboxInputPrimitive
        className={cn(
          inputClassName,
          "data-readonly:bg-muted/50",
          clear && trigger ? "pr-17" : clear || trigger ? "pr-9" : null
        )}
        {...props}
      />
      <div className="absolute right-1 flex items-center">
        {clear}
        {trigger}
      </div>
    </div>
  )
}

function ComboboxInputTrigger({
  className,
  children,
  "aria-label": label = "Show options",
  ...props
}: Omit<React.ComponentProps<typeof ComboboxTriggerPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxTriggerPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <ChevronDownIcon aria-hidden="true" />}
    </ComboboxTriggerPrimitive>
  )
}

function ComboboxClear({
  className,
  children,
  "aria-label": label = "Clear",
  ...props
}: Omit<React.ComponentProps<typeof ComboboxClearPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxClearPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ComboboxClearPrimitive>
  )
}

/**
 * A button that shows the value and opens the list, for a combobox whose input
 * is a `ComboboxSearch` in the popup. Wire it with `useComboboxPopup` and name
 * it with `aria-label`.
 */
function ComboboxTrigger({
  className,
  size = "default",
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  size?: "sm" | "default"
}) {
  return (
    <ComboboxTriggerPrimitive
      data-size={size}
      className={cn(
        "relative flex w-fit max-w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-3 py-1 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-readonly:bg-muted/50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=sm]:px-2.5 *:data-[slot=combobox-value]:min-w-0 *:data-[slot=combobox-value]:flex-1 *:data-[slot=combobox-value]:truncate *:data-[slot=combobox-value]:text-left dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.25 pointer-coarse:data-[size=sm]:after:-inset-y-1.75 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon aria-hidden="true" className="size-4 opacity-50" />
    </ComboboxTriggerPrimitive>
  )
}

/** The search field at the top of the popup. `className` styles its row. */
function ComboboxSearch({
  className,
  icon = <SearchIcon aria-hidden="true" />,
  "aria-label": label = "Search",
  ...props
}: Omit<React.ComponentProps<typeof ComboboxInputPrimitive>, "className"> & {
  className?: string
  /** Before the field. Pass your own, or `null` for none. */
  icon?: React.ReactElement | null
}) {
  return (
    <div
      data-slot="combobox-search"
      className={cn(
        "flex h-9 shrink-0 items-center gap-2 border-b px-3 text-muted-foreground [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
        className
      )}
    >
      {icon}
      <ComboboxInputPrimitive
        autoFocus
        aria-label={label}
        className="h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground md:pointer-fine:text-sm"
        {...props}
      />
    </div>
  )
}

/**
 * Wires a combobox whose input is in its popup: the popup lines up with the
 * trigger, the search starts empty with a match highlighted,
 * and focus returns to the trigger.
 *
 *     const popup = useComboboxPopup()
 *     <Combobox {...popup.root}>
 *       <ComboboxTrigger {...popup.trigger} aria-label="Country">…
 *       <ComboboxContent {...popup.content}>…
 */
function useComboboxPopup() {
  const [trigger, setTrigger] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  return {
    root: {
      autoHighlight: "always" as const,
      query,
      onQueryChange: (next: string) => setQuery(next),
      onOpenChange: (open: boolean) => {
        if (open) setQuery("")
      },
      onOpenChangeComplete: (open: boolean) => {
        // Leave focus where a press outside the popup has put it.
        const active = trigger?.ownerDocument.activeElement
        if (!open && (!active || active === trigger?.ownerDocument.body)) {
          trigger?.focus()
        }
      },
    },
    trigger: { ref: setTrigger },
    content: { anchor: trigger },
  }
}

/** The box for a multiple combobox: its chips and a `ComboboxChipsInput`. */
function ComboboxChips({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxChipsPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxChipsPrimitive
      className={cn(
        inputGroupClassName,
        "h-auto min-h-9 flex-wrap gap-1 px-1.25 py-1 has-data-[slot=combobox-chips-overflow]:flex-nowrap has-data-[slot=combobox-chips-overflow]:overflow-hidden has-data-[slot=combobox-chips-overflow]:*:data-[slot=combobox-chip]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxInputPrimitive
      className={cn(
        "h-6.5 min-w-20 flex-1 bg-transparent px-1.75 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:pointer-fine:text-sm",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChip({
  className,
  children,
  remove = (
    <ComboboxChipRemove
      aria-label={
        typeof children === "string" ? `Remove ${children}` : "Remove"
      }
    />
  ),
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxChipPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  /** Takes the chip away. Pass your own, or `null` for none. */
  remove?: React.ReactElement | null
}) {
  return (
    <ComboboxChipPrimitive
      className={cn(
        "flex h-6.5 max-w-full min-w-0 items-center gap-0.5 rounded-md bg-secondary pl-2 text-xs font-medium text-secondary-foreground outline-none not-has-data-[slot=combobox-chip-remove]:pr-2 focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {remove}
    </ComboboxChipPrimitive>
  )
}

function ComboboxChipRemove({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxChipRemovePrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ComboboxChipRemovePrimitive
      className={cn(
        "relative inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ComboboxChipRemovePrimitive>
  )
}

/** Keeps the chips on one line, and counts the ones that don't fit. */
function ComboboxChipsOverflow({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxChipsOverflowPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ComboboxChipsOverflowPrimitive
      className={cn(
        "shrink-0 px-1 text-xs font-medium text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    >
      {children ?? ((state) => `+${state.count}`)}
    </ComboboxChipsOverflowPrimitive>
  )
}

function ComboboxContent({
  className,
  sideOffset = 4,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "flex max-h-(--available-height) w-(--anchor-width) min-w-40 origin-(--transform-origin) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) outline-none data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-(--duration-popup) data-[presentation=popover]:ease-(--easing-enter) data-[presentation=popover]:data-ending-style:scale-95 data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-ending-style:duration-(--duration-popup-exit) data-[presentation=popover]:data-starting-style:scale-95 data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function ComboboxList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxListPrimitive
      className={cn(
        "max-h-80 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain outline-none not-empty:p-1",
        className
      )}
      {...props}
    />
  )
}

function ComboboxEmpty({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxEmptyPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxEmptyPrimitive
      className={cn(
        "text-sm text-muted-foreground not-empty:px-3 not-empty:py-2.5",
        className
      )}
      {...props}
    />
  )
}

function ComboboxStatus({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxStatusPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxStatusPrimitive
      className={cn(
        "text-xs text-muted-foreground not-empty:px-3 not-empty:py-2",
        className
      )}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxGroupLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ComboboxGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

const itemClassName =
  "relative flex w-full cursor-default items-center gap-2 rounded-lg py-1.5 pr-8 pl-2 text-sm outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground"

function ComboboxItem<T = string>({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxItemPrimitive<T>>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ComboboxItemPrimitive<T>
      className={cn(itemClassName, className)}
      {...props}
    >
      {children}
      <ComboboxItemIndicator className="absolute right-2 flex size-3.5 items-center justify-center">
        <CheckIcon aria-hidden="true" className="size-4" />
      </ComboboxItemIndicator>
    </ComboboxItemPrimitive>
  )
}

/** The item's label, with what the text matched marked. */
function ComboboxItemText({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxItemTextPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxItemTextPrimitive
      className={cn(
        "min-w-0 truncate [&_mark]:bg-transparent [&_mark]:font-medium [&_mark]:text-inherit [&_mark]:underline [&_mark]:underline-offset-2",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSelectAll({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxSelectAllPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ComboboxSelectAllPrimitive
      className={cn(itemClassName, "font-medium", className)}
      {...props}
    />
  )
}

/** Offers to create what was typed, when no option matches it. */
function ComboboxCreate({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxCreatePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxCreatePrimitive
      className={cn(
        itemClassName,
        "data-pending:cursor-progress data-pending:opacity-70",
        className
      )}
      {...props}
    >
      {children ?? ((state) => `Create “${state.query}”`)}
    </ComboboxCreatePrimitive>
  )
}

function ComboboxSeparator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxSeparatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ComboboxSeparatorPrimitive
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

export {
  Combobox,
  ComboboxFieldLabel,
  ComboboxInput,
  ComboboxInputTrigger,
  ComboboxClear,
  ComboboxTrigger,
  ComboboxSearch,
  ComboboxValue,
  ComboboxValueIcon,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChipsOverflow,
  ComboboxContent,
  ComboboxList,
  ComboboxEmpty,
  ComboboxStatus,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemText,
  ComboboxSelectAll,
  ComboboxCreate,
  ComboboxSeparator,
  createComboboxController,
  useComboboxPopup,
  type ListData,
}
