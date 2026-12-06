"use client"

import * as React from "react"
import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue as SliderValuePrimitive,
  createSliderController,
} from "@ui-sdk/react/slider"
import { cn } from "cn"

const thumbSelector = '[data-slot="slider-thumb"]'

/**
 * A press on the track jumps the nearest thumb there. With this on the control
 * it glides instead, until the pointer moves 3px and the drag follows it 1:1.
 * Drags and arrow keys never glide.
 */
function glideOnTrackPress(event: React.PointerEvent<HTMLDivElement>) {
  const control = event.currentTarget
  if (event.button !== 0 || (event.target as Element).closest(thumbSelector)) {
    return
  }
  const { clientX, clientY } = event
  const doc = control.ownerDocument
  control.setAttribute("data-gliding", "")
  const stop = () => {
    control.removeAttribute("data-gliding")
    doc.removeEventListener("pointermove", onMove)
    doc.removeEventListener("pointerup", onUp)
    doc.removeEventListener("pointercancel", stop)
    control.removeEventListener("keydown", stop)
  }
  const onMove = (move: PointerEvent) => {
    if (Math.hypot(move.clientX - clientX, move.clientY - clientY) > 3) stop()
  }
  // Let the glide finish after a quick click, then stop gliding.
  const onUp = () => {
    doc.removeEventListener("pointermove", onMove)
    Promise.allSettled(
      control.getAnimations({ subtree: true }).map((glide) => glide.finished)
    ).then(stop)
  }
  doc.addEventListener("pointermove", onMove)
  doc.addEventListener("pointerup", onUp)
  doc.addEventListener("pointercancel", stop)
  control.addEventListener("keydown", stop)
}

function Slider<Value extends number | number[] = number | number[]>({
  className,
  value,
  defaultValue,
  thumbLabels,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: Omit<
  React.ComponentProps<typeof SliderPrimitive<Value>>,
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
  // A single thumb is the control, so it takes the slider's own name and
  // description. The library moves both onto the thumb's range input.
  const single = thumbCount === 1

  return (
    <SliderPrimitive<Value>
      value={value}
      defaultValue={defaultValue}
      aria-label={single ? undefined : ariaLabel}
      aria-labelledby={single ? undefined : ariaLabelledBy}
      aria-describedby={single ? undefined : ariaDescribedBy}
      className={cn(
        // The root dims everything inside it, so a FieldLabel in here must not dim itself again.
        "group/slider relative flex w-full flex-col gap-2 select-none data-readonly:[--primary:var(--muted-foreground)] **:data-[slot=field-label]:opacity-100! data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:items-center",
        className
      )}
      {...props}
    >
      {children}
      <SliderControl
        onPointerDown={glideOnTrackPress}
        className="flex w-full items-center px-2 py-2 pointer-coarse:py-3.5 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col pointer-coarse:data-vertical:px-3.5 pointer-coarse:data-vertical:py-2"
      >
        <SliderTrack className="h-1.5 w-full grow rounded-full bg-foreground/10 group-has-aria-invalid/slider:bg-destructive/20 group-aria-invalid/slider:bg-destructive/20 data-vertical:h-full data-vertical:w-1.5">
          <SliderIndicator className="rounded-full bg-primary group-has-aria-invalid/slider:bg-destructive group-aria-invalid/slider:bg-destructive in-data-gliding:transition-[left,right,bottom,width,height] in-data-gliding:duration-(--duration-layout) in-data-gliding:ease-(--easing-move)" />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              key={index}
              index={index}
              aria-label={
                thumbLabels?.[index] ?? (single ? ariaLabel : undefined)
              }
              aria-labelledby={single ? ariaLabelledBy : undefined}
              aria-describedby={single ? ariaDescribedBy : undefined}
              className="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-(--elevation-control) transition-[color,box-shadow] outline-none group-has-aria-invalid/slider:border-destructive group-aria-invalid/slider:border-destructive hover:ring-4 hover:ring-ring/20 in-data-gliding:transition-[left,right,bottom,translate,color,box-shadow] in-data-gliding:duration-(--duration-layout) in-data-gliding:ease-(--easing-move) has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:transition-none group-has-aria-invalid/slider:has-[:focus-visible]:ring-destructive/60 group-aria-invalid/slider:has-[:focus-visible]:ring-destructive/60 dark:group-has-aria-invalid/slider:has-[:focus-visible]:ring-destructive/70 dark:group-aria-invalid/slider:has-[:focus-visible]:ring-destructive/70 data-disabled:pointer-events-none"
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

export { Slider, SliderValue, createSliderController }
