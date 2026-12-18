import * as React from "react"
import {
  Menu,
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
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
  MenuTrigger as MenuTriggerPrimitive,
  createMenuController,
} from "@ui-sdk/react/menu"
import { Menubar as MenubarPrimitive } from "@ui-sdk/react/menubar"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"
import { cn } from "cn"

function Menubar({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenubarPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MenubarPrimitive
      className={cn(
        // It scrolls, so it clips the triggers' touch areas: on touch it is tall enough to hold them.
        "group/menubar flex h-10 max-w-full [scrollbar-width:none] items-center gap-1 overflow-x-auto overscroll-x-contain rounded-lg border bg-card p-1 shadow-(--elevation-control) data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch pointer-coarse:data-[orientation=horizontal]:h-11.5",
        className
      )}
      {...props}
    />
  )
}

/**
 * A menu that another one in the bar takes over closes with `submenu-switch`.
 * The bar holds `data-switching` from then until the new menu has opened, so
 * the switch shows at once instead of one menu fading out as the next grows in.
 */
function MenubarMenu({
  onOpenChange,
  onOpenChangeComplete,
  ...props
}: React.ComponentProps<typeof Menu>) {
  const bar = React.useRef<Element | null>(null)

  return (
    <Menu
      {...props}
      onOpenChange={(open, details) => {
        onOpenChange?.(open, details)
        const target = details.event?.target
        if (details.canceled || !(target instanceof Element)) {
          return
        }
        // The same event closes the old menu and opens the new one.
        const event = String(details.event?.timeStamp)
        bar.current = target.closest("[data-slot=menubar]")
        if (!open && details.reason === "submenu-switch") {
          bar.current?.setAttribute("data-switching", event)
        } else if (bar.current?.getAttribute("data-switching") !== event) {
          bar.current?.removeAttribute("data-switching")
        }
      }}
      onOpenChangeComplete={(open) => {
        onOpenChangeComplete?.(open)
        if (open) {
          bar.current?.removeAttribute("data-switching")
        }
      }}
    />
  )
}

const MenubarGroup = MenuGroup

const MenubarRadioGroup = MenuRadioGroup

const MenubarSub = MenuSub

const MenubarItemIcon = MenuItemIcon

function MenubarTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuTriggerPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MenuTriggerPrimitive
      className={cn(
        "relative flex shrink-0 items-center self-stretch rounded-sm px-2.5 py-1 text-sm whitespace-nowrap outline-none select-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent aria-disabled:pointer-events-none aria-disabled:opacity-50 pointer-coarse:min-w-11 pointer-coarse:group-data-[orientation=vertical]/menubar:min-h-11 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1 pointer-coarse:group-data-[orientation=vertical]/menubar:after:inset-y-0 data-open:bg-accent data-open:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

// A menu opened or closed from the keyboard skips the animation.
const contentClassName =
  "max-h-(--available-height) max-w-(--available-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl bg-popover p-1 wrap-anywhere text-popover-foreground shadow-(--elevation-popup) transition-[opacity,scale] duration-(--duration-popup) ease-(--easing-enter) outline-none data-ending-style:opacity-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:opacity-0 data-[modality=keyboard]:transition-none motion-safe:data-ending-style:scale-97 motion-safe:data-starting-style:scale-95 group-data-switching/menubar:data-ending-style:duration-0"

const indicatorItemClassName =
  "relative flex cursor-default items-center gap-2 rounded-lg py-1.5 ps-8 pe-2 text-sm outline-none select-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-highlighted:active:bg-accent not-data-highlighted:active:text-accent-foreground *:data-[slot=menu-shortcut]:ms-auto *:data-[slot=menu-shortcut]:text-xs *:data-[slot=menu-shortcut]:whitespace-nowrap *:data-[slot=menu-shortcut]:text-muted-foreground pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function MenubarContent<Payload = unknown>({
  className,
  align = "start",
  sideOffset = 6,
  ...props
}: Omit<
  React.ComponentProps<typeof MenuContentPrimitive<Payload>>,
  "className"
> & {
  className?: string
}) {
  return (
    <MenuContentPrimitive<Payload>
      align={align}
      sideOffset={sideOffset}
      className={cn(
        contentClassName,
        // A menu that takes over from another shows from its first frame.
        "min-w-[min(--spacing(48),var(--available-width))] group-data-switching/menubar:duration-0 group-data-switching/menubar:data-starting-style:opacity-100 group-data-switching/menubar:motion-safe:data-starting-style:scale-100",
        className
      )}
      {...props}
    />
  )
}

function MenubarItem({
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

function MenubarCheckboxItem({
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

function MenubarRadioItem({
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

function MenubarLabel({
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
      "data-slot": "menubar-label",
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

function MenubarGroupLabel({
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

function MenubarSeparator({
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

function MenubarShortcut({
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

function MenubarSubTrigger({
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

function MenubarSubContent<Payload = unknown>({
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
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarItemIcon,
  MenubarSeparator,
  MenubarLabel,
  MenubarGroupLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
  createMenuController,
}
