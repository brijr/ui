"use client"

import * as React from "react"
import {
  DateInput as DateInputPrimitive,
  DateInputSegment as DateInputSegmentPrimitive,
  createDateInputController,
  type DateInputState,
} from "@ui-sdk/react/date-input"
import { cn } from "cn"
import { inputGroupClassName } from "@/components/ui/input"

/**
 * The box around the segments. Time Input shares it. The group itself carries
 * `aria-invalid` from a Field and `data-invalid` out of range, so both mark it.
 */
const segmentedInputClassName = cn(
  inputGroupClassName,
  "gap-px px-2.5 tabular-nums aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:has-[input:focus-visible]:border-destructive aria-invalid:has-[input:focus-visible]:ring-destructive/60 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20 data-invalid:has-[input:focus-visible]:border-destructive data-invalid:has-[input:focus-visible]:ring-destructive/60 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:has-[input:focus-visible]:ring-destructive/70 dark:data-invalid:ring-destructive/40 dark:data-invalid:has-[input:focus-visible]:ring-destructive/70"
)

/**
 * One segment: an input sized to its text, or the separator between two. The
 * focused segment fills, since the caret is hidden.
 */
const segmentClassName =
  "min-w-6 rounded-sm bg-transparent px-1 py-0.5 text-center text-base text-foreground caret-transparent outline-none field-sizing-content placeholder:text-muted-foreground focus:bg-accent focus:text-accent-foreground disabled:cursor-not-allowed data-empty:text-muted-foreground data-[type=literal]:min-w-0 data-[type=literal]:px-0 data-[type=literal]:text-muted-foreground pointer-fine:text-sm"

// A disabled group only gets `disabled`, which a div doesn't expose to
// assistive technology, so it says so with `aria-disabled` too.
function renderSegmentedGroup(
  props: React.ComponentProps<"div">,
  state: { disabled: boolean }
) {
  return <div {...props} aria-disabled={state.disabled || undefined} />
}

type DateInputProps = Omit<
  React.ComponentProps<typeof DateInputPrimitive>,
  "className"
> & {
  className?: string
}

/**
 * Empty, it renders a segment for each part of the date, in the locale's
 * order. A `Field` names it; without one, pass `aria-label`.
 */
function DateInput({
  className,
  children,
  render = renderSegmentedGroup,
  ...props
}: DateInputProps) {
  return (
    <DateInputPrimitive
      className={cn(segmentedInputClassName, className)}
      render={render}
      {...props}
    >
      {children ??
        ((state: DateInputState) =>
          state.segments.map((segment) => (
            <DateInputSegment key={segment.key} segment={segment} />
          )))}
    </DateInputPrimitive>
  )
}

/** Render one for each of `state.segments` to lay the date out yourself. */
function DateInputSegment({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof DateInputSegmentPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <DateInputSegmentPrimitive
      className={cn(segmentClassName, className)}
      {...props}
    />
  )
}

export {
  DateInput,
  DateInputSegment,
  createDateInputController,
  renderSegmentedGroup,
  segmentClassName,
  segmentedInputClassName,
}
