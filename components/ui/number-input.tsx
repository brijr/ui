import * as React from "react"
import {
  NumberInput as NumberInputPrimitive,
  NumberInputControl as NumberInputControlPrimitive,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInputScrubArea as NumberInputScrubAreaPrimitive,
  NumberInputScrubAreaCursor as NumberInputScrubAreaCursorPrimitive,
  createNumberInputController,
} from "@ui-sdk/react/number-input"
import { MinusIcon, MoveHorizontalIcon, PlusIcon } from "lucide-react"
import { cn } from "cn"
import {
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
} from "@/components/ui/input"

/**
 * Empty, it renders the group with its input and both step buttons, which a
 * `Field` names. Without a Field, write the group out and give
 * `NumberInputControl` an `aria-label`.
 */
function NumberInput({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <NumberInputPrimitive
      className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}
      {...props}
    >
      {children ?? <NumberInputGroup />}
    </NumberInputPrimitive>
  )
}

function NumberInputGroup({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputGroupPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <NumberInputGroupPrimitive
      className={cn(inputGroupClassName, "px-0.75", className)}
      {...props}
    >
      {children ?? (
        <>
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </>
      )}
    </NumberInputGroupPrimitive>
  )
}

function NumberInputControl({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputControlPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NumberInputControlPrimitive
      className={cn(
        inputGroupControlClassName,
        // Centered, it takes its own direction, so a minus sign or currency
        // stays on its side of the number in a right-to-left page. At the
        // start it keeps the page's, so the number stays at the start.
        "px-1 text-center tabular-nums not-first:[unicode-bidi:plaintext] first:ps-2.25 first:text-start last:pe-2.25",
        className
      )}
      {...props}
    />
  )
}

function NumberInputDecrement({
  className,
  children,
  "aria-label": label = "Decrease",
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputDecrementPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NumberInputDecrementPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberInputDecrementPrimitive>
  )
}

function NumberInputIncrement({
  className,
  children,
  "aria-label": label = "Increase",
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputIncrementPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NumberInputIncrementPrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberInputIncrementPrimitive>
  )
}

/** Drag it sideways to change the value. Wrap the label, or a letter in the group. */
function NumberInputScrubArea({
  className,
  children,
  cursor = <NumberInputScrubAreaCursor />,
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputScrubAreaPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  /** Stands in for the mouse while a drag locks it. Pass your own, or `null`. */
  cursor?: React.ReactElement | null
}) {
  return (
    <NumberInputScrubAreaPrimitive
      className={cn(
        "inline-flex w-fit cursor-ew-resize items-center text-sm text-muted-foreground select-none in-data-[slot=number-input-group]:ps-2.25 data-[orientation=vertical]:cursor-ns-resize *:data-[slot=field-label]:cursor-[inherit] *:data-[slot=field-label]:text-foreground data-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
      {cursor}
    </NumberInputScrubAreaPrimitive>
  )
}

function NumberInputScrubAreaCursor({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NumberInputScrubAreaCursorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NumberInputScrubAreaCursorPrimitive
      className={cn(
        "-mt-2.5 -ml-2.5 text-foreground [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      {children ?? <MoveHorizontalIcon aria-hidden="true" />}
    </NumberInputScrubAreaCursorPrimitive>
  )
}

export {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
  createNumberInputController,
}
