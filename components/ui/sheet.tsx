"use client"

import * as React from "react"
import {
  Drawer,
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as SheetClose,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerShortcut as DrawerShortcutPrimitive,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as SheetTrigger,
} from "@ui-sdk/react/drawer"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { XIcon } from "lucide-react"
import { cn } from "cn"

function Sheet({
  side = "right",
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

function SheetContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  overlay = <SheetOverlay />,
  ...props
}: Omit<React.ComponentProps<typeof DrawerContentPrimitive>, "className"> & {
  className?: string
  showCloseButton?: boolean
  /** The close button's accessible name. */
  closeLabel?: string
  /** The backdrop behind the sheet. Pass your own, or `null` for none. */
  overlay?: React.ReactElement | null
}) {
  const closeButton = showCloseButton && (
    <SheetClose className="absolute top-3.5 right-3.5 flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity outline-none after:absolute after:-inset-2 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">{closeLabel}</span>
    </SheetClose>
  )

  return (
    <>
      {overlay}
      <DrawerContentPrimitive
        className={cn(
          "relative flex max-h-dvh flex-col gap-4 overflow-y-auto overscroll-contain bg-popover text-popover-foreground shadow-(--elevation-overlay) outline-none data-[side=left]:w-3/4 data-[side=right]:w-3/4 sm:data-[side=left]:max-w-sm sm:data-[side=right]:max-w-sm",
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
        "relative mx-auto mt-4 h-1.5 w-12 shrink-0 rounded-full bg-foreground/15 outline-none after:absolute after:inset-x-0 after:-inset-y-5 focus-visible:ring-3 focus-visible:ring-ring/50",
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
      className: cn("flex flex-col gap-1.5 p-4 pr-12", className),
      ...props,
    },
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
      className={cn("text-base font-medium text-foreground", className)}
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
      className={cn("text-sm text-muted-foreground", className)}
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
        "text-xs tracking-widest text-muted-foreground in-[.bg-primary]:text-primary-foreground/70 in-[.text-destructive]:text-current",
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
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetShortcut,
}
