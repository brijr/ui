import * as React from "react"
import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"
import { cn } from "cn"

/**
 * `track` is the bar. Left out, Progress adds a `ProgressTrack` after its
 * children unless one of its direct children already is one. Pass an element
 * to style the bar, or `null` to render none (a track placed deeper, inside
 * a wrapper or a fragment, needs `track={null}`).
 */
function Progress({
  className,
  children,
  track,
  ...props
}: Omit<
  React.ComponentProps<typeof ProgressPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  track?: React.ReactElement | null
}) {
  const placed = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === ProgressTrack
  )
  const bar = track === undefined && !placed ? <ProgressTrack /> : track

  return (
    <ProgressPrimitive
      className={cn("relative flex w-full flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      {bar}
    </ProgressPrimitive>
  )
}

function ProgressTrack({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ProgressTrackPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ProgressTrackPrimitive
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-foreground/10 forced-colors:outline forced-colors:outline-1 forced-colors:-outline-offset-1",
        className
      )}
      {...props}
    >
      {children ?? <ProgressIndicator />}
    </ProgressTrackPrimitive>
  )
}

/**
 * A full-width fill slid back from the end by the rest of the value, so a
 * change moves it rather than resizing it. With no value, a third of the
 * track sweeps across at a constant speed; under reduced motion the whole
 * track pulses instead.
 */
function ProgressIndicator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ProgressIndicatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ProgressIndicatorPrimitive
      className={cn(
        "h-full rounded-full bg-primary duration-(--duration-layout) ease-(--easing-move) not-data-indeterminate:w-full! not-data-indeterminate:translate-x-[calc(var(--progress-value)_-_100%)] motion-safe:transition-[translate] rtl:not-data-indeterminate:translate-x-[calc(100%_-_var(--progress-value))]",
        "motion-safe:data-indeterminate:w-1/3 motion-safe:data-indeterminate:-translate-x-full motion-safe:data-indeterminate:animate-out motion-safe:data-indeterminate:ease-linear motion-safe:data-indeterminate:animation-duration-(--duration-loop) motion-safe:data-indeterminate:repeat-infinite motion-safe:data-indeterminate:slide-out-to-right-[400%] rtl:motion-safe:data-indeterminate:translate-x-full rtl:motion-safe:data-indeterminate:slide-out-to-left-[400%]",
        "motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-pulse",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ProgressLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ProgressLabelPrimitive className={cn("text-sm", className)} {...props} />
  )
}

function ProgressValue({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ProgressValuePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ProgressValuePrimitive
      className={cn(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
