import * as React from "react"
import {
  ColorPicker as ColorPickerPrimitive,
  ColorPickerArea as ColorPickerAreaPrimitive,
  ColorPickerAreaCanvas as ColorPickerAreaCanvasPrimitive,
  ColorPickerAreaThumb as ColorPickerAreaThumbPrimitive,
  ColorPickerChannelInput as ColorPickerChannelInputPrimitive,
  ColorPickerEyeDropper as ColorPickerEyeDropperPrimitive,
  ColorPickerInput as ColorPickerInputPrimitive,
  ColorPickerSlider as ColorPickerSliderPrimitive,
  ColorPickerSliderThumb as ColorPickerSliderThumbPrimitive,
  ColorPickerSwatch as ColorPickerSwatchPrimitive,
  ColorPickerSwatches as ColorPickerSwatchesPrimitive,
  ColorPickerSwatchItem as ColorPickerSwatchItemPrimitive,
  createColorPickerController,
  type ColorPickerController,
} from "@ui-sdk/react/color-picker"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { PipetteIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { inputClassName } from "@/components/ui/input"

// The color sits over a checkerboard, so a translucent color reads as one.
const checkered =
  "[background:linear-gradient(var(--color-picker-color),var(--color-picker-color)),repeating-conic-gradient(var(--border)_0_25%,var(--background)_0_50%)_50%/0.5rem_0.5rem]"

// A light ring inside a dark one, so the thumb stands out from any color at 3:1.
// The touch area reaches 44px from inside the border.
const thumbClassName =
  "absolute z-10 size-4 -translate-1/2 rounded-full border-2 border-card bg-(--color-picker-color) shadow-(--elevation-control) ring-1 ring-foreground/60 transition-[box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:transition-none data-disabled:pointer-events-none data-out-of-gamut:border-dashed pointer-coarse:after:absolute pointer-coarse:after:-inset-4"

function ColorPicker({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerPrimitive>,
  "className" | "children"
> & {
  className?: string
  /** The parts. Left out, an area, a hue slider and a text input. */
  children?: React.ReactNode
}) {
  return (
    <ColorPickerPrimitive
      className={cn(
        "flex w-full max-w-64 flex-col gap-3 select-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ColorPickerArea />
          <ColorPickerSlider channel="hue" />
          <ColorPickerInput aria-label="Color" />
        </>
      )}
    </ColorPickerPrimitive>
  )
}

/**
 * Left out, its children are a `ColorPickerAreaThumb`. Channels no gradient
 * draws, like OKLCH or sRGB, need a `ColorPickerAreaCanvas` before the thumb.
 */
function ColorPickerArea({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerAreaPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ColorPickerAreaPrimitive
      className={cn(
        "relative isolate h-40 w-full shrink-0 touch-none rounded-lg [background:var(--color-area-background)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-foreground/10 forced-colors:forced-color-adjust-none data-disabled:pointer-events-none",
        className
      )}
      {...props}
    >
      {children ?? <ColorPickerAreaThumb />}
    </ColorPickerAreaPrimitive>
  )
}

function ColorPickerAreaCanvas({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerAreaCanvasPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ColorPickerAreaCanvasPrimitive
      className={cn(
        "pointer-events-none absolute inset-0 size-full rounded-[inherit]",
        className
      )}
      {...props}
    />
  )
}

function ColorPickerAreaThumb({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerAreaThumbPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ColorPickerAreaThumbPrimitive
      // Placed from the inline start, which is the right edge in right-to-left,
      // so it centers by moving right there.
      className={cn(thumbClassName, "size-4.5 rtl:translate-x-1/2", className)}
      {...props}
    />
  )
}

/** Left out, its children are a `ColorPickerSliderThumb`. */
function ColorPickerSlider({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerSliderPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <ColorPickerSliderPrimitive
      className={cn(
        "relative h-3 w-full touch-none rounded-full inset-ring inset-ring-foreground/10 [background:var(--color-slider-background),repeating-conic-gradient(var(--border)_0_25%,var(--background)_0_50%)_50%/0.5rem_0.5rem] data-[orientation=vertical]:h-auto data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-3 forced-colors:forced-color-adjust-none pointer-coarse:data-[orientation=horizontal]:my-2.5 pointer-coarse:data-[orientation=vertical]:mx-2.5 data-disabled:pointer-events-none",
        className
      )}
      {...props}
    >
      {children ?? <ColorPickerSliderThumb />}
    </ColorPickerSliderPrimitive>
  )
}

function ColorPickerSliderThumb({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerSliderThumbPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ColorPickerSliderThumbPrimitive
      className={cn(
        thumbClassName,
        "data-[orientation=horizontal]:top-1/2 data-[orientation=vertical]:left-1/2 rtl:data-[orientation=horizontal]:translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

/** The color. `size="sm"` fits it beside text, like in a trigger button. */
function ColorPickerSwatch({
  className,
  size = "default",
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerSwatchPrimitive>,
  "className"
> & {
  className?: string
  size?: "default" | "sm"
}) {
  return (
    <ColorPickerSwatchPrimitive
      data-size={size}
      className={cn(
        "size-9 shrink-0 rounded-lg inset-ring inset-ring-foreground/10 data-[size=sm]:size-4 data-[size=sm]:rounded-sm forced-colors:forced-color-adjust-none",
        checkered,
        className
      )}
      {...props}
    />
  )
}

function ColorPickerInput({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ColorPickerInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ColorPickerInputPrimitive
      autoComplete="off"
      spellCheck={false}
      // A color reads left to right, so in a right-to-left form a long one
      // keeps its start, like `oklch(`, in view.
      className={cn(
        inputClassName,
        "tabular-nums [unicode-bidi:plaintext]",
        className
      )}
      {...props}
    />
  )
}

function ColorPickerChannelInput({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerChannelInputPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ColorPickerChannelInputPrimitive
      // No spin buttons: they take 15px of a narrow cell, enough to hide a
      // value like 0.148. The arrow keys still step it.
      className={cn(
        inputClassName,
        "[appearance:textfield] px-2 tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        className
      )}
      {...props}
    />
  )
}

/**
 * Picks a color from the screen. Takes a Button's `variant` and `size`, and
 * hides itself where the browser can't pick.
 */
function ColorPickerEyeDropper({
  className,
  variant = "outline",
  size = "icon",
  children,
  "aria-label": ariaLabel,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerEyeDropperPrimitive>,
  "className" | "children"
> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    children?: React.ReactNode
  }) {
  return (
    <ColorPickerEyeDropperPrimitive
      aria-label={
        ariaLabel ?? (children == null ? "Pick from screen" : undefined)
      }
      className={cn(
        buttonVariants({ variant, size }),
        "data-unsupported:hidden",
        className
      )}
      {...props}
    >
      {children ?? <PipetteIcon aria-hidden="true" />}
    </ColorPickerEyeDropperPrimitive>
  )
}

function ColorPickerSwatches({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerSwatchesPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ColorPickerSwatchesPrimitive
      className={cn(
        "flex flex-wrap gap-2 outline-none pointer-coarse:gap-5",
        className
      )}
      {...props}
    />
  )
}

function ColorPickerSwatchItem({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ColorPickerSwatchItemPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ColorPickerSwatchItemPrimitive
      className={cn(
        "relative size-6 shrink-0 rounded-md inset-ring inset-ring-control outline-offset-2 outline-foreground transition-[box-shadow] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:transition-none data-[selected]:outline-2 forced-colors:forced-color-adjust-none forced-colors:data-[selected]:outline-[CanvasText] pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 data-disabled:pointer-events-none",
        checkered,
        className
      )}
      {...props}
    />
  )
}

export {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerInput,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
  type ColorPickerController,
}
