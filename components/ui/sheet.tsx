"use client"

import * as React from "react"
import {
  Drawer,
  DrawerBackdrop as DrawerBackdropPrimitive,
  DrawerClose as SheetClose,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
  DrawerShortcut as SheetShortcut,
  DrawerTitle as DrawerTitlePrimitive,
  DrawerTrigger as SheetTrigger,
} from "@ui-sdk/react/drawer"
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
  ...props
}: Omit<React.ComponentProps<typeof DrawerContentPrimitive>, "className"> & {
  className?: string
  showCloseButton?: boolean
}) {
  const closeButton = showCloseButton && (
    <SheetClose className="absolute top-4 right-4 rounded-md opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4">
      <XIcon aria-hidden="true" />
      <span className="sr-only">Close</span>
    </SheetClose>
  )

  return (
    <>
      <SheetOverlay />
      <DrawerContentPrimitive
        className={cn(
          "relative flex flex-col gap-4 bg-background shadow-lg outline-none data-[side=bottom]:border-t data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=top]:border-b sm:data-[side=left]:max-w-sm sm:data-[side=right]:max-w-sm",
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
        "mx-auto mt-4 h-1.5 w-12 shrink-0 rounded-full bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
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

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHandle,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetShortcut,
}
