"use client"

import * as React from "react"
import {
  Dialog,
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose,
  DialogContent as DialogContentPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"

/** Opens an image at full size over the page. Press anywhere around it, or Escape, to close. */
function Lightbox(
  props: Omit<React.ComponentProps<typeof Dialog>, "presentation">
) {
  return <Dialog {...props} />
}

/**
 * The thumbnail, as a button. Put the `img` inside: its alt names the button,
 * so a screen reader hears what opens. It keeps the image's shape, but an
 * image thinner than 44px, like a panorama, is cropped to 44px so it can be
 * seen and pressed.
 */
function LightboxTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogTriggerPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogTriggerPrimitive
      data-slot="lightbox-trigger"
      className={cn(
        "relative block h-fit w-fit max-w-full cursor-zoom-in overflow-hidden rounded-lg outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline-1 after:-outline-offset-1 after:outline-black/10 focus-visible:ring-3 focus-visible:ring-ring/50 dark:after:outline-white/10 *:[img]:min-h-11 *:[img]:min-w-11 *:[img]:object-cover *:[img,picture]:block *:[img,picture]:h-auto *:[img,picture]:max-w-full *:[img,picture]:transition-opacity *:[img,picture]:duration-(--duration-state) *:[img,picture]:ease-(--easing-state) hover:*:[img,picture]:opacity-90 active:*:[img,picture]:opacity-90",
        className
      )}
      {...props}
    />
  )
}

function LightboxOverlay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogBackdropPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogBackdropPrimitive
      className={cn(
        "fixed inset-0 bg-black/80 transition-opacity duration-(--duration-overlay) ease-(--easing-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * The full-size view. Put the large `img` inside, and a `LightboxCaption` if
 * it has one. The box is only as big as the image, so a press beside it closes.
 */
function LightboxContent({
  className,
  children,
  title = "Image",
  closeLabel = "Close",
  overlay = <LightboxOverlay />,
  ...props
}: Omit<
  React.ComponentProps<typeof DialogContentPrimitive>,
  "className" | "children" | "title"
> & {
  className?: string
  children?: React.ReactNode
  /** The view's accessible name, read when it opens. Use the image's alt. */
  title?: string
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the image. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  return (
    <>
      {overlay}
      <DialogContentPrimitive
        data-slot="lightbox-content"
        className={cn(
          // Images keep their own shape inside the window, and can be pinched.
          // A sliver like a panorama keeps a 48px box, so the close button
          // stays on the image instead of the caption. Text is light on the
          // dark backdrop, including the alt text of an image that failed.
          "fixed inset-0 m-auto flex h-fit w-fit max-w-[calc(100vw-2rem)] flex-col items-center gap-3 text-white/80 transition-[opacity,scale] duration-(--duration-overlay) ease-(--easing-enter) outline-none data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0 motion-safe:data-ending-style:scale-[0.98] motion-safe:data-starting-style:scale-[0.96] *:[img,picture,video]:h-auto *:[img,picture,video]:max-h-[calc(100dvh-6rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] *:[img,picture,video]:min-h-12 *:[img,picture,video]:w-auto *:[img,picture,video]:max-w-full *:[img,picture,video]:min-w-12 *:[img,picture,video]:touch-pinch-zoom *:[img,picture,video]:rounded-lg *:[img,picture,video]:object-contain *:[img,picture,video]:shadow-(--elevation-overlay)",
          className
        )}
        {...props}
      >
        <DialogTitlePrimitive className="sr-only">{title}</DialogTitlePrimitive>
        {children}
        <DialogClose className="absolute end-2 top-2 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground transition-[background-color] duration-(--duration-state) ease-(--easing-state) outline-none hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-background pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5 [&_svg:not([class*='size-'])]:size-4">
          <XIcon aria-hidden="true" />
          <span className="sr-only">{closeLabel}</span>
        </DialogClose>
      </DialogContentPrimitive>
    </>
  )
}

/**
 * A line under the full-size image. A long file name or link wraps inside the
 * window.
 */
function LightboxCaption({
  className,
  render,
  ...props
}: Omit<PartProps<"p">, "className"> & { className?: string }) {
  return renderElement(
    "p",
    {
      "data-slot": "lightbox-caption",
      className: cn(
        "max-w-prose text-center text-sm text-pretty wrap-anywhere text-white/80",
        className
      ),
      ...props,
    },
    render
  )
}

export {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxOverlay,
  LightboxTrigger,
}
