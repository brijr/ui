"use client"

import * as React from "react"
import {
  Drawer,
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as SheetClose,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerOutlet as SheetOutlet,
  DrawerShortcut as DrawerShortcutPrimitive,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as SheetTrigger,
  createDrawerController as createSheetController,
} from "@ui-sdk/react/drawer"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"
import { useScrollStop } from "@/lib/scroll-stop"

// `end` is the right edge, or the left one in right-to-left text.
function Sheet({
  side = "end",
  ...props
}: React.ComponentProps<typeof Drawer>) {
  return <Drawer side={side} {...props} />
}

function SheetOverlay({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerBackdropPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerBackdropPrimitive
      className={cn("fixed inset-0 bg-black/50", className)}
      {...props}
    />
  )
}

function SheetContent<Payload = unknown>({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  overlay = <SheetOverlay />,
  ...props
}: Omit<
  React.ComponentProps<typeof DrawerContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
  showCloseButton?: boolean
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the sheet. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  const closeButton = showCloseButton && (
    <SheetClose className="absolute end-3.5 top-3.25 mt-[env(safe-area-inset-top)] flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity outline-none group-data-[side=bottom]/sheet:mt-0 group-data-[side=left]/sheet:ml-[env(safe-area-inset-left)] group-data-[side=right]/sheet:mr-[env(safe-area-inset-right)] after:absolute after:-inset-2 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-100 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">{closeLabel}</span>
    </SheetClose>
  )

  return (
    <>
      {overlay}
      <DrawerContentPrimitive<Payload>
        className={cn(
          // The first shadow extends the surface past the edge, so a drag beyond the largest point opens no gap.
          // A sheet opened from inside this one pushes this one back, peeking out past it, as --drawer-stack follows that one. `transform` leaves the drawer its `translate`.
          "group/sheet relative flex max-h-dvh flex-col gap-4 overflow-y-auto overscroll-contain bg-overlay pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] wrap-break-word text-overlay-foreground shadow-(--elevation-overlay) outline-none data-[side=bottom]:max-h-[calc(100dvh-env(safe-area-inset-top))] data-[side=bottom]:origin-top data-[side=bottom]:pt-0 data-[side=bottom]:shadow-[0_6rem_0_var(--overlay),var(--elevation-overlay)] data-[side=left]:w-3/4 data-[side=left]:origin-right data-[side=left]:pl-[env(safe-area-inset-left)] data-[side=left]:shadow-[-6rem_0_0_var(--overlay),var(--elevation-overlay)] data-[side=right]:w-3/4 data-[side=right]:origin-left data-[side=right]:pr-[env(safe-area-inset-right)] data-[side=right]:shadow-[6rem_0_0_var(--overlay),var(--elevation-overlay)] data-[side=top]:max-h-[calc(100dvh-env(safe-area-inset-bottom))] data-[side=top]:origin-bottom data-[side=top]:pb-0 data-[side=top]:shadow-[0_-6rem_0_var(--overlay),var(--elevation-overlay)] motion-safe:[scale:calc(1-var(--drawer-stack,0)*0.04)] motion-safe:data-[side=bottom]:[transform:translateY(calc(var(--drawer-stack,0)*-1rem))] motion-safe:data-[side=left]:[transform:translateX(calc(var(--drawer-stack,0)*1rem))] motion-safe:data-[side=right]:[transform:translateX(calc(var(--drawer-stack,0)*-1rem))] motion-safe:data-[side=top]:[transform:translateY(calc(var(--drawer-stack,0)*1rem))] sm:data-[side=left]:max-w-sm sm:data-[side=right]:max-w-sm",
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
      </DrawerContentPrimitive>
    </>
  )
}

function SheetHandle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof DrawerHandlePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <DrawerHandlePrimitive
      className={cn(
        "relative mx-auto mt-4 h-1.5 w-12 shrink-0 rounded-full bg-control outline-none after:absolute after:inset-x-0 after:-top-4 after:-bottom-5.5 focus-visible:ring-3 focus-visible:ring-ring/50 forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

function SheetHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1 p-4 pe-12", className),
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
function SheetBody({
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
      "data-slot": "sheet-body",
      className: cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      ),
      ...props,
    }),
    render
  )
}

function SheetFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sheet-footer",
      className: cn("mt-auto flex flex-col gap-2 p-4", className),
      ...props,
    },
    render
  )
}

function SheetTitle({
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

function SheetDescription({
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

function SheetShortcut({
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
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetOverlay,
  SheetContent,
  SheetHandle,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetShortcut,
  SheetOutlet,
  createSheetController,
}
