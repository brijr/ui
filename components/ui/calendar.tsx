"use client"

import * as React from "react"
import {
  Calendar as CalendarPrimitive,
  CalendarDay as CalendarDayPrimitive,
  CalendarGrid as CalendarGridPrimitive,
  CalendarHeading as CalendarHeadingPrimitive,
  CalendarMonthSelect as CalendarMonthSelectPrimitive,
  CalendarNext as CalendarNextPrimitive,
  CalendarPrevious as CalendarPreviousPrimitive,
  CalendarWeekday as CalendarWeekdayPrimitive,
  CalendarWeekdays as CalendarWeekdaysPrimitive,
  CalendarWeeks as CalendarWeeksPrimitive,
  CalendarYearSelect as CalendarYearSelectPrimitive,
  createCalendarController,
  type CalendarMode,
  type CalendarOptions,
} from "@ui-sdk/react/calendar"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"

/** What a mode selects. Dates are ISO strings, like `"2026-10-16"`. */
type CalendarValueOf<Mode extends CalendarMode> = {
  single: string | null
  multiple: string[]
  range: [string, string] | null
}[Mode]

type CalendarProps<Mode extends CalendarMode> = Omit<
  React.ComponentProps<typeof CalendarPrimitive>,
  "className" | "children" | "mode" | "value" | "defaultValue" | "onValueChange"
> & {
  className?: string
  children?: React.ReactNode
  mode?: Mode
  value?: CalendarValueOf<Mode>
  defaultValue?: CalendarValueOf<Mode>
  onValueChange?: (
    value: CalendarValueOf<Mode>,
    details: Parameters<NonNullable<CalendarOptions["onValueChange"]>>[1]
  ) => void
}

/** Empty, it renders the header and a grid for each of `months`. */
function Calendar<Mode extends CalendarMode = "single">({
  className,
  children,
  fixedWeeks = true,
  onValueChange,
  ...props
}: CalendarProps<Mode>) {
  return (
    <CalendarPrimitive
      className={cn(
        // Disabled, it dims once as a whole, and its days and buttons don't dim again.
        "isolate flex w-fit max-w-full flex-col gap-2 text-sm data-disabled:opacity-50 data-disabled:**:data-disabled:opacity-100!",
        className
      )}
      // Six weeks in every month, so paging never moves what sits below the grid.
      fixedWeeks={fixedWeeks}
      // The value's shape follows the mode, which the library can't express.
      onValueChange={onValueChange as CalendarOptions["onValueChange"]}
      {...props}
    >
      {children ?? <CalendarMonths count={props.months} />}
    </CalendarPrimitive>
  )
}

/** The header and `count` grids side by side: what an empty Calendar renders. */
function CalendarMonths({
  className,
  count = 1,
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  count?: number
}) {
  return (
    <>
      <CalendarHeader />
      {renderElement(
        "div",
        {
          "data-slot": "calendar-months",
          className: cn("flex max-w-full flex-wrap gap-4", className),
          ...props,
          children: Array.from({ length: count }, (_, offset) => (
            <CalendarGrid key={offset} offset={offset} />
          )),
        },
        render
      )}
    </>
  )
}

/** Empty, it renders Previous, the heading and Next. */
function CalendarHeader({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
}) {
  return renderElement(
    "div",
    {
      "data-slot": "calendar-header",
      className: cn("flex items-center justify-between gap-1", className),
      ...props,
      children: children ?? (
        <>
          <CalendarPrevious />
          <CalendarHeading />
          <CalendarNext />
        </>
      ),
    },
    render
  )
}

/** Not a heading by default, whose level depends on the page: pass `render={<h3 />}`. */
function CalendarHeading({
  className,
  render = <div />,
  ...props
}: Omit<React.ComponentProps<typeof CalendarHeadingPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarHeadingPrimitive
      render={render}
      className={cn("flex-1 text-center text-sm tabular-nums", className)}
      {...props}
    />
  )
}

const stepClassName = cn(
  buttonVariants({ variant: "ghost", size: "icon-sm" }),
  "text-muted-foreground data-disabled:pointer-events-none"
)

function CalendarPrevious({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof CalendarPreviousPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarPreviousPrimitive
      className={cn(stepClassName, className)}
      {...props}
    >
      {children ?? (
        <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      )}
    </CalendarPreviousPrimitive>
  )
}

function CalendarNext({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof CalendarNextPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarNextPrimitive className={cn(stepClassName, className)} {...props}>
      {children ?? (
        <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
      )}
    </CalendarNextPrimitive>
  )
}

function SelectBox({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <span className={cn("relative inline-flex min-w-0", className)}>
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
      />
    </span>
  )
}

const selectClassName =
  "h-8 w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent ps-2 pe-7 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 pointer-coarse:h-11 pointer-fine:text-sm [&>option]:bg-popover [&>option]:text-popover-foreground"

function CalendarMonthSelect({
  className,
  "aria-label": label = "Month",
  ...props
}: Omit<
  React.ComponentProps<typeof CalendarMonthSelectPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SelectBox className={className}>
      <CalendarMonthSelectPrimitive
        aria-label={label}
        className={selectClassName}
        {...props}
      />
    </SelectBox>
  )
}

function CalendarYearSelect({
  className,
  "aria-label": label = "Year",
  ...props
}: Omit<
  React.ComponentProps<typeof CalendarYearSelectPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SelectBox className={className}>
      <CalendarYearSelectPrimitive
        aria-label={label}
        className={cn(selectClassName, "tabular-nums")}
        {...props}
      />
    </SelectBox>
  )
}

/** One month. Empty, it renders the weekday row and the weeks. */
function CalendarGrid({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof CalendarGridPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarGridPrimitive
      className={cn(
        // Blank cells keep their size, so `fixedWeeks` holds its height.
        // On touch it is 44px a day, less in a box too narrow for that.
        "h-fit border-separate border-spacing-x-0 border-spacing-y-0.5 tabular-nums pointer-coarse:w-full pointer-coarse:max-w-77 pointer-coarse:table-fixed [&_td:empty]:size-9 [&_td:empty]:p-0 pointer-coarse:[&_td:empty]:h-11 pointer-coarse:[&_td:empty]:w-auto",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <CalendarWeekdays />
          <CalendarWeeks />
        </>
      )}
    </CalendarGridPrimitive>
  )
}

function CalendarWeekdays({
  children,
  ...props
}: Omit<React.ComponentProps<typeof CalendarWeekdaysPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarWeekdaysPrimitive {...props}>
      {children ?? ((index) => <CalendarWeekday index={index} />)}
    </CalendarWeekdaysPrimitive>
  )
}

function CalendarWeekday({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CalendarWeekdayPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarWeekdayPrimitive
      className={cn(
        "h-8 w-9 p-0 text-center text-xs font-normal text-muted-foreground pointer-coarse:w-auto [&_abbr]:no-underline",
        className
      )}
      {...props}
    />
  )
}

function CalendarWeeks({
  children,
  ...props
}: Omit<React.ComponentProps<typeof CalendarWeeksPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarWeeksPrimitive {...props}>
      {children ?? ((cell) => <CalendarDay value={cell.date} />)}
    </CalendarWeeksPrimitive>
  )
}

function CalendarDay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CalendarDayPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CalendarDayPrimitive
      className={cn(
        // Days share edges, so on touch the cell itself grows to 44px.
        "relative size-9 cursor-default rounded-lg p-0 text-center text-sm outline-none select-none not-data-disabled:not-data-[selected]:hover:bg-accent not-data-disabled:not-data-[selected]:hover:text-accent-foreground focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:not-data-[selected]:active:bg-accent not-data-disabled:not-data-[selected]:active:text-accent-foreground data-outside:text-muted-foreground data-preview:bg-accent data-range-end:bg-primary data-range-end:text-primary-foreground data-range-end:not-data-range-start:not-first:rounded-s-none data-range-middle:rounded-none data-range-middle:bg-accent data-range-middle:text-accent-foreground data-range-middle:first:rounded-s-lg data-range-middle:last:rounded-e-lg data-range-start:bg-primary data-range-start:text-primary-foreground data-range-start:not-data-range-end:not-last:rounded-e-none data-today:font-semibold data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-current data-unavailable:text-muted-foreground data-unavailable:line-through data-[selected]:not-data-range-middle:bg-primary data-[selected]:not-data-range-middle:text-primary-foreground forced-colors:data-today:after:forced-color-adjust-none pointer-coarse:h-11 pointer-coarse:w-auto data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export {
  Calendar,
  CalendarMonths,
  CalendarHeader,
  CalendarHeading,
  CalendarPrevious,
  CalendarNext,
  CalendarMonthSelect,
  CalendarYearSelect,
  CalendarGrid,
  CalendarWeekdays,
  CalendarWeekday,
  CalendarWeeks,
  CalendarDay,
  createCalendarController,
  type CalendarMode,
  type CalendarValueOf,
}
