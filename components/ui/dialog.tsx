"use client"

import * as React from "react"
import {
  Dialog,
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogShortcut as DialogShortcutPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"

function DialogOverlay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogBackdropPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogBackdropPrimitive
      className={cn(
        "fixed inset-0 bg-black/50 transition-opacity duration-(--duration-overlay) ease-(--easing-enter) data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  overlay = <DialogOverlay />,
  ...props
}: Omit<React.ComponentProps<typeof DialogContentPrimitive>, "className"> & {
  className?: string
  showCloseButton?: boolean
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the dialog. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  const closeButton = showCloseButton && (
    <DialogClose className="absolute top-5 right-4 flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity outline-none after:absolute after:-inset-2 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">{closeLabel}</span>
    </DialogClose>
  )

  return (
    <>
      {overlay}
      <DialogContentPrimitive
        className={cn(
          "fixed top-1/2 left-1/2 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto overscroll-contain rounded-xl bg-popover p-6 text-popover-foreground shadow-(--elevation-overlay) transition-[opacity,scale] duration-(--duration-overlay) ease-(--easing-enter) outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none sm:max-w-lg",
          className
        )}
        {...props}
      >
        {typeof children === "function" ? (
          (state) => (
            <>
              {children(state)}
              {closeButton}
            </>
          )
        ) : (
          <>
            {children}
            {closeButton}
          </>
        )}
      </DialogContentPrimitive>
    </>
  )
}

function DialogHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn(
        "flex flex-col gap-1.5 px-6 text-center sm:pr-6 sm:pl-0 sm:text-left",
        className
      ),
      ...props,
    },
    render
  )
}

function DialogFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props,
    },
    render
  )
}

function DialogTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogTitlePrimitive
      className={cn(
        "text-base leading-snug font-medium text-balance",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof DialogDescriptionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <DialogDescriptionPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function DialogShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogShortcutPrimitive
      className={cn(
        "text-xs tracking-widest text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
}
