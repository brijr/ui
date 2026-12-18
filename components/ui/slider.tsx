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

// A canceled animation settles its promise after the next press has started.
// Only the current press may end the glide on this control.
const glides = new WeakMap<HTMLElement, () => void>()
const thumbSelector = '[data-slot="slider-thumb"]'

/**
 * A press on the track jumps the nearest thumb there. With this on the control
 * it glides instead, until the pointer moves 3px and the drag follows it 1:1.
 * Drags and arrow keys never glide.
 */
function glideOnTrackPress(event: React.PointerEvent<HTMLDivElement>) {
  const control = event.currentTarget
  if (
    control.hasAttribute("data-disabled") ||
    control.hasAttribute("data-readonly") ||
    event.button !== 0 ||
    !event.isPrimary
  ) {
    return
  }
  glides.get(control)?.()
  if ((event.target as Element).closest(thumbSelector)) return
  const { clientX, clientY, pointerId } = event
  const doc = control.ownerDocument
  control.setAttribute("data-gliding", "")
  const stop = () => {
    if (glides.get(control) !== stop) return
    glides.delete(control)
    control.removeAttribute("data-gliding")
    doc.removeEventListener("pointermove", onMove)
    doc.removeEventListener("pointerup", onUp)
    doc.removeEventListener("pointercancel", onCancel)
    control.removeEventListener("keydown", stop)
  }
  const onMove = (move: PointerEvent) => {
    if (move.pointerId !== pointerId) return
    if (Math.hypot(move.clientX - clientX, move.clientY - clientY) > 3) stop()
  }
  // Let the glide finish after a quick click, then stop gliding.
  const onUp = (up: PointerEvent) => {
    if (up.pointerId !== pointerId) return
    doc.removeEventListener("pointerup", onUp)
    doc.removeEventListener("pointermove", onMove)
    Promise.allSettled(
      control.getAnimations({ subtree: true }).map((glide) => glide.finished)
    ).then(stop)
  }
  const onCancel = (cancel: PointerEvent) => {
    if (cancel.pointerId === pointerId) stop()
  }
  glides.set(control, stop)
  doc.addEventListener("pointermove", onMove)
  doc.addEventListener("pointerup", onUp)
  doc.addEventListener("pointercancel", onCancel)
  control.addEventListener("keydown", stop)
}

function Slider<Value extends number | number[] = number | number[]>({
  className,
  value,
  defaultValue,
  divisions = 0,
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
  /** Draw 1–100 equal intervals, independent of step. Omit for a plain track. */
  divisions?: number
  /** Accessible names for the thumbs, by index, like ["Minimum", "Maximum"]. */
  thumbLabels?: string[]
}) {
  const intervals =
    Number.isInteger(divisions) && divisions > 0 && divisions <= 100
      ? divisions
      : 0
  const initial = value ?? defaultValue
  const thumbCount = Array.isArray(initial) ? initial.length : 1
  // A single thumb is the control, so it takes the slider's own name and
  // description. The library moves both onto the thumb's range input.
  const single = thumbCount === 1

  return (
    <SliderPrimitive<Value>
      data-divisions={intervals || undefined}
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
        className="flex w-full items-center px-2 py-2 group-data-[divisions]/slider:not-data-vertical:pb-4 pointer-coarse:not-data-vertical:min-h-11 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col group-data-[divisions]/slider:data-vertical:pe-4 pointer-coarse:data-vertical:min-w-11"
      >
        <SliderTrack className="h-1.5 w-full grow rounded-full bg-foreground/10 group-has-aria-invalid/slider:bg-destructive/20 group-aria-invalid/slider:bg-destructive/20 forced-colors:outline forced-colors:outline-1 forced-colors:-outline-offset-1 data-vertical:h-full data-vertical:w-1.5">
          {intervals > 0 && (
            <span
              aria-hidden
              data-slot="slider-ruler"
              className={cn(
                "pointer-events-none absolute inset-x-0 top-full mt-1.5 flex justify-between group-data-vertical/slider:inset-y-0 group-data-vertical/slider:start-full group-data-vertical/slider:end-auto group-data-vertical/slider:ms-1.5 group-data-vertical/slider:mt-0 group-data-vertical/slider:flex-col-reverse",
                // Edge-aligned thumbs stop half a thumb before the ends.
                props.thumbAlignment === "edge" &&
                  "inset-x-2 group-data-vertical/slider:inset-y-2"
              )}
            >
              {Array.from({ length: intervals + 1 }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "w-px bg-control group-data-vertical/slider:h-px forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
                    i === 0 || i === intervals || 2 * i === intervals
                      ? "h-2 group-data-vertical/slider:w-2"
                      : "h-1 group-data-vertical/slider:w-1"
                  )}
                />
              ))}
            </span>
          )}
          <SliderIndicator className="rounded-full bg-primary group-has-aria-invalid/slider:bg-destructive group-aria-invalid/slider:bg-destructive in-data-gliding:duration-(--duration-layout) in-data-gliding:ease-(--easing-move) motion-safe:in-data-gliding:transition-[left,right,bottom,width,height]" />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              key={index}
              index={index}
              aria-label={
                thumbLabels?.[index] ?? (single ? ariaLabel : undefined)
              }
              aria-labelledby={single ? ariaLabelledBy : undefined}
              aria-describedby={single ? ariaDescribedBy : undefined}
              className="block size-4 shrink-0 rounded-full border border-primary bg-card shadow-(--elevation-control) transition-[color,box-shadow] outline-none group-has-aria-invalid/slider:border-destructive group-aria-invalid/slider:border-destructive not-data-disabled:hover:ring-3 not-data-disabled:hover:ring-ring/20 in-data-gliding:duration-(--duration-layout) in-data-gliding:ease-(--easing-move) has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:transition-none group-has-aria-invalid/slider:has-[:focus-visible]:ring-destructive/60 group-aria-invalid/slider:has-[:focus-visible]:ring-destructive/60 data-dragging:ring-3 data-dragging:ring-ring/20 data-dragging:ring-ring/30 motion-safe:in-data-gliding:transition-[left,right,bottom,translate,color,box-shadow] dark:group-has-aria-invalid/slider:has-[:focus-visible]:ring-destructive/70 dark:group-aria-invalid/slider:has-[:focus-visible]:ring-destructive/70 data-disabled:pointer-events-none"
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
