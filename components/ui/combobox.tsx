"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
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
  type ComboboxOptions,
  type ListData,
} from "@ui-sdk/react/combobox"
import { useFieldControl } from "@ui-sdk/react/field"
import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"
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
      className={cn("text-sm select-none data-disabled:opacity-50", className)}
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
        // A filter, not prose: autocorrect would swap a half-typed name for a dictionary word.
        autoCorrect="off"
        className={cn(
          inputClassName,
          "[unicode-bidi:plaintext] data-readonly:bg-muted/50",
          clear && trigger
            ? "pe-17 pointer-coarse:pe-25"
            : clear || trigger
              ? "pe-9 pointer-coarse:pe-14"
              : null
        )}
        {...props}
      />
      <div className="absolute end-1 flex items-center">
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
 * it with `aria-label` or a Field's label. The name is read before the value.
 * A `ComboboxValue` placed straight inside truncates to fit.
 */
function ComboboxTrigger({
  className,
  size = "default",
  children,
  id,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ...props
}: Omit<
  React.ComponentProps<typeof ComboboxTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  size?: "sm" | "default"
}) {
  const madeId = React.useId()
  const triggerId = id ?? madeId
  // A name on a button replaces its content, so each kind is joined to the value instead.
  const field = useFieldControl()
  const named = labelledBy ?? field?.props({ id: triggerId })["aria-labelledby"]

  return (
    <ComboboxTriggerPrimitive
      id={triggerId}
      aria-haspopup="listbox"
      aria-labelledby={named ? `${named} ${triggerId}` : undefined}
      data-size={size}
      className={cn(
        // The value reads in the direction of its own text, so a long value
        // in the other direction still shows its start. It still sits at the
        // page's start, which `text-start` would turn around with the text.
        "relative flex w-fit max-w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-input bg-transparent py-1 ps-3 pe-2.5 text-base whitespace-nowrap transition-colors outline-none select-none not-data-disabled:not-data-readonly:hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:not-data-readonly:active:bg-muted aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-readonly:bg-muted/50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=sm]:ps-2.5 data-[size=sm]:pe-2 *:data-[slot=combobox-value]:min-w-0 *:data-[slot=combobox-value]:flex-1 *:data-[slot=combobox-value]:truncate *:data-[slot=combobox-value]:[unicode-bidi:plaintext] *:data-[slot=combobox-value]:ltr:text-left *:data-[slot=combobox-value]:rtl:text-right dark:bg-input/30 dark:not-data-disabled:not-data-readonly:hover:bg-input/50 dark:not-data-disabled:not-data-readonly:active:bg-input/50 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-readonly:bg-muted/50 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.25 pointer-coarse:data-[size=sm]:after:-inset-y-1.75 pointer-fine:text-sm data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {label && !named ? <span className="sr-only">{label}, </span> : null}
      {React.Children.map(children, (child) =>
        // The value renders bare text, so it gets a box to truncate in.
        React.isValidElement(child) && child.type === ComboboxValue ? (
          <span data-slot="combobox-value">{child}</span>
        ) : (
          child
        )
      )}
      <ChevronDownIcon aria-hidden="true" className="size-4" />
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
        "flex h-9 shrink-0 items-center gap-2 border-b px-3 text-muted-foreground pointer-coarse:min-h-11 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
        className
      )}
    >
      {icon}
      <ComboboxInputPrimitive
        autoFocus
        autoCorrect="off"
        aria-label={label}
        className="h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground pointer-fine:text-sm"
        {...props}
      />
    </div>
  )
}

type ComboboxPopupOptions = Pick<
  ComboboxOptions,
  "onQueryChange" | "onOpenChange" | "onOpenChangeComplete"
>

/**
 * Wires a combobox whose input is in its popup: the popup lines up with the
 * trigger, the search starts empty with a match highlighted,
 * and focus returns to the trigger.
 *
 * Your own handlers for these changes go in its options.
 *
 *     const popup = useComboboxPopup()
 *     <Combobox {...popup.root}>
 *       <ComboboxTrigger {...popup.trigger} aria-label="Country">…
 *       <ComboboxContent {...popup.content}>…
 */
function useComboboxPopup({
  onQueryChange,
  onOpenChange,
  onOpenChangeComplete,
}: ComboboxPopupOptions = {}) {
  const [trigger, setTrigger] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  return {
    root: {
      autoHighlight: "always" as const,
      query,
      onQueryChange: (
        ...[next, details]: Parameters<
          NonNullable<ComboboxPopupOptions["onQueryChange"]>
        >
      ) => {
        onQueryChange?.(next, details)
        if (!details.canceled) setQuery(next)
      },
      onOpenChange: (
        ...[open, details]: Parameters<
          NonNullable<ComboboxPopupOptions["onOpenChange"]>
        >
      ) => {
        onOpenChange?.(open, details)
        if (open && !details.canceled) setQuery("")
      },
      onOpenChangeComplete: (open: boolean) => {
        onOpenChangeComplete?.(open)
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

// The input and the count follow the chips, so nothing after a chip jumps.
const moveComboboxChips = layoutMotion("combobox-chip", {
  moving:
    ":scope > [data-slot=combobox-chip], :scope > [data-slot=combobox-input], :scope > [data-slot=combobox-chips-overflow]",
})

/**
 * Runs as a chip is attached, before it is painted. Only a chip added while
 * focus is in the box grows in, so the chips a page loads with stay still.
 */
function enterChip(element: HTMLElement | null) {
  const box = element?.closest("[data-slot=combobox-chips]")
  if (element && box?.contains(element.ownerDocument.activeElement)) {
    element.setAttribute("data-enter", "")
  }
}

/**
 * The box for a multiple combobox: its chips and a `ComboboxChipsInput`. It
 * grows with its chips, up to a height that then scrolls.
 */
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
        // On one line, a chip leaves room for the input's min width, the
        // count and the gaps on either side of it. Where that would leave a
        // sliver of chip, the count includes it instead. A new chip sits above
        // the input, which slides out from under it.
        "isolate h-auto max-h-40 min-h-9 flex-wrap gap-1 overflow-y-auto overscroll-contain px-1.25 py-1 has-data-[slot=combobox-chips-overflow]:flex-nowrap has-data-[slot=combobox-chips-overflow]:overflow-hidden has-data-[slot=combobox-chips-overflow]:*:data-[slot=combobox-chip]:max-w-[max(--spacing(16),calc(100%-(--spacing(36))))] has-data-[slot=combobox-chips-overflow]:*:data-[slot=combobox-chip]:shrink-0 pointer-coarse:gap-2",
        className
      )}
      {...mergeProps({ ref: moveComboboxChips }, props)}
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
      autoCorrect="off"
      className={cn(
        "h-6.5 min-w-20 flex-1 bg-transparent px-1.75 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed pointer-coarse:h-9 pointer-fine:text-sm",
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
        "flex h-6.5 max-w-full min-w-0 items-center gap-0.5 rounded-sm bg-secondary ps-2 text-xs text-secondary-foreground outline-none select-none not-has-data-[slot=combobox-chip-remove]:pe-2 focus-visible:ring-3 focus-visible:ring-ring/50 data-enter:z-1 data-enter:animate-in data-enter:ease-(--easing-enter) data-enter:animation-duration-(--duration-popup) data-enter:fade-in motion-safe:data-enter:zoom-in-90 pointer-coarse:h-9",
        className
      )}
      {...(mergeProps({ ref: enterChip }, props) as typeof props)}
    >
      <span
        className="truncate [unicode-bidi:plaintext]"
        title={typeof children === "string" ? children : undefined}
      >
        {children}
      </span>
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
        "relative inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:active:text-foreground pointer-coarse:size-9 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1 pointer-coarse:after:-start-2 pointer-coarse:after:end-0 data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ComboboxChipRemovePrimitive>
  )
}

/**
 * Keeps the chips on one line, and counts the ones that don't fit. A chip too
 * long for the line truncates, leaving room for the count and the input.
 */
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
        "shrink-0 px-1 text-xs text-muted-foreground tabular-nums",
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
        // A list opened by typing, or closed from the keyboard, skips the
        // animation.
        "flex max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[min(--spacing(40),var(--available-width))] origin-(--transform-origin) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) outline-none data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-(--duration-popup) data-[presentation=popover]:ease-(--easing-enter) data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-ending-style:duration-(--duration-popup-exit) data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=popover]:data-[modality=keyboard]:transition-none data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)] motion-safe:data-[presentation=popover]:data-ending-style:scale-97 motion-safe:data-[presentation=popover]:data-starting-style:scale-95",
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
        "max-h-80 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain wrap-anywhere outline-none not-empty:p-1",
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

// Bare text in an item reads in the direction of its own text.
const itemClassName =
  "relative flex w-full cursor-default items-center gap-2 rounded-lg py-1.5 ps-2 pe-8 text-sm outline-none select-none in-data-[modality=keyboard]:data-[highlighted]:inset-ring-2 in-data-[modality=keyboard]:data-[highlighted]:inset-ring-ring/50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground not-data-[highlighted]:active:bg-accent not-data-[highlighted]:active:text-accent-foreground pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [unicode-bidi:plaintext] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground"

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
      <ComboboxItemIndicator className="absolute end-2 flex size-4 items-center justify-center">
        <CheckIcon aria-hidden="true" className="size-4" />
      </ComboboxItemIndicator>
    </ComboboxItemPrimitive>
  )
}

/**
 * The item's label, with what the text matched marked. A long label wraps, so
 * options that differ at the end stay apart; a virtualized list with a fixed
 * row height can pass `truncate`. It reads in the direction of its own text.
 */
function ComboboxItemText({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxItemTextPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ComboboxItemTextPrimitive
      className={cn(
        "min-w-0 [unicode-bidi:plaintext] [&_mark]:bg-transparent [&_mark]:text-inherit [&_mark]:underline [&_mark]:underline-offset-2 forced-colors:[&_mark]:forced-color-adjust-none",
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
      className={cn(itemClassName, className)}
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
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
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
