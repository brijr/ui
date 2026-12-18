import * as React from "react"
import {
  Timeline as TimelinePrimitive,
  TimelineConnector as TimelineConnectorPrimitive,
  TimelineDescription as TimelineDescriptionPrimitive,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker as TimelineMarkerPrimitive,
  TimelineTime as TimelineTimePrimitive,
  TimelineTitle as TimelineTitlePrimitive,
  createTimelineController,
  type TimelineStatus,
} from "@ui-sdk/react/timeline"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

function Timeline({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TimelinePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TimelinePrimitive
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 text-sm data-horizontal:grid data-horizontal:auto-cols-[minmax(0,1fr)] data-horizontal:grid-flow-col data-horizontal:gap-x-4",
        className
      )}
      {...props}
    />
  )
}

function TimelineItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TimelineItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TimelineItemPrimitive
      className={cn(
        // The item bleeds past the list by its padding, so the marker lines up
        // with the text around the timeline and the focus ring has room.
        "group/timeline-item relative -mx-2 flex min-w-0 flex-col gap-0.5 rounded-lg px-2 py-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-horizontal:pt-8 data-vertical:ps-9",
        className
      )}
      {...props}
    />
  )
}

// Forced colors drops the fills that tell complete, current and upcoming
// apart, so the marker paints them in system colors instead.
const timelineMarkerVariants = cva(
  "absolute start-2 top-2 z-1 flex size-4 items-center justify-center rounded-full empty:after:size-2 empty:after:rounded-full empty:after:bg-current data-[complete]:bg-current data-[complete]:after:hidden data-[current]:border-2 data-[current]:border-current data-[current]:bg-card data-[current]:empty:after:size-1.5 data-[upcoming]:border-2 data-[upcoming]:border-control data-[upcoming]:bg-card data-[upcoming]:after:hidden forced-colors:text-[CanvasText]! forced-colors:forced-color-adjust-none forced-colors:data-[current]:bg-[Canvas] forced-colors:data-[upcoming]:border-[GrayText] forced-colors:data-[upcoming]:bg-[Canvas] [&>svg]:pointer-events-none [&>svg]:size-4 [&>svg]:shrink-0 data-[complete]:[&>svg]:size-3 data-[complete]:[&>svg]:text-background forced-colors:data-[complete]:[&>svg]:text-[Canvas]",
  {
    variants: {
      variant: {
        default:
          "text-muted-foreground data-[complete]:text-foreground data-[current]:text-foreground",
        success: "text-success",
        warning: "text-warning",
        info: "text-info",
        destructive: "text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/**
 * The dot on the line. With no children it draws a dot; pass an icon instead.
 * `variant` colors it with a status token.
 */
function TimelineMarker({
  className,
  variant = "default",
  ...props
}: Omit<React.ComponentProps<typeof TimelineMarkerPrimitive>, "className"> &
  VariantProps<typeof timelineMarkerVariants> & { className?: string }) {
  return (
    <TimelineMarkerPrimitive
      data-variant={variant}
      className={cn(timelineMarkerVariants({ variant }), className)}
      {...props}
    />
  )
}

function TimelineConnector({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TimelineConnectorPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <TimelineConnectorPrimitive
      className={cn(
        // It runs from under its marker to just short of the next one.
        "absolute bg-border group-last/timeline-item:hidden group-data-last/timeline-item:hidden data-[complete]:bg-foreground forced-colors:bg-[GrayText] forced-colors:forced-color-adjust-none forced-colors:data-[complete]:bg-[CanvasText] data-horizontal:start-7 data-horizontal:-end-1 data-horizontal:top-4 data-horizontal:h-px data-horizontal:-translate-y-1/2 data-vertical:start-4 data-vertical:top-7 data-vertical:-bottom-3 data-vertical:w-px data-vertical:-translate-x-1/2 data-vertical:rtl:translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

function TimelineTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TimelineTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TimelineTitlePrimitive
      className={cn(
        "leading-5 text-pretty wrap-break-word data-[upcoming]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function TimelineTime({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TimelineTimePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TimelineTimePrimitive
      className={cn(
        "text-xs wrap-break-word text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TimelineDescription({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TimelineDescriptionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TimelineDescriptionPrimitive
      className={cn(
        "mt-0.5 text-pretty wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineItem,
  TimelineMarker,
  TimelineConnector,
  TimelineTitle,
  TimelineTime,
  TimelineDescription,
  createTimelineController,
  timelineMarkerVariants,
  type TimelineStatus,
}
