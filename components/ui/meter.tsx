import * as React from "react"
import {
  Meter as MeterPrimitive,
  MeterIndicator as MeterIndicatorPrimitive,
  MeterLabel as MeterLabelPrimitive,
  MeterTrack as MeterTrackPrimitive,
  MeterValue as MeterValuePrimitive,
} from "@ui-sdk/react/meter"
import { cn } from "cn"

/**
 * `track` is the bar. Left out, Meter adds a `MeterTrack` after its children
 * unless one of its direct children already is one. Pass an element to style
 * the bar, or `null` to render none (a track placed deeper, inside a wrapper
 * or a fragment, needs `track={null}`).
 */
function Meter({
  className,
  children,
  track,
  ...props
}: Omit<
  React.ComponentProps<typeof MeterPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  track?: React.ReactElement | null
}) {
  const placed = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === MeterTrack
  )
  const bar = track === undefined && !placed ? <MeterTrack /> : track

  return (
    <MeterPrimitive
      className={cn("relative flex w-full flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      {bar}
    </MeterPrimitive>
  )
}

function MeterTrack({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MeterTrackPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MeterTrackPrimitive
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-foreground/10 forced-colors:outline forced-colors:outline-1 forced-colors:-outline-offset-1",
        className
      )}
      {...props}
    >
      {children ?? <MeterIndicator />}
    </MeterTrackPrimitive>
  )
}

/**
 * A full-width fill slid back by the rest of the value, so a change moves it
 * rather than resizing it.
 */
function MeterIndicator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MeterIndicatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MeterIndicatorPrimitive
      className={cn(
        "absolute inset-y-0 w-full! translate-x-[calc(var(--meter-value)_-_100%)] rounded-full bg-primary duration-(--duration-layout) ease-(--easing-move) motion-safe:transition-[translate] rtl:translate-x-[calc(100%_-_var(--meter-value))] forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

function MeterLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MeterLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MeterLabelPrimitive
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function MeterValue({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MeterValuePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MeterValuePrimitive
      className={cn(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Meter, MeterTrack, MeterIndicator, MeterLabel, MeterValue }
