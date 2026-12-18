import * as React from "react"
import {
  Menu,
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel as MenuGroupLabelPrimitive,
  MenuItem as MenuItemPrimitive,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem as MenuRadioItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuShortcut as MenuShortcutPrimitive,
  MenuSub,
  MenuSubContent as MenuSubContentPrimitive,
  MenuSubTrigger as MenuSubTriggerPrimitive,
  createMenuController,
} from "@ui-sdk/react/menu"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"
import { cn } from "cn"

const ContextMenu = Menu

function ContextMenuTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuContextTrigger>, "className"> & {
  className?: string
}) {
  return (
    <MenuContextTrigger
      className={cn(
        "outline-none [-webkit-touch-callout:none] focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

const ContextMenuGroup = MenuGroup

const ContextMenuRadioGroup = MenuRadioGroup

const ContextMenuSub = MenuSub

const ContextMenuItemIcon = MenuItemIcon

// A menu opened or closed from the keyboard skips the animation.
const contentClassName =
  "max-h-(--available-height) max-w-(--available-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl bg-popover p-1 wrap-anywhere text-popover-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) outline-none data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:opacity-0 data-[modality=keyboard]:transition-none motion-safe:data-ending-style:scale-97 motion-safe:data-starting-style:scale-95"

const indicatorItemClassName =
  "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 ps-8 pe-2 text-sm outline-none select-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-highlighted:active:bg-accent not-data-highlighted:active:text-accent-foreground *:data-[slot=menu-shortcut]:ms-auto *:data-[slot=menu-shortcut]:text-xs *:data-[slot=menu-shortcut]:whitespace-nowrap *:data-[slot=menu-shortcut]:text-muted-foreground pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function ContextMenuContent<Payload = unknown>({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <MenuContentPrimitive<Payload>
      className={cn(contentClassName, className)}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: Omit<
  React.ComponentProps<typeof MenuItemPrimitive>,
  "className" | "destructive"
> & {
  className?: string
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuItemPrimitive
      data-inset={inset || undefined}
      destructive={variant === "destructive"}
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 not-data-highlighted:active:bg-accent not-data-highlighted:active:text-accent-foreground data-destructive:text-destructive data-destructive:not-data-highlighted:active:bg-destructive/10 data-destructive:not-data-highlighted:active:text-destructive data-highlighted:bg-accent data-highlighted:text-accent-foreground data-destructive:data-highlighted:bg-destructive/10 data-destructive:data-highlighted:text-destructive data-[inset]:ps-8 *:data-[slot=menu-shortcut]:ms-auto *:data-[slot=menu-shortcut]:text-xs *:data-[slot=menu-shortcut]:whitespace-nowrap *:data-[slot=menu-shortcut]:text-muted-foreground data-destructive:*:data-[slot=menu-shortcut]:text-current pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-destructive:[&_svg:not([class*='text-'])]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuCheckboxItemPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <MenuCheckboxItemPrimitive
      className={cn(indicatorItemClassName, className)}
      {...props}
    >
      <MenuItemIndicator className="pointer-events-none absolute start-2 flex size-4 items-center justify-center">
        <CheckIcon className="size-4" />
      </MenuItemIndicator>
      {children}
    </MenuCheckboxItemPrimitive>
  )
}

function ContextMenuRadioItem({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuRadioItemPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <MenuRadioItemPrimitive
      className={cn(indicatorItemClassName, className)}
      {...props}
    >
      <MenuItemIndicator className="pointer-events-none absolute start-2 flex size-4 items-center justify-center">
        <CircleIcon className="size-2 fill-current" />
      </MenuItemIndicator>
      {children}
    </MenuRadioItemPrimitive>
  )
}

function ContextMenuLabel({
  className,
  inset,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  inset?: boolean
}) {
  return renderElement(
    "div",
    {
      "data-slot": "context-menu-label",
      "data-inset": inset || undefined,
      className: cn(
        "px-2 py-1.5 text-xs text-muted-foreground data-[inset]:ps-8",
        className
      ),
      ...props,
    },
    render
  )
}

function ContextMenuGroupLabel({
  className,
  inset,
  ...props
}: Omit<React.ComponentProps<typeof MenuGroupLabelPrimitive>, "className"> & {
  className?: string
  inset?: boolean
}) {
  return (
    <MenuGroupLabelPrimitive
      data-inset={inset || undefined}
      className={cn(
        "px-2 py-1.5 text-xs text-muted-foreground data-[inset]:ps-8",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuSeparatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MenuSeparatorPrimitive
      className={cn(
        "-mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuShortcutPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MenuShortcutPrimitive
      className={cn(
        "ms-auto text-xs whitespace-nowrap text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuSubTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  inset?: boolean
}) {
  return (
    <MenuSubTriggerPrimitive
      data-inset={inset || undefined}
      className={cn(
        "flex cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 not-data-highlighted:active:bg-accent not-data-highlighted:active:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[inset]:ps-8 pointer-coarse:min-h-11 pointer-coarse:py-3 data-open:bg-accent data-open:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon
        aria-hidden="true"
        className="ms-auto size-4 rtl:rotate-180"
      />
    </MenuSubTriggerPrimitive>
  )
}

function ContextMenuSubContent<Payload = unknown>({
  className,
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuSubContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <MenuSubContentPrimitive<Payload>
      sideOffset={sideOffset}
      className={cn(contentClassName, className)}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuItemIcon,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  createMenuController,
}
