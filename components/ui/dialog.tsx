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
  createDialogController,
} from "@ui-sdk/react/dialog"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"
import { useScrollStop } from "@/lib/scroll-stop"

function DialogOverlay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogBackdropPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DialogBackdropPrimitive
      className={cn(
        "fixed inset-0 bg-black/50 transition-opacity duration-(--duration-overlay) ease-(--easing-enter) has-[+*>[data-presentation=sheet]]:transition-none data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent<Payload = unknown>({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  overlay = <DialogOverlay />,
  ...props
}: Omit<
  React.ComponentProps<typeof DialogContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
  showCloseButton?: boolean
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the dialog. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  const closeButton = showCloseButton && (
    <DialogClose className="absolute end-4 top-5.25 flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity outline-none after:absolute after:-inset-2 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-100 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">{closeLabel}</span>
    </DialogClose>
  )

  return (
    <>
      {overlay}
      <DialogContentPrimitive<Payload>
        className={cn(
          "fixed top-[calc(50%-var(--keyboard-inset,0px)/2)] left-1/2 grid max-h-[calc(100dvh-2rem-var(--keyboard-inset,0px)-env(safe-area-inset-top)-env(safe-area-inset-bottom))] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 grid-cols-1 gap-4 overflow-y-auto overscroll-contain rounded-xl bg-overlay p-6 wrap-break-word text-overlay-foreground shadow-(--elevation-overlay) transition-[opacity,scale] duration-(--duration-overlay) ease-(--easing-enter) outline-none has-[>[data-slot=dialog-body]]:flex has-[>[data-slot=dialog-body]]:flex-col data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-starting-style:opacity-0 data-[presentation=sheet]:relative data-[presentation=sheet]:inset-auto data-[presentation=sheet]:mx-auto data-[presentation=sheet]:max-h-[85dvh] data-[presentation=sheet]:origin-top data-[presentation=sheet]:translate-none data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:pb-[calc(1.5rem+env(safe-area-inset-bottom))] data-[presentation=sheet]:transition-none data-[presentation=sheet]:data-ending-style:scale-100 data-[presentation=sheet]:data-ending-style:opacity-100 data-[presentation=sheet]:data-starting-style:scale-100 data-[presentation=sheet]:data-starting-style:opacity-100 motion-safe:data-ending-style:scale-[0.98] motion-safe:not-data-[presentation=sheet]:data-nested-open:scale-[calc(1-var(--dialog-stack)*0.04)] motion-safe:data-starting-style:scale-[0.96] motion-safe:data-[presentation=sheet]:[scale:calc(1-var(--drawer-stack,0)*0.04)] motion-safe:data-[presentation=sheet]:[transform:translateY(calc(var(--drawer-stack,0)*-1rem))] max-sm:data-[presentation=sheet]:max-w-none sm:max-w-lg",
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
      className: cn("flex flex-col gap-1 pe-6 text-start", className),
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
function DialogBody({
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
      "data-slot": "dialog-body",
      className: cn(
        "-mx-6 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      ),
      ...props,
    }),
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
      className={cn("text-sm leading-snug text-balance", className)}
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
      className={cn(
        "text-sm leading-snug text-pretty text-muted-foreground",
        className
      )}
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
        "text-xs text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  createDialogController,
}
