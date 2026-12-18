import * as React from "react"
import {
  ImageCropper as ImageCropperPrimitive,
  ImageCropperFlip as ImageCropperFlipPrimitive,
  ImageCropperGrid as ImageCropperGridPrimitive,
  ImageCropperHandle as ImageCropperHandlePrimitive,
  ImageCropperImage as ImageCropperImagePrimitive,
  ImageCropperRotate as ImageCropperRotatePrimitive,
  ImageCropperSelection as ImageCropperSelectionPrimitive,
  ImageCropperViewport as ImageCropperViewportPrimitive,
  ImageCropperZoom as ImageCropperZoomPrimitive,
  createImageCropperController,
  type ImageCrop,
} from "@ui-sdk/react/image-cropper"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import {
  FlipHorizontal2Icon,
  FlipVertical2Icon,
  ImageOffIcon,
  RotateCwIcon,
} from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

/**
 * Pass `imageAspectRatio` (width over height) when you know the image's shape
 * before it loads, so a box viewport is the right size from the first paint
 * instead of 4:3 until the image arrives.
 */
function ImageCropper({
  className,
  imageAspectRatio,
  ...props
}: Omit<React.ComponentProps<typeof ImageCropperPrimitive>, "className"> & {
  className?: string
  imageAspectRatio?: number
}) {
  return (
    <ImageCropperPrimitive
      // A `style` you pass replaces this variable.
      style={
        {
          "--image-cropper-initial-aspect-ratio": imageAspectRatio,
        } as React.CSSProperties
      }
      className={cn(
        "group/image-cropper flex w-full min-w-0 flex-col gap-3 data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

type ViewportProps = React.ComponentProps<typeof ImageCropperViewportPrimitive>
type ViewportState = Parameters<
  Extract<ViewportProps["children"], (state: never) => unknown>
>[0]

/**
 * Holds the image and the selection. If the image fails to load, `fallback`
 * shows in its place; pass `null` to show nothing.
 */
function ImageCropperViewport({
  className,
  fallback = (
    <>
      <ImageOffIcon aria-hidden="true" />
      The image didn’t load
    </>
  ),
  children,
  ...props
}: Omit<ViewportProps, "className"> & {
  className?: string
  fallback?: React.ReactNode
}) {
  return (
    <ImageCropperViewportPrimitive
      className={cn(
        "relative aspect-[var(--image-cropper-aspect-ratio,var(--image-cropper-initial-aspect-ratio,4/3))] max-h-[min(70svh,40rem)] min-h-32 w-full touch-none overflow-hidden rounded-lg bg-muted select-none data-[mode=box]:p-3 data-[mode=frame]:cursor-grab data-[mode=frame]:data-dragging:cursor-grabbing",
        className
      )}
      {...props}
    >
      {(state: ViewportState) => (
        <>
          {typeof children === "function" ? children(state) : children}
          {state.error && fallback != null && (
            <div
              data-slot="image-cropper-fallback"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-sm text-balance text-muted-foreground [&_svg]:size-5 [&_svg]:shrink-0"
            >
              {fallback}
            </div>
          )}
        </>
      )}
    </ImageCropperViewportPrimitive>
  )
}

function ImageCropperImage({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ImageCropperImagePrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ImageCropperImagePrimitive
      draggable={false}
      className={cn(
        "pointer-events-none max-w-none select-none data-error:invisible data-loading:opacity-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * The crop. A wide shadow dims the image outside it. Over a photo the dark
 * focus ring can vanish, so a white outline sits outside it, as on the handles.
 * A frame fills the viewport, which would clip them, so there both sit inside.
 */
function ImageCropperSelection({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ImageCropperSelectionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <ImageCropperSelectionPrimitive
      className={cn(
        "border border-white/90 shadow-[0_0_0_9999px] shadow-black/50 transition-[box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white focus-visible:transition-none focus-visible:outline-solid data-[mode=box]:cursor-move data-[mode=frame]:focus-visible:-outline-offset-6 data-[mode=frame]:focus-visible:ring-inset data-[shape=circle]:rounded-full data-disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

/** Lines in thirds across the selection, shown while it is dragged. */
function ImageCropperGrid({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ImageCropperGridPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ImageCropperGridPrimitive
      className={cn(
        "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-(--duration-state) ease-(--easing-state) before:absolute before:inset-x-0 before:inset-y-1/3 before:border-y before:border-white/50 after:absolute after:inset-x-1/3 after:inset-y-0 after:border-x after:border-white/50 data-dragging:opacity-100 data-[shape=circle]:overflow-hidden data-[shape=circle]:rounded-full",
        className
      )}
      {...props}
    />
  )
}

/**
 * Resizes the selection from its `position`. Corners are dots and edges are
 * bars, drawn inside a 24px target that grows to 44px on touch screens.
 */
function ImageCropperHandle({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ImageCropperHandlePrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <ImageCropperHandlePrimitive
      className={cn(
        "z-10 size-6 -translate-1/2 outline-none before:absolute before:top-1/2 before:left-1/2 before:size-3 before:-translate-1/2 before:rounded-full before:bg-white before:shadow-(--elevation-control) before:ring-1 before:ring-black/50 focus-visible:before:ring-3 focus-visible:before:ring-ring/50 focus-visible:before:outline-2 focus-visible:before:outline-offset-3 focus-visible:before:outline-white data-[position=e]:cursor-ew-resize data-[position=e]:before:h-5 data-[position=e]:before:w-1.5 data-[position=n]:cursor-ns-resize data-[position=n]:before:h-1.5 data-[position=n]:before:w-5 data-[position=ne]:cursor-nesw-resize data-[position=nw]:cursor-nwse-resize data-[position=s]:cursor-ns-resize data-[position=s]:before:h-1.5 data-[position=s]:before:w-5 data-[position=se]:cursor-nwse-resize data-[position=sw]:cursor-nesw-resize data-[position=w]:cursor-ew-resize data-[position=w]:before:h-5 data-[position=w]:before:w-1.5 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 data-disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

/** A range from 1 to `maxZoom`, styled like the kit's Slider. */
function ImageCropperZoom({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ImageCropperZoomPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ImageCropperZoomPrimitive
      className={cn(
        // An auto basis keeps its height when it sits in the cropper's column.
        "relative h-4 w-full min-w-0 flex-auto cursor-pointer appearance-none bg-transparent transition-opacity duration-(--duration-state) ease-(--easing-state) outline-none disabled:cursor-not-allowed data-error:opacity-50 pointer-coarse:h-11 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:shadow-(--elevation-control) focus-visible:[&::-moz-range-thumb]:ring-3 focus-visible:[&::-moz-range-thumb]:ring-ring/50 [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-foreground/10 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-foreground/10 [&::-webkit-slider-thumb]:-mt-1.25 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-(--elevation-control) focus-visible:[&::-webkit-slider-thumb]:ring-3 focus-visible:[&::-webkit-slider-thumb]:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

const controlIcons = {
  rotate: <RotateCwIcon aria-hidden="true" />,
  horizontal: <FlipHorizontal2Icon aria-hidden="true" />,
  vertical: <FlipVertical2Icon aria-hidden="true" />,
}

/**
 * Turns the image a quarter clockwise. Takes a Button's `variant` and `size`;
 * without children it is an icon named "Rotate".
 */
function ImageCropperRotate({
  className,
  variant = "outline",
  size,
  children,
  "aria-label": ariaLabel,
  ...props
}: Omit<
  React.ComponentProps<typeof ImageCropperRotatePrimitive>,
  "className" | "children"
> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    children?: React.ReactNode
  }) {
  const iconOnly = children == null
  return (
    <ImageCropperRotatePrimitive
      aria-label={ariaLabel ?? (iconOnly ? "Rotate" : undefined)}
      className={cn(
        buttonVariants({
          variant,
          size: size ?? (iconOnly ? "icon" : "default"),
        }),
        "data-error:opacity-50",
        className
      )}
      {...props}
    >
      {children ?? controlIcons.rotate}
    </ImageCropperRotatePrimitive>
  )
}

/**
 * Mirrors the image, left to right or with `direction="vertical"` top to
 * bottom. Takes a Button's `variant` and `size`; without children it is an
 * icon named for its direction.
 */
function ImageCropperFlip({
  className,
  variant = "outline",
  size,
  direction = "horizontal",
  children,
  "aria-label": ariaLabel,
  ...props
}: Omit<
  React.ComponentProps<typeof ImageCropperFlipPrimitive>,
  "className" | "children"
> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    children?: React.ReactNode
  }) {
  const iconOnly = children == null
  return (
    <ImageCropperFlipPrimitive
      direction={direction}
      aria-label={
        ariaLabel ??
        (iconOnly
          ? direction === "vertical"
            ? "Flip vertically"
            : "Flip horizontally"
          : undefined)
      }
      className={cn(
        buttonVariants({
          variant,
          size: size ?? (iconOnly ? "icon" : "default"),
        }),
        "data-error:opacity-50",
        className
      )}
      {...props}
    >
      {children ?? controlIcons[direction]}
    </ImageCropperFlipPrimitive>
  )
}

export {
  ImageCropper,
  ImageCropperViewport,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperZoom,
  ImageCropperRotate,
  ImageCropperFlip,
  createImageCropperController,
  type ImageCrop,
}
