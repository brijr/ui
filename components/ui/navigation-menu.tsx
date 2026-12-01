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
  createNavigationMenuController,
} from "@ui-sdk/react/navigation-menu"
import { cva } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "cn"

function NavigationMenu<T extends string = string>({
  className,
  children,
  delay = 200,
  closeDelay = 150,
  viewport = true,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive<T>>,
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
    <NavigationMenuPrimitive<T>
      delay={delay}
      closeDelay={closeDelay}
      data-viewport={hasViewport || undefined}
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
  "group relative inline-flex h-9 w-max items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none select-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1 data-open:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50"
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
        "group/navigation-menu-trigger pe-2.5",
        className
      )}
      {...props}
    >
      {children}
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
        "max-h-[var(--available-height,var(--panel-height))] w-max max-w-[calc(100vw-2rem)] overflow-y-auto p-2 transition-[opacity,scale] duration-(--duration-layout) ease-(--easing-enter) outline-none group-not-data-viewport/navigation-menu:origin-(--transform-origin) group-not-data-viewport/navigation-menu:rounded-xl group-not-data-viewport/navigation-menu:bg-popover group-not-data-viewport/navigation-menu:text-popover-foreground group-not-data-viewport/navigation-menu:shadow-(--elevation-popup) group-not-data-viewport/navigation-menu:not-data-ending-style:duration-(--duration-popup) group-data-viewport/navigation-menu:absolute group-data-viewport/navigation-menu:start-0 group-data-viewport/navigation-menu:top-0 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) group-not-data-viewport/navigation-menu:data-ending-style:scale-95 data-starting-style:opacity-0 group-not-data-viewport/navigation-menu:data-starting-style:scale-95 motion-reduce:transition-none",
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
        "h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) transition-[width,height,left,top,opacity,scale] duration-(--duration-layout) [transition-timing-function:var(--easing-move),var(--easing-move),var(--easing-move),var(--easing-move),var(--easing-enter),var(--easing-enter)] outline-none [--panel-height:var(--available-height)] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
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
        "flex flex-col gap-1 rounded-sm p-2 text-sm outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[current]:bg-muted/50 data-[current]:text-foreground pointer-coarse:py-3 [&_svg:not([class*='size-'])]:size-4",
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
  createNavigationMenuController,
}
