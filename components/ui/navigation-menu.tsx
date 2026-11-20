import * as React from "react"
import {
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuContent as NavigationMenuContentPrimitive,
  NavigationMenuItem as NavigationMenuItemPrimitive,
  NavigationMenuLink as NavigationMenuLinkPrimitive,
  NavigationMenuLinkIcon,
  NavigationMenuList as NavigationMenuListPrimitive,
  NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
  NavigationMenuViewport as NavigationMenuViewportPrimitive,
} from "@ui-sdk/react/navigation-menu"
import { cva } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "cn"

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  /**
   * The popup the panels share. `true` renders the styled viewport, an
   * element renders yours, and `false` or `null` renders none, so each panel
   * is its own popup.
   */
  viewport?: boolean | React.ReactElement | null
}) {
  const hasViewport = viewport !== false && viewport !== null

  return (
    <NavigationMenuPrimitive
      data-viewport={hasViewport}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      {viewport === true ? <NavigationMenuViewport /> : viewport || null}
    </NavigationMenuPrimitive>
  )
}

function NavigationMenuList({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuListPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NavigationMenuListPrimitive
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuItemPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NavigationMenuItemPrimitive
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center gap-1.5 rounded-lg bg-background px-3 py-2 text-sm font-medium transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-open:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <NavigationMenuTriggerPrimitive
      className={cn(
        navigationMenuTriggerStyle(),
        "group/navigation-menu-trigger",
        className
      )}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-px size-3 transition-transform duration-(--duration-layout) ease-(--easing-move) group-data-[open]/navigation-menu-trigger:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuTriggerPrimitive>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuContentPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NavigationMenuContentPrimitive
      className={cn(
        "max-h-[var(--available-height,var(--panel-height))] w-max max-w-[calc(100vw-2rem)] overflow-y-auto p-2 transition-[opacity,scale] duration-(--duration-layout) ease-(--easing-enter) outline-none group-data-[viewport=false]/navigation-menu:origin-(--transform-origin) group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-(--elevation-popup) group-data-[viewport=true]/navigation-menu:absolute group-data-[viewport=true]/navigation-menu:start-0 group-data-[viewport=true]/navigation-menu:top-0 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) group-data-[viewport=false]/navigation-menu:data-ending-style:scale-95 data-starting-style:opacity-0 group-data-[viewport=false]/navigation-menu:data-starting-style:scale-95 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  sideOffset = 6,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuViewportPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NavigationMenuViewportPrimitive
      sideOffset={sideOffset}
      className={cn(
        "h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) transition-[width,height,left,top,opacity,scale] duration-(--duration-layout) ease-(--easing-enter) outline-none [--panel-height:var(--available-height)] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuLink({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuLinkPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <NavigationMenuLinkPrimitive
      className={cn(
        "flex flex-col gap-1 rounded-md p-2 text-sm transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[current]:bg-muted/50 data-[current]:text-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
