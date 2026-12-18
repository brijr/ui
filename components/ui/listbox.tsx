"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  Listbox as ListboxPrimitive,
  ListboxGroup,
  ListboxGroupLabel as ListboxGroupLabelPrimitive,
  ListboxItem as ListboxItemPrimitive,
  ListboxItemIcon as ListboxItemIconPrimitive,
  ListboxItemIndicator as ListboxItemIndicatorPrimitive,
  ListboxSeparator as ListboxSeparatorPrimitive,
  createListboxController,
  type ListboxProps,
  type ListData,
} from "@ui-sdk/react/listbox"
import { CheckIcon } from "lucide-react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"

const moveListbox = layoutMotion("listbox-item")

/** Put this ref on the stable region that swaps a Listbox for its empty state. */
const listboxResultsRef = layoutMotion("listbox")

function Listbox<T = string, Multiple extends boolean | undefined = false>(
  props: ListboxProps<T, Multiple> & { className?: string }
) {
  return (
    <ListboxPrimitive<T, Multiple>
      {...(mergeProps({ ref: moveListbox }, props) as typeof props)}
      className={cn(
        // Options take focus, so the box draws the ring for the one inside.
        // Empty, it keeps a field's height instead of closing to a sliver.
        "group/listbox flex min-h-9 w-full min-w-0 scroll-py-1 flex-col gap-px overflow-y-auto overscroll-contain rounded-lg border border-input bg-transparent p-1 text-base wrap-anywhere transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 aria-invalid:has-focus-visible:ring-destructive/60 data-readonly:bg-muted/50 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:aria-invalid:has-focus-visible:ring-destructive/70 dark:data-readonly:bg-muted/50 pointer-fine:text-sm data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80",
        props.className
      )}
    />
  )
}

/**
 * An option. `indicator` is the check shown while it's selected: left out,
 * the item adds a `ListboxItemIndicator` after its children unless one of
 * them already is one. Pass an element to replace it, or `null` for none.
 */
function ListboxItem<T = string>({
  className,
  children,
  indicator,
  ...props
}: Omit<
  React.ComponentProps<typeof ListboxItemPrimitive<T>>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  indicator?: React.ReactElement | null
}) {
  const placed = React.Children.toArray(children).some(
    (child) =>
      React.isValidElement(child) && child.type === ListboxItemIndicator
  )
  const check =
    indicator === undefined && !placed ? <ListboxItemIndicator /> : indicator

  return (
    <ListboxItemPrimitive<T>
      className={cn(
        // The label reads in the direction of its own text.
        "relative flex shrink-0 cursor-default items-center gap-2 rounded-md py-1.5 ps-2 pe-8 outline-none select-none [unicode-bidi:plaintext] group-data-has-icons/listbox:not-data-has-icon:ps-8 group-data-[orientation=horizontal]/listbox:max-w-full group-data-[orientation=horizontal]/listbox:justify-center group-data-[orientation=horizontal]/listbox:px-3 group-data-[orientation=horizontal]/listbox:text-center group-not-data-readonly/listbox:not-data-disabled:not-data-[selected]:not-data-highlighted:hover:bg-muted focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 group-not-data-readonly/listbox:not-data-disabled:not-data-highlighted:active:bg-accent group-not-data-readonly/listbox:not-data-disabled:not-data-highlighted:active:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground group-focus-visible/listbox:data-highlighted:inset-ring-2 group-focus-visible/listbox:data-highlighted:inset-ring-ring/50 data-[selected]:bg-brand/10 data-[selected]:data-highlighted:bg-brand/20 dark:data-[selected]:bg-brand/20 dark:data-[selected]:data-highlighted:bg-brand/30 forced-colors:data-[selected]:bg-[Highlight]! forced-colors:data-[selected]:text-[HighlightText]! forced-colors:data-[selected]:outline-[HighlightText]! forced-colors:data-[selected]:forced-color-adjust-none forced-colors:data-[selected]:**:text-[HighlightText]! pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:py-3 data-disabled:opacity-50 data-[selected]:[&_.text-muted-foreground]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      {check}
    </ListboxItemPrimitive>
  )
}

function ListboxItemIndicator({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ListboxItemIndicatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ListboxItemIndicatorPrimitive
      className={cn(
        "absolute end-2 flex size-4 items-center justify-center group-data-[orientation=horizontal]/listbox:hidden [&_svg:not([class*='text-'])]:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? <CheckIcon aria-hidden="true" />}
    </ListboxItemIndicatorPrimitive>
  )
}

function ListboxItemIcon({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ListboxItemIconPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ListboxItemIconPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center data-mirror:rtl:-scale-x-100",
        className
      )}
      {...props}
    />
  )
}

function ListboxGroupLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ListboxGroupLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ListboxGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ListboxSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ListboxSeparatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ListboxSeparatorPrimitive
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px shrink-0 bg-border group-data-[orientation=horizontal]/listbox:mx-1 group-data-[orientation=horizontal]/listbox:my-0 group-data-[orientation=horizontal]/listbox:h-auto group-data-[orientation=horizontal]/listbox:w-px forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
  listboxResultsRef,
  createListboxController,
  type ListData,
}
