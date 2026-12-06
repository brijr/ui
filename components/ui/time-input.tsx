"use client"

import * as React from "react"
import {
  TimeInput as TimeInputPrimitive,
  TimeInputSegment as TimeInputSegmentPrimitive,
  createTimeInputController,
  type TimeInputState,
} from "@ui-sdk/react/time-input"
import { cn } from "cn"
import {
  renderSegmentedGroup,
  segmentClassName,
  segmentedInputClassName,
} from "@/components/ui/date-input"

type TimeInputProps = Omit<
  React.ComponentProps<typeof TimeInputPrimitive>,
  "className"
> & {
  className?: string
}

/**
 * Empty, it renders the hour, the minute and, on a 12-hour clock, AM or PM.
 * A `Field` names it; without one, pass `aria-label`.
 */
function TimeInput({
  className,
  children,
  render = renderSegmentedGroup,
  ...props
}: TimeInputProps) {
  return (
    <TimeInputPrimitive
      className={cn(segmentedInputClassName, className)}
      render={render}
      {...props}
    >
      {children ??
        ((state: TimeInputState) =>
          state.segments.map((segment) => (
            <TimeInputSegment key={segment.key} segment={segment} />
          )))}
    </TimeInputPrimitive>
  )
}

/** Render one for each of `state.segments` to lay the time out yourself. */
function TimeInputSegment({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TimeInputSegmentPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TimeInputSegmentPrimitive
      className={cn(segmentClassName, className)}
      {...props}
    />
  )
}

export { TimeInput, TimeInputSegment, createTimeInputController }
