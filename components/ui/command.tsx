"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  Command as CommandPrimitive,
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroup,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemIcon,
  CommandItemText as CommandItemTextPrimitive,
  CommandList as CommandListPrimitive,
  CommandPage,
  CommandSeparator as CommandSeparatorPrimitive,
  CommandShortcut as CommandShortcutPrimitive,
  CommandStatus as CommandStatusPrimitive,
  createCommandController,
} from "@ui-sdk/react/command"
import { SearchIcon } from "lucide-react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogTitle,
} from "@/components/ui/dialog"

const moveCommand = layoutMotion("command-item")

function Command({
  className,
  variant = "default",
  ...props
}: Omit<React.ComponentProps<typeof CommandPrimitive>, "className"> & {
  className?: string
  /** `outline` draws an edge, for a Command on the page instead of in a dialog. */
  variant?: "default" | "outline"
}) {
  return (
    <CommandPrimitive
      data-variant={variant}
      className={cn(
        "flex min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground data-[variant=outline]:border data-[variant=outline]:has-[input:focus-visible]:border-ring data-[variant=outline]:has-[input:focus-visible]:ring-3 data-[variant=outline]:has-[input:focus-visible]:ring-ring/50",
        className
      )}
      {...mergeProps({ ref: moveCommand }, props)}
    />
  )
}

/**
 * A `DialogContent` sized for a Command, inside a `Dialog`. Its top edge stays
 * where it is as the list filters. The title names it and is not shown. A
 * shortcut opens it, so it takes popup timing, quicker than a dialog, and grows
 * from its top edge.
 */
function CommandDialogContent({
  className,
  children,
  title = "Command palette",
  description,
  showCloseButton = false,
  closeLabel = "Close",
  overlay = (
    <DialogOverlay className="duration-(--duration-popup) data-ending-style:duration-(--duration-popup-exit)" />
  ),
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, "children" | "title"> & {
  children?: React.ReactNode
  /** Pass `null` to place your own `DialogTitle`. */
  title?: React.ReactNode
  description?: string
}) {
  return (
    <DialogContent
      showCloseButton={showCloseButton}
      closeLabel={closeLabel}
      overlay={overlay}
      className={cn(
        "top-[12dvh] flex max-h-[min(76dvh,86dvh-var(--keyboard-inset,0px))] origin-top translate-y-0 flex-col gap-0 overflow-hidden p-0 duration-(--duration-popup) data-ending-style:duration-(--duration-popup-exit) sm:max-w-xl",
        className
      )}
      {...props}
    >
      {title != null ? (
        <DialogTitle className="sr-only">{title}</DialogTitle>
      ) : null}
      {description ? (
        <DialogDescription className="sr-only">{description}</DialogDescription>
      ) : null}
      {children}
      {/* A touch screen reader's way out. The keyboard has Escape. */}
      {showCloseButton ? null : (
        <DialogClose tabIndex={-1} className="sr-only">
          {closeLabel}
        </DialogClose>
      )}
    </DialogContent>
  )
}

/** The search field and its icon. `className` styles the row they sit in. */
function CommandInput({
  className,
  icon = <SearchIcon aria-hidden="true" />,
  ...props
}: Omit<
  React.ComponentProps<typeof CommandInputPrimitive>,
  "className" | "children"
> & {
  className?: string
  /** Before the field. Pass your own, or `null` for none. */
  icon?: React.ReactElement | null
}) {
  return (
    <div
      data-slot="command-input-group"
      className={cn(
        "relative flex h-11 shrink-0 items-center border-b text-muted-foreground [&>:not(:last-child)]:absolute [&>:not(:last-child)]:start-3 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
        className
      )}
    >
      {icon}
      <CommandInputPrimitive
        // A filter, not prose, and Enter runs the highlighted command.
        autoCorrect="off"
        enterKeyHint="go"
        // It fills the row, so a press beside its text or on the icon keeps focus in it.
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-base text-foreground outline-none not-first:ps-9 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 pointer-fine:text-sm"
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandListPrimitive
      className={cn(
        "max-h-80 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-1 wrap-anywhere outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandEmptyPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandEmptyPrimitive
      className={cn(
        "text-sm text-muted-foreground not-empty:px-3 not-empty:pt-3 not-empty:pb-2",
        className
      )}
      {...props}
    />
  )
}

function CommandStatus({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandStatusPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandStatusPrimitive
      className={cn(
        "text-xs text-muted-foreground not-empty:px-3 not-empty:py-2",
        className
      )}
      {...props}
    />
  )
}

function CommandGroupLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof CommandGroupLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <CommandGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandItemPrimitive
      className={cn(
        // A label that wraps keeps its icon and shortcut beside its first line.
        "relative flex cursor-default items-start gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none not-data-[highlighted]:active:bg-accent not-data-[highlighted]:active:text-accent-foreground data-pending:cursor-progress data-pending:opacity-70 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&>svg]:mt-[calc((1lh-1rem)/2)]",
        className
      )}
      {...props}
    />
  )
}

/**
 * The item's label, with what the search matched marked. A long label wraps,
 * so the match and commands that differ at the end stay in view; a
 * virtualized list with a fixed row height can pass `truncate`.
 */
function CommandItemText({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandItemTextPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandItemTextPrimitive
      className={cn(
        "min-w-0 [&_mark]:bg-transparent [&_mark]:text-inherit [&_mark]:underline [&_mark]:underline-offset-2",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandShortcutPrimitive
      className={cn(
        // 1lh is the label's line, so a shortcut never makes its row taller.
        "ms-auto text-xs/[1lh] whitespace-nowrap text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CommandSeparatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CommandSeparatorPrimitive
      className={cn(
        "-mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialogContent,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandStatus,
  CommandPage,
  CommandGroup,
  CommandGroupLabel,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandShortcut,
  CommandSeparator,
  createCommandController,
}
