import * as React from "react"
import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"
import { cn } from "cn"

function Progress({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ProgressPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ProgressPrimitive
      className={cn("relative flex w-full flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive>
  )
}

function ProgressTrack({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ProgressTrackPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ProgressTrackPrimitive
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    />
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
        "h-full bg-primary transition-all data-indeterminate:w-full data-indeterminate:animate-pulse motion-reduce:transition-none motion-reduce:data-indeterminate:animate-none",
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
        "ml-auto text-sm text-muted-foreground tabular-nums",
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
