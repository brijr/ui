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
        "relative h-2 w-full overflow-hidden rounded-full bg-foreground/10",
        className
      )}
      {...props}
    >
      {children ?? <ProgressIndicator />}
    </ProgressTrackPrimitive>
  )
}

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
        "h-full rounded-full bg-primary transition-[width] duration-(--duration-layout) ease-(--easing-move) data-indeterminate:w-full data-indeterminate:animate-pulse motion-reduce:transition-none motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:opacity-40",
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
    <ProgressLabelPrimitive
      className={cn("text-sm font-medium", className)}
      {...props}
    />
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
