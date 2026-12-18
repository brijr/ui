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
        "group/navigation-menu relative flex max-w-full min-w-0 flex-1 items-center justify-center",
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
        "group flex min-w-0 flex-1 list-none flex-wrap items-center justify-center gap-1 pointer-coarse:gap-y-2",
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
      className={cn("relative max-w-full min-w-0", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group relative inline-flex min-h-9 w-max max-w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm wrap-anywhere transition-colors outline-none select-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted active:transition-[color] pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1 data-open:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50"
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
        className="relative top-px size-3 shrink-0 duration-(--duration-layout) ease-(--easing-move) group-data-[open]/navigation-menu-trigger:rotate-180 motion-safe:transition-[rotate]"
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
        // The SDK exposes available space on the positioned element only.
        // A side panel can have much less room than the full window.
        // In the viewport, panels move with the viewport's timing: a panel
        // taking over from another slides in from the side of the trigger it
        // came from while the viewport resizes. UI SDK marks the outgoing
        // panel as ending a frame before it says which way it goes, so its
        // timing can't depend on data-motion.
        "max-h-[var(--available-height,var(--panel-height))] w-max max-w-[min(calc(100vw-2rem),var(--available-width,var(--panel-width,100vw)))] overflow-y-auto overscroll-contain p-2 transition-[opacity,scale,translate] duration-(--duration-popup) ease-(--easing-enter) outline-none [--navigation-menu-slide:2rem] group-not-data-viewport/navigation-menu:origin-(--transform-origin) group-not-data-viewport/navigation-menu:rounded-xl group-not-data-viewport/navigation-menu:bg-popover group-not-data-viewport/navigation-menu:text-popover-foreground group-not-data-viewport/navigation-menu:shadow-(--elevation-popup) group-data-viewport/navigation-menu:absolute group-data-viewport/navigation-menu:start-0 group-data-viewport/navigation-menu:top-0 group-data-viewport/navigation-menu:duration-(--duration-layout) group-data-viewport/navigation-menu:ease-(--easing-move) data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) group-data-viewport/navigation-menu:data-ending-style:duration-(--duration-layout) data-starting-style:opacity-0 motion-safe:group-not-data-viewport/navigation-menu:data-ending-style:scale-97 motion-safe:group-not-data-viewport/navigation-menu:data-starting-style:scale-95 motion-safe:group-data-viewport/navigation-menu:data-[motion=from-end]:data-starting-style:translate-x-(--navigation-menu-slide) motion-safe:group-data-viewport/navigation-menu:data-[motion=from-start]:data-starting-style:-translate-x-(--navigation-menu-slide) motion-safe:group-data-viewport/navigation-menu:data-[motion=to-end]:data-ending-style:translate-x-(--navigation-menu-slide) motion-safe:group-data-viewport/navigation-menu:data-[motion=to-start]:data-ending-style:-translate-x-(--navigation-menu-slide) rtl:[--navigation-menu-slide:-2rem]",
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
        // Opening and closing fade and scale like any popup. Following the
        // open item resizes and moves it, which reduced motion leaves out.
        "h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) transition-[opacity] duration-[var(--duration-popup),var(--duration-popup),var(--duration-layout),var(--duration-layout),var(--duration-layout),var(--duration-layout)] ease-[var(--easing-enter),var(--easing-enter),var(--easing-move),var(--easing-move),var(--easing-move),var(--easing-move)] outline-none [--panel-height:var(--available-height)] [--panel-width:var(--available-width)] data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:opacity-0 motion-safe:transition-[opacity,scale,width,height,left,top] motion-safe:data-ending-style:scale-97 motion-safe:data-starting-style:scale-95",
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
        "flex flex-col gap-1 rounded-sm p-2 text-sm wrap-anywhere outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted active:text-foreground data-[current]:bg-muted/50 data-[current]:text-foreground forced-colors:data-[current]:outline-1 forced-colors:data-[current]:-outline-offset-1 forced-colors:data-[current]:outline-solid pointer-coarse:min-h-11 pointer-coarse:justify-center pointer-coarse:py-3 [&_svg:not([class*='size-'])]:size-4",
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
