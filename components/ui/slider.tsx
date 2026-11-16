import * as React from "react"
import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue as SliderValuePrimitive,
} from "@ui-sdk/react/slider"
import { cn } from "cn"

function Slider({
  className,
  value,
  defaultValue,
  thumbLabels,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: Omit<
  React.ComponentProps<typeof SliderPrimitive>,
  "className" | "children"
> & {
  className?: string
  /** Rendered above the track, like a Label or a SliderValue. */
  children?: React.ReactNode
  /** Accessible names for the thumbs, by index, like ["Minimum", "Maximum"]. */
  thumbLabels?: string[]
}) {
  const initial = value ?? defaultValue
  const thumbCount = Array.isArray(initial) ? initial.length : 1
  // A single thumb is the control, so it takes the slider's own name.
  const single = thumbCount === 1

  return (
    <SliderPrimitive
      value={value}
      defaultValue={defaultValue}
      aria-label={single ? undefined : ariaLabel}
      aria-labelledby={single ? undefined : ariaLabelledBy}
      className={cn(
        "relative flex w-full touch-none flex-col gap-2 select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:items-center",
        className
      )}
      {...props}
    >
      {children}
      <SliderControl className="flex w-full items-center py-2 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col data-vertical:px-2 data-vertical:py-0">
        <SliderTrack className="h-1.5 w-full grow rounded-full bg-muted data-vertical:h-full data-vertical:w-1.5">
          <SliderIndicator className="rounded-full bg-primary" />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              key={index}
              index={index}
              aria-label={
                thumbLabels?.[index] ?? (single ? ariaLabel : undefined)
              }
              aria-labelledby={single ? ariaLabelledBy : undefined}
              className="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm transition-[color,box-shadow] outline-none hover:ring-4 hover:ring-ring/50 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/50 data-disabled:pointer-events-none"
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  )
}

function SliderValue({
  className,
  ...props
}: Omit<React.ComponentProps<typeof SliderValuePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SliderValuePrimitive
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Slider, SliderValue }
