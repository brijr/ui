"use client"

import * as React from "react"
import {
  Toast as ToastPrimitive,
  ToastAction as ToastActionPrimitive,
  ToastClose as ToastClosePrimitive,
  ToastDescription as ToastDescriptionPrimitive,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle as ToastTitlePrimitive,
  createToaster,
  toast,
  type ToastData,
  type ToastType,
} from "@ui-sdk/react/toast"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { type VariantProps } from "class-variance-authority"
import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

// --toast-gap is the space between toasts in an expanded stack, and how far
// the ones behind peek out of a collapsed one. --toast-direction points from
// the window's edge into the page. The server renders the region without its
// popover attribute, so it stays hidden until hydration rather than taking
// its margins in the page flow. Margins clear the notch and home indicator.
const toastRegionClassName =
  "group/toast-region not-[[popover]]:hidden mt-[calc(1rem+env(safe-area-inset-top))] mr-[calc(1rem+env(safe-area-inset-right))] mb-[calc(1rem+env(safe-area-inset-bottom))] ml-[calc(1rem+env(safe-area-inset-left))] h-(--toast-front-height) w-89 max-w-[calc(100vw-2rem-env(safe-area-inset-left)-env(safe-area-inset-right))] overflow-visible border-0 bg-transparent p-0 text-foreground [--toast-direction:-1] [--toast-gap:--spacing(3)] data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--toast-gap))] data-[align=center]:mx-0 data-[side=top]:[--toast-direction:1]"

/** A styled toast from the data passed to `toast()`. */
function renderToast(item: ToastData<React.ReactNode>) {
  return (
    <Toast>
      {/* A new type mounts a new icon, so a promise's spinner morphs into its result. */}
      <ToastIcon key={item.type} type={item.type} />
      {/* The buttons move under the text when they would leave it less than 8rem. */}
      <div className="flex min-w-0 flex-1 flex-wrap items-start gap-x-2.5 gap-y-3">
        <div className="flex min-w-0 flex-[1_1_8rem] flex-col gap-0.5">
          <ToastTitle />
          <ToastDescription />
        </div>
        {item.action || item.cancel ? (
          <div className="flex max-w-full flex-wrap gap-x-2 gap-y-3">
            <ToastAction />
            {item.cancel ? (
              <ToastClose
                action={item.cancel.onCancel}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "xs" }),
                  "static -my-1 w-auto opacity-100"
                )}
              >
                {item.cancel.label}
              </ToastClose>
            ) : null}
          </div>
        ) : null}
      </div>
      {item.cancel || item.dismissible === false ? null : <ToastClose />}
    </Toast>
  )
}

/** Shows what `toast()` adds. Place it once, near the root. */
function ToastRegion({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ToastRegionPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToastRegionPrimitive
      className={cn(toastRegionClassName, className)}
      {...props}
    >
      {children ?? renderToast}
    </ToastRegionPrimitive>
  )
}

function Toast({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToastPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToastPrimitive
      className={cn(
        "absolute inset-x-0 z-[calc(100-var(--toast-index))] flex h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--toast-y)+var(--toast-swipe-y,0px))] scale-[calc(1-var(--toast-index)*0.05)] items-start gap-2.5 overflow-hidden rounded-xl bg-popover py-3 ps-3.5 pe-3 text-sm text-popover-foreground shadow-(--elevation-popup) transition-opacity duration-(--duration-overlay) ease-(--easing-enter) outline-none select-none [--toast-y:calc(var(--toast-direction)*var(--toast-index)*var(--toast-gap))] not-data-expanded:not-data-front:h-(--toast-front-height) group-data-[side=bottom]/toast-region:bottom-0 group-data-[side=top]/toast-region:top-0 focus-visible:ring-3 focus-visible:ring-ring/50 data-ending-style:opacity-0 data-ending-style:duration-(--duration-overlay-exit) data-expanded:scale-100 data-expanded:[--toast-y:calc(var(--toast-direction)*(var(--toast-offset)+var(--toast-index)*var(--toast-gap)))] data-starting-style:opacity-0 data-starting-style:transition-none data-swiping:transition-none motion-safe:transition-[translate,scale,opacity,height] motion-safe:data-ending-style:not-data-[swipe-direction]:[translate:0_calc(var(--toast-y)-var(--toast-direction)*0.5rem)] motion-safe:data-starting-style:data-front:[--toast-y:calc(var(--toast-direction)*-1rem)] motion-safe:data-[swipe-direction=down]:data-ending-style:[translate:0_100%] motion-safe:data-[swipe-direction=left]:data-ending-style:[translate:-100%_var(--toast-y)] motion-safe:data-[swipe-direction=right]:data-ending-style:[translate:100%_var(--toast-y)] motion-safe:data-[swipe-direction=up]:data-ending-style:[translate:0_-100%]",
        className
      )}
      {...props}
    />
  )
}

const toastIcons = {
  success: <CircleCheckIcon className="text-success" />,
  info: <InfoIcon className="text-info" />,
  warning: <TriangleAlertIcon className="text-warning" />,
  error: <OctagonXIcon className="text-destructive" />,
  loading: <Spinner aria-hidden className="text-muted-foreground" />,
} as const

/** The icon for a toast's type. Renders nothing for a default toast, unless it has children. */
function ToastIcon({
  className,
  type = "default",
  children,
  render,
  ...props
}: Omit<PartProps<"span">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
  type?: ToastType
}) {
  const icon = children ?? (type === "default" ? null : toastIcons[type])
  if (icon === null) return null

  return renderElement(
    "span",
    {
      "data-slot": "toast-icon",
      "data-type": type,
      "aria-hidden": true,
      // Enters like the copy button's icon swap: a fade, and under full motion a grow out of a blur.
      className: cn(
        "flex h-5 shrink-0 animate-in items-center ease-(--easing-enter) animation-duration-(--duration-state) fade-in motion-safe:zoom-in-30 motion-safe:blur-in-[3px] [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props,
      children: icon,
    },
    render
  )
}

function ToastTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToastTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToastTitlePrimitive
      className={cn("text-pretty wrap-break-word", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToastDescriptionPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToastDescriptionPrimitive
      className={cn(
        "text-pretty wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** The toast's action, or your own `onAction`. Takes a Button's `variant` and `size`. */
function ToastAction({
  className,
  variant = "outline",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof ToastActionPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string }) {
  return (
    <ToastActionPrimitive
      className={cn(buttonVariants({ variant, size }), "-my-1", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  "aria-label": label,
  ...props
}: Omit<React.ComponentProps<typeof ToastClosePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToastClosePrimitive
      // A close button with its own text is named by it.
      aria-label={label ?? (children == null ? "Close" : undefined)}
      className={cn(
        "relative -my-1 flex size-7 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-100 disabled:pointer-events-none data-pending:cursor-progress pointer-coarse:after:absolute pointer-coarse:after:-inset-2 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastClosePrimitive>
  )
}

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastIcon,
  ToastRegion,
  ToastTitle,
  createToaster,
  renderToast,
  toast,
  toastRegionClassName,
}
