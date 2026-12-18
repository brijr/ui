"use client"

import * as React from "react"
import {
  Drawer,
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerOutlet,
  DrawerShortcut as DrawerShortcutPrimitive,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger,
  createDrawerController,
} from "@ui-sdk/react/drawer"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"
import { useScrollStop } from "@/lib/scroll-stop"

function DrawerOverlay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerBackdropPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerBackdropPrimitive
      className={cn(
        "fixed inset-0 bg-black/50 data-[open]:not-[[popover]]:invisible",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent<Payload = unknown>({
  className,
  children,
  showCloseButton = false,
  closeLabel = "Close",
  overlay = <DrawerOverlay />,
  grip = <DrawerGrip />,
  ...props
}: Omit<
  React.ComponentProps<typeof DrawerContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
  showCloseButton?: boolean
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the drawer. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
  /**
   * The bar that shows it can be dragged. With `snapPoints`, pass a
   * `DrawerHandle`, which is a button. `null` for none.
   */
  grip?: React.ReactElement | null
}) {
  const closeButton = showCloseButton && (
    <DrawerClose className="absolute end-3.5 top-3.25 mt-[env(safe-area-inset-top)] flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity outline-none group-data-[side=bottom]/drawer:mt-0 group-data-[side=bottom]/drawer:group-has-[>:is([data-slot=drawer-grip],[data-slot=drawer-handle])]/drawer:top-7.25 group-data-[side=left]/drawer:ml-[env(safe-area-inset-left)] group-data-[side=right]/drawer:mr-[env(safe-area-inset-right)] after:absolute after:-inset-2 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-100 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">{closeLabel}</span>
    </DrawerClose>
  )

  return (
    <>
      {overlay}
      <DrawerContentPrimitive<Payload>
        data-close-button={showCloseButton || undefined}
        className={cn(
          // The lazy sheet driver measures the mounted content before its first
          // frame. Keep that frame out of view until the viewport is bound.
          // A failed import still binds a normal popover without a driver.
          "[[data-slot=drawer-viewport]:not([popover])>&]:not-data-[driver]:invisible",
          // The first shadow extends the surface past the edge, so a drag beyond the largest point opens no gap.
          // A sheet opened from inside this one pushes this one back, peeking out past it, as --drawer-stack follows that one. `transform` leaves the drawer its `translate`.
          "group/drawer relative flex max-h-[calc(100dvh-3rem)] w-full flex-col overflow-y-auto overscroll-contain bg-overlay wrap-break-word text-overlay-foreground shadow-(--elevation-overlay) outline-none data-[side=bottom]:mx-auto data-[side=bottom]:origin-top data-[side=bottom]:rounded-t-2xl data-[side=bottom]:pb-[env(safe-area-inset-bottom)] data-[side=bottom]:shadow-[0_6rem_0_var(--overlay),var(--elevation-overlay)] data-[side=left]:max-h-dvh data-[side=left]:w-3/4 data-[side=left]:origin-right data-[side=left]:pt-[env(safe-area-inset-top)] data-[side=left]:pb-[env(safe-area-inset-bottom)] data-[side=left]:pl-[env(safe-area-inset-left)] data-[side=left]:shadow-[-6rem_0_0_var(--overlay),var(--elevation-overlay)] data-[side=right]:max-h-dvh data-[side=right]:w-3/4 data-[side=right]:origin-left data-[side=right]:pt-[env(safe-area-inset-top)] data-[side=right]:pr-[env(safe-area-inset-right)] data-[side=right]:pb-[env(safe-area-inset-bottom)] data-[side=right]:shadow-[6rem_0_0_var(--overlay),var(--elevation-overlay)] data-[side=top]:mx-auto data-[side=top]:origin-bottom data-[side=top]:rounded-b-2xl data-[side=top]:pt-[env(safe-area-inset-top)] data-[side=top]:shadow-[0_-6rem_0_var(--overlay),var(--elevation-overlay)] data-[side=left]:*:data-[slot=drawer-grip]:hidden data-[side=right]:*:data-[slot=drawer-grip]:hidden data-[side=top]:*:data-[slot=drawer-grip]:order-last data-[side=top]:*:data-[slot=drawer-handle]:order-last motion-safe:[scale:calc(1-var(--drawer-stack,0)*0.04)] motion-safe:data-[side=bottom]:[transform:translateY(calc(var(--drawer-stack,0)*-1rem))] motion-safe:data-[side=left]:[transform:translateX(calc(var(--drawer-stack,0)*1rem))] motion-safe:data-[side=right]:[transform:translateX(calc(var(--drawer-stack,0)*-1rem))] motion-safe:data-[side=top]:[transform:translateY(calc(var(--drawer-stack,0)*1rem))] sm:data-[side=bottom]:max-w-lg sm:data-[side=left]:max-w-sm sm:data-[side=right]:max-w-sm sm:data-[side=top]:max-w-lg",
          className
        )}
        {...props}
      >
        {typeof children === "function" ? (
          (state) => (
            <>
              {grip}
              {children(state)}
              {closeButton}
            </>
          )
        ) : (
          <>
            {grip}
            {children}
            {closeButton}
          </>
        )}
      </DrawerContentPrimitive>
    </>
  )
}

/** A bar that shows the drawer can be dragged. Decorative: side drawers hide it. */
function DrawerGrip({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "drawer-grip",
      "aria-hidden": true,
      className: cn(
        "mx-auto my-3 h-1 w-10 shrink-0 rounded-full bg-foreground/15 forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      ),
      ...props,
    },
    render
  )
}

/** A button that moves between `snapPoints`. Name it with `aria-label`. */
function DrawerHandle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerHandlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerHandlePrimitive
      className={cn(
        "relative mx-auto my-3 h-1 w-10 shrink-0 rounded-full bg-control outline-none after:absolute after:-inset-x-1 after:-top-3 after:-bottom-7 group-data-[side=top]/drawer:after:-top-7 group-data-[side=top]/drawer:after:-bottom-3 focus-visible:ring-3 focus-visible:ring-ring/50 forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

function DrawerHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "drawer-header",
      className: cn(
        // A bar above it already makes the room at the top.
        "flex flex-col gap-1 p-4 group-data-close-button/drawer:pe-12 group-data-[side=bottom]/drawer:[[data-slot=drawer-grip]+&]:pt-1 group-data-[side=bottom]/drawer:[[data-slot=drawer-handle]+&]:pt-1",
        className
      ),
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
function DrawerBody({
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
      "data-slot": "drawer-body",
      className: cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      ),
      ...props,
    }),
    render
  )
}

function DrawerFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "drawer-footer",
      className: cn("mt-auto flex flex-col gap-2 p-4", className),
      ...props,
    },
    render
  )
}

function DrawerTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerTitlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerTitlePrimitive
      className={cn(
        "text-sm leading-snug text-balance text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof DrawerDescriptionPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <DrawerDescriptionPrimitive
      className={cn(
        "text-sm leading-snug text-pretty text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerShortcutPrimitive
      className={cn(
        "text-xs text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
        className
      )}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerTrigger,
  DrawerClose,
  DrawerOverlay,
  DrawerContent,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerShortcut,
  DrawerOutlet,
  createDrawerController,
}
