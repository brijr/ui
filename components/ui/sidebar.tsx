"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { PanelLeftIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

const mobileQuery = "(max-width: 767.98px)"

function useMobileQuery() {
  return React.useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(mobileQuery)
      media.addEventListener("change", onChange)
      return () => media.removeEventListener("change", onChange)
    },
    () => window.matchMedia(mobileQuery).matches,
    () => false
  )
}

type SidebarContextValue = {
  /** Whether the sidebar is expanded beside the page. */
  open: boolean
  setOpen: (open: boolean) => void
  /** Whether the sheet is open, when the sidebar is a sheet. */
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  /** Whether the sidebar shows as a sheet. */
  isMobile: boolean
  /** Expands or collapses the sidebar, or opens or closes the sheet. */
  toggle: () => void
}

const SidebarContext = React.createContext<
  (SidebarContextValue & { followsWindow: boolean }) | null
>(null)

function useSidebarContext() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("Sidebar parts must be inside a SidebarProvider.")
  }
  return context
}

function useSidebar(): SidebarContextValue {
  const { open, setOpen, openMobile, setOpenMobile, isMobile, toggle } =
    useSidebarContext()
  return { open, setOpen, openMobile, setOpenMobile, isMobile, toggle }
}

function SidebarProvider({
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  mobile,
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  /** Whether the sidebar is expanded. Pass it to control the sidebar. */
  open?: boolean
  /** Whether the sidebar is expanded at first, when uncontrolled. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** `true` always shows the sidebar as a sheet, `false` never. By default it is a sheet below 768px. */
  mobile?: boolean
}) {
  const narrow = useMobileQuery()
  const isMobile = mobile ?? narrow
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)
  const [openMobile, setOpenMobile] = React.useState(false)
  const open = openProp ?? ownOpen

  const latest = React.useRef({ open, onOpenChange })
  React.useLayoutEffect(() => {
    latest.current = { open, onOpenChange }
  })

  const setOpen = React.useCallback((next: boolean) => {
    if (next === latest.current.open) return
    setOwnOpen(next)
    latest.current.onOpenChange?.(next)
  }, [])

  const toggle = React.useCallback(() => {
    if (isMobile) setOpenMobile((current) => !current)
    else setOpen(!latest.current.open)
  }, [isMobile, setOpen])

  // A sheet left open would cover the page once the window widens.
  if (!isMobile && openMobile) setOpenMobile(false)

  const context = React.useMemo(
    () => ({
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggle,
      followsWindow: mobile === undefined,
    }),
    [open, setOpen, openMobile, isMobile, toggle, mobile]
  )

  return (
    <SidebarContext.Provider value={context}>
      {renderElement(
        "div",
        {
          "data-slot": "sidebar-wrapper",
          "data-state": open ? "expanded" : "collapsed",
          className: cn(
            "group/sidebar-wrapper flex min-h-svh w-full [--sidebar-width-icon:3rem] [--sidebar-width:16rem]",
            className
          ),
          ...props,
        },
        render
      )}
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  collapsible = "offcanvas",
  label = "Sidebar",
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
  /** The edge it sits on. It follows the page's direction, so `left` is on the right in right-to-left text. */
  side?: "left" | "right"
  /** What collapsing does: slide the sidebar away, or narrow it to its icons. */
  collapsible?: "offcanvas" | "icon"
  /** The sheet's accessible name, when the sidebar is a sheet. */
  label?: string
}) {
  const { open, openMobile, setOpenMobile, isMobile, followsWindow } =
    useSidebarContext()

  if (isMobile) {
    return (
      <Sheet
        // Like the sidebar, the sheet follows the page's direction.
        side={side === "left" ? "start" : "end"}
        open={openMobile}
        onOpenChange={(next) => setOpenMobile(next)}
      >
        <SheetContent className="gap-0 bg-sidebar text-sidebar-foreground">
          <SheetTitle className="sr-only">{label}</SheetTitle>
          {renderElement(
            "div",
            {
              "data-slot": "sidebar",
              "data-mobile": "",
              "data-side": side,
              "data-state": "expanded",
              className: cn(
                "group/sidebar flex min-h-0 flex-1 flex-col",
                className
              ),
              ...props,
              children,
            },
            render
          )}
        </SheetContent>
      </Sheet>
    )
  }

  const collapsed = !open
  return renderElement(
    "div",
    {
      "data-slot": "sidebar",
      "data-side": side,
      "data-state": collapsed ? "collapsed" : "expanded",
      "data-collapsible": collapsed ? collapsible : undefined,
      className: cn(
        // Clip rather than hide the overflow, so the panel inside stays sticky.
        // The panel is pinned to the edge facing the page and slides out past the other.
        // On a phone turned sideways the window's edge can be under the notch:
        // --sidebar-edge is the safe-area inset on the side it sits on, and
        // the panel grows by it so its items stay clear and its fill reaches the edge.
        "group/sidebar flex w-[calc(var(--sidebar-width)+var(--sidebar-edge,0px))] shrink-0 overflow-clip text-sidebar-foreground duration-(--duration-layout) ease-(--easing-move) data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+var(--sidebar-edge,0px))] data-[collapsible=offcanvas]:w-0 data-[side=left]:justify-end data-[side=right]:order-last motion-safe:transition-[width] data-[side=left]:ltr:[--sidebar-edge:env(safe-area-inset-left)] data-[side=right]:ltr:[--sidebar-edge:env(safe-area-inset-right)] data-[side=left]:rtl:[--sidebar-edge:env(safe-area-inset-right)] data-[side=right]:rtl:[--sidebar-edge:env(safe-area-inset-left)]",
        followsWindow && "max-md:hidden",
        className
      ),
      ...props,
      children: (
        <div
          data-slot="sidebar-panel"
          inert={collapsed && collapsible === "offcanvas"}
          className="sticky top-0 flex h-svh max-h-full w-[calc(var(--sidebar-width)+var(--sidebar-edge,0px))] shrink-0 flex-col border-sidebar-border bg-sidebar pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] duration-(--duration-layout) ease-(--easing-move) group-data-[collapsible=icon]/sidebar:w-[calc(var(--sidebar-width-icon)+var(--sidebar-edge,0px))] group-data-[side=left]/sidebar:border-e group-data-[side=left]/sidebar:ps-(--sidebar-edge) group-data-[side=right]/sidebar:border-s group-data-[side=right]/sidebar:pe-(--sidebar-edge) motion-safe:transition-[width]"
        >
          {children}
        </div>
      ),
    },
    render
  )
}

function SidebarTrigger({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { open, openMobile, isMobile, toggle } = useSidebarContext()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      // Ghost buttons fill while expanded; this one is expanded most of the time.
      className={cn("aria-expanded:not-hover:bg-transparent", className)}
      aria-label="Toggle sidebar"
      aria-expanded={isMobile ? openMobile : open}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (!event.defaultPrevented) toggle()
      }}
      {...props}
    >
      {children ?? (
        <PanelLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      )}
    </Button>
  )
}

/** The page beside the sidebar. Renders a `main`; pass `render={<div />}` when the page already has one. */
function SidebarInset({
  className,
  render,
  ...props
}: Omit<PartProps<"main">, "className"> & { className?: string }) {
  return renderElement(
    "main",
    {
      "data-slot": "sidebar-inset",
      className: cn(
        "relative flex min-w-0 flex-1 flex-col bg-background",
        className
      ),
      ...props,
    },
    render
  )
}

function SidebarHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sidebar-header",
      // In the sheet, clear the close button.
      className: cn(
        "flex flex-col gap-2 p-2 group-data-[mobile]/sidebar:pe-12",
        className
      ),
      ...props,
    },
    render
  )
}

function SidebarFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sidebar-footer",
      className: cn("flex flex-col gap-2 p-2", className),
      ...props,
    },
    render
  )
}

/** The part between the header and footer. It scrolls when the groups are taller than the sidebar. */
function SidebarContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollArea>) {
  return (
    <ScrollArea
      data-slot="sidebar-content"
      className={cn("min-h-0 flex-1", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col">{children}</div>
    </ScrollArea>
  )
}

function SidebarGroup({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sidebar-group",
      className: cn("relative flex w-full min-w-0 flex-col p-2", className),
      ...props,
    },
    render
  )
}

/**
 * A group's heading. To fold the group, render it through a
 * `CollapsibleTrigger` and end it with a chevron, which turns as it opens.
 */
function SidebarGroupLabel({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "sidebar-group-label",
      // Text goes in a span so a long label truncates and leaves the chevron in view.
      children:
        typeof children === "function"
          ? children
          : React.Children.map(children, (child) =>
              typeof child === "string" || typeof child === "number" ? (
                <span className="min-w-0 truncate">{child}</span>
              ) : (
                child
              )
            ),
      className: cn(
        "relative flex h-8 w-full min-w-0 shrink-0 items-center gap-2 rounded-md px-2 text-start text-xs whitespace-nowrap text-sidebar-foreground/70 transition-[opacity,visibility] duration-(--duration-state) ease-(--easing-state) outline-none group-data-[collapsible=icon]/sidebar:invisible group-data-[collapsible=icon]/sidebar:-mt-8 group-data-[collapsible=icon]/sidebar:opacity-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset motion-safe:transition-[margin,opacity,visibility] motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-move) [button]:hover:bg-sidebar-accent [button]:hover:text-sidebar-accent-foreground [button]:active:bg-sidebar-accent [button]:active:text-sidebar-accent-foreground [button]:pointer-coarse:h-11 [&>svg]:size-4 [&>svg]:shrink-0 aria-expanded:[&>svg:last-child]:rotate-90 rtl:aria-[expanded=false]:[&>svg:last-child]:rotate-180 [&[aria-expanded]>svg:last-child]:ms-auto [&[aria-expanded]>svg:last-child]:duration-(--duration-layout) [&[aria-expanded]>svg:last-child]:ease-(--easing-move) motion-safe:[&[aria-expanded]>svg:last-child]:transition-[rotate]",
        className
      ),
      ...props,
    },
    render
  )
}

function SidebarMenu({
  className,
  render,
  ...props
}: Omit<PartProps<"ul">, "className"> & { className?: string }) {
  return renderElement(
    "ul",
    {
      "data-slot": "sidebar-menu",
      className: cn("flex w-full min-w-0 flex-col gap-1", className),
      ...props,
    },
    render
  )
}

function SidebarMenuItem({
  className,
  render,
  ...props
}: Omit<PartProps<"li">, "className"> & { className?: string }) {
  return renderElement(
    "li",
    {
      "data-slot": "sidebar-menu-item",
      className: cn("relative", className),
      ...props,
    },
    render
  )
}

const menuButtonSizes = {
  default: "h-8 text-sm pointer-coarse:h-11",
  sm: "h-7 text-xs pointer-coarse:h-11",
  lg: "h-12 text-sm group-data-[collapsible=icon]/sidebar:h-8 group-data-[collapsible=icon]/sidebar:p-0",
}

/**
 * A row in a sidebar menu: a button, or a link through `render`. `isActive`
 * marks the current page with `aria-current="page"`. Start it with an icon,
 * which is all that shows when the sidebar is narrowed to icons.
 */
function SidebarMenuButton({
  className,
  isActive = false,
  size = "default",
  render,
  ...props
}: Omit<PartProps<"button">, "className"> & {
  className?: string
  /** Marks the row as the current page. */
  isActive?: boolean
  size?: keyof typeof menuButtonSizes
}) {
  return renderElement(
    "button",
    {
      "data-slot": "sidebar-menu-button",
      "data-size": size,
      "data-active": isActive || undefined,
      "aria-current": isActive ? "page" : undefined,
      type: render ? undefined : "button",
      // The ring is inset: the scrolling content and a folding group clip
      // anything drawn outside the row.
      className: cn(
        "flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-md p-2 text-start text-sidebar-foreground outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground forced-colors:data-active:bg-[color:Highlight] forced-colors:data-active:text-[color:HighlightText] forced-colors:data-active:outline-[color:HighlightText]! forced-colors:data-active:forced-color-adjust-none [&>span]:truncate [&>span]:transition-opacity [&>span]:duration-(--duration-state) [&>span]:ease-(--easing-state) group-data-[collapsible=icon]/sidebar:[&>span]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
        menuButtonSizes[size],
        className
      ),
      ...props,
    },
    render
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
}
