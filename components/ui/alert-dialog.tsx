"use client"

import * as React from "react"
import {
  AlertDialog,
  AlertDialogBackdrop as AlertDialogBackdropPrimitive,
  AlertDialogClose as AlertDialogClosePrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogShortcut as AlertDialogShortcutPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger,
  createAlertDialogController,
} from "@ui-sdk/react/alert-dialog"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"
import { useScrollStop } from "@/lib/scroll-stop"

function AlertDialogOverlay({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AlertDialogBackdropPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AlertDialogBackdropPrimitive
      className={cn(
        "fixed inset-0 bg-black/50 transition-opacity duration-(--duration-overlay) ease-(--easing-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent<Payload = unknown>({
  className,
  overlay = <AlertDialogOverlay />,
  ...props
}: Omit<
  React.ComponentProps<typeof AlertDialogContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
  /** The backdrop behind the dialog. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  return (
    <>
      {overlay}
      <AlertDialogContentPrimitive<Payload>
        className={cn(
          // Quieter than Dialog: it interrupts for one decision, so it settles from 0.98 and leaves with only a fade.
          "fixed top-[calc(50%-var(--keyboard-inset,0px)/2)] left-1/2 grid max-h-[calc(100dvh-2rem-var(--keyboard-inset,0px)-env(safe-area-inset-top)-env(safe-area-inset-bottom))] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 grid-cols-1 gap-4 overflow-y-auto overscroll-contain rounded-xl bg-overlay p-6 wrap-break-word text-overlay-foreground shadow-(--elevation-overlay) transition-[opacity,scale] duration-(--duration-overlay) ease-(--easing-enter) outline-none has-[>[data-slot=alert-dialog-body]]:flex has-[>[data-slot=alert-dialog-body]]:flex-col data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0 motion-safe:data-starting-style:scale-[0.98] sm:max-w-lg",
          className
        )}
        {...props}
      />
    </>
  )
}

function AlertDialogHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-1 text-start", className),
      ...props,
    },
    render
  )
}

/**
 * The part that scrolls, so the header and footer stay put. While it scrolls
 * with nothing focusable in it, it takes a tab stop, so the keyboard can
 * scroll it too.
 */
function AlertDialogBody({
  className,
  render,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  // A name goes only to a body that takes the stop: a plain div has no role
  // to carry one.
  const stop = useScrollStop({
    "aria-label": label,
    "aria-labelledby": labelledBy,
  })
  return renderElement(
    "div",
    mergeProps(stop, {
      "data-slot": "alert-dialog-body",
      className: cn(
        "-mx-6 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      ),
      ...props,
    }),
    render
  )
}

function AlertDialogFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props,
    },
    render
  )
}

function AlertDialogTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AlertDialogTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AlertDialogTitlePrimitive
      className={cn("text-sm leading-snug text-balance", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AlertDialogDescriptionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AlertDialogDescriptionPrimitive
      className={cn(
        "text-sm leading-snug text-pretty text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  value = "confirm",
  variant,
  size,
  ...props
}: Omit<React.ComponentProps<typeof AlertDialogClosePrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string
  }) {
  return (
    <AlertDialogClosePrimitive
      value={value}
      className={cn(
        buttonVariants({ variant, size }),
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size,
  ...props
}: Omit<React.ComponentProps<typeof AlertDialogClosePrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string
  }) {
  return (
    <AlertDialogClosePrimitive
      className={cn(
        buttonVariants({ variant, size }),
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogShortcut({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AlertDialogShortcutPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <AlertDialogShortcutPrimitive
      className={cn(
        "text-xs text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
        className
      )}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogShortcut,
  createAlertDialogController,
}
