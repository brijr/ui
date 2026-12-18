"use client"

import * as React from "react"
import {
  DatePicker as DatePickerPrimitive,
  DatePickerClear as DatePickerClearPrimitive,
  DatePickerContent as DatePickerContentPrimitive,
  DatePickerHint as DatePickerHintPrimitive,
  DatePickerInput as DatePickerInputPrimitive,
  DatePickerPreset as DatePickerPresetPrimitive,
  DatePickerTrigger as DatePickerTriggerPrimitive,
  createDatePickerController,
  type DatePickerMode,
  type DatePickerOptions,
} from "@ui-sdk/react/date-picker"
import { useFieldControl } from "@ui-sdk/react/field"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { type VariantProps } from "class-variance-authority"
import { CalendarIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"
import { CalendarMonths, type CalendarValueOf } from "@/components/ui/calendar"
import {
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
} from "@/components/ui/input"

// The popup lines up with the whole box, not the bare input inside it.
const DatePickerContext = React.createContext<{
  mode: DatePickerMode
  months: number | undefined
  box: HTMLElement | null
  setBox: (box: HTMLElement | null) => void
} | null>(null)

function useDatePicker() {
  const context = React.useContext(DatePickerContext)
  if (!context) {
    throw new Error("DatePicker parts must be used inside <DatePicker>.")
  }
  return context
}

type DatePickerProps<Mode extends DatePickerMode> = Omit<
  React.ComponentProps<typeof DatePickerPrimitive>,
  "className" | "children" | "mode" | "value" | "defaultValue" | "onValueChange"
> & {
  className?: string
  children?: React.ReactNode
  mode?: Mode
  value?: CalendarValueOf<Mode>
  defaultValue?: CalendarValueOf<Mode>
  onValueChange?: (
    value: CalendarValueOf<Mode>,
    details: Parameters<NonNullable<DatePickerOptions["onValueChange"]>>[1]
  ) => void
}

/** Empty, it renders the field and its calendar, which a `Field` names. */
function DatePicker<Mode extends DatePickerMode = "single">({
  className,
  children,
  mode,
  fixedWeeks = true,
  onValueChange,
  ...props
}: DatePickerProps<Mode>) {
  const [box, setBox] = React.useState<HTMLElement | null>(null)
  const context = React.useMemo(
    () => ({
      mode: (mode ?? "single") as DatePickerMode,
      months: props.months,
      box,
      setBox,
    }),
    [mode, props.months, box]
  )

  return (
    <DatePickerContext.Provider value={context}>
      <DatePickerPrimitive
        mode={mode}
        // Six weeks in every month, so paging never moves the popup's edge or, in a sheet, its buttons.
        fixedWeeks={fixedWeeks}
        className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}
        // The value's shape follows the mode, which the library can't express.
        onValueChange={onValueChange as DatePickerOptions["onValueChange"]}
        {...props}
      >
        {children ?? (
          <>
            <DatePickerGroup />
            <DatePickerContent />
          </>
        )}
      </DatePickerPrimitive>
    </DatePickerContext.Provider>
  )
}

/**
 * The box around the input and its buttons. Empty, it renders one input, or
 * two in range mode, and the trigger. A range's inputs need names of their
 * own, so `startLabel` and `endLabel` set them.
 */
function DatePickerGroup({
  className,
  children,
  render,
  startLabel = "Start date",
  endLabel = "End date",
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
  startLabel?: string
  endLabel?: string
}) {
  const { mode, setBox } = useDatePicker()
  // A range's inputs keep their own names, so a Field names, describes and
  // marks the box around them, as it does a range slider's thumbs.
  const field = useFieldControl()
  const wired: Record<string, string | undefined> | undefined =
    mode === "range"
      ? field?.props({ "aria-label": props["aria-label"] })
      : undefined

  return renderElement(
    "div",
    mergeProps(
      { ref: setBox },
      {
        "data-slot": "date-picker-group",
        ...(mode === "range" && {
          role: "group",
          "aria-labelledby": wired?.["aria-labelledby"],
          "aria-describedby": wired?.["aria-describedby"],
          "aria-invalid": wired?.["aria-invalid"],
        }),
        className: cn(
          inputGroupClassName,
          "pe-0.75 has-[input[data-disabled]]:cursor-not-allowed has-[input[data-disabled]]:bg-input/50 has-[input[data-disabled]]:opacity-50 has-[input[readonly]]:bg-muted/50",
          // The box dims alone.
          "has-[input[data-disabled]]:**:data-disabled:opacity-100",
          className
        ),
        ...props,
        children: children ?? (
          <>
            {mode === "range" ? (
              <>
                <DatePickerInput aria-label={startLabel} />
                <span aria-hidden="true" className="text-muted-foreground">
                  –
                </span>
                <DatePickerInput end aria-label={endLabel} />
              </>
            ) : (
              <DatePickerInput />
            )}
            <DatePickerTrigger />
          </>
        ),
      }
    ),
    render
  )
}

function DatePickerInput({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DatePickerInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DatePickerInputPrimitive
      className={cn(inputGroupControlClassName, "tabular-nums", className)}
      {...props}
    />
  )
}

function DatePickerTrigger({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof DatePickerTriggerPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <DatePickerTriggerPrimitive
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ?? <CalendarIcon aria-hidden="true" />}
    </DatePickerTriggerPrimitive>
  )
}

/** Hides while there is no date to clear. */
function DatePickerClear({
  className,
  children,
  "aria-label": label = "Clear date",
  ...props
}: Omit<React.ComponentProps<typeof DatePickerClearPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DatePickerClearPrimitive
      aria-label={label}
      className={cn(
        inputGroupButtonClassName,
        "data-empty:invisible",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </DatePickerClearPrimitive>
  )
}

/** The format to type, like MM/DD/YYYY. It describes the input. */
function DatePickerHint({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DatePickerHintPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DatePickerHintPrimitive
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Empty, it renders the calendar. Every Calendar part works inside it. */
function DatePickerContent({
  className,
  children,
  align = "start",
  sideOffset = 4,
  anchor,
  ...props
}: Omit<
  React.ComponentProps<typeof DatePickerContentPrimitive>,
  "className"
> & {
  className?: string
}) {
  const { box, months } = useDatePicker()

  return (
    <DatePickerContentPrimitive
      align={align}
      sideOffset={sideOffset}
      anchor={anchor ?? box ?? undefined}
      className={cn(
        "flex max-h-(--available-height) w-fit max-w-(--available-width) origin-(--transform-origin) flex-col gap-2 overflow-y-auto overscroll-contain rounded-xl bg-popover p-3 text-sm text-popover-foreground shadow-(--elevation-popup) outline-none data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-(--duration-popup) data-[presentation=popover]:ease-(--easing-enter) data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-ending-style:duration-(--duration-popup-exit) data-[presentation=popover]:data-starting-style:opacity-0 data-[presentation=sheet]:mx-auto data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-lg data-[presentation=sheet]:items-center data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[calc(0.75rem+env(safe-area-inset-bottom))] data-[presentation=sheet]:*:data-[slot=calendar-header]:w-full motion-safe:data-[presentation=popover]:data-ending-style:scale-97 motion-safe:data-[presentation=popover]:data-starting-style:scale-95",
        className
      )}
      {...props}
    >
      {children ?? <CalendarMonths count={months} />}
    </DatePickerContentPrimitive>
  )
}

/** Chooses its `value`, like the last 7 days. Takes a Button's `variant` and `size`. */
function DatePickerPreset({
  className,
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof DatePickerPresetPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string }) {
  return (
    <DatePickerPresetPrimitive
      className={cn(
        buttonVariants({ variant, size }),
        "data-[selected]:bg-foreground/10 dark:data-[selected]:bg-foreground/15",
        className
      )}
      {...props}
    />
  )
}

export {
  DatePicker,
  DatePickerGroup,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerClear,
  DatePickerHint,
  DatePickerContent,
  DatePickerPreset,
  createDatePickerController,
}
