"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { MenuIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  createSheetController,
} from "@/components/ui/sheet"

/** Closes the menu because a link inside it was chosen. */
const MobileNavContext = React.createContext<((event: Event) => void) | null>(
  null
)

/**
 * A sheet of the site's links for small screens. It closes when a link is
 * chosen, and when the screen grows to `breakpoint`, where the full nav
 * takes over.
 */
function MobileNav({
  side = "end",
  breakpoint = "(min-width: 768px)",
  controller: controllerProp,
  ...props
}: React.ComponentProps<typeof Sheet> & {
  /** A media query. While it matches, the menu closes. `null` keeps it open at any width. */
  breakpoint?: string | null
}) {
  const [ownController] = React.useState(() => createSheetController())
  const controller = controllerProp ?? ownController

  React.useEffect(() => {
    if (!breakpoint) return
    const query = window.matchMedia(breakpoint)
    const close = () => {
      if (query.matches) controller.close()
    }
    close()
    query.addEventListener("change", close)
    return () => query.removeEventListener("change", close)
  }, [breakpoint, controller])

  const closeFromLink = React.useCallback(
    (event: Event) => controller.close({ reason: "close-press", event }),
    [controller]
  )

  return (
    <MobileNavContext.Provider value={closeFromLink}>
      <Sheet side={side} controller={controller} {...props} />
    </MobileNavContext.Provider>
  )
}

/** The menu button. With no children it shows the menu icon, named by `label`. */
function MobileNavTrigger({
  className,
  label = "Menu",
  variant = "ghost",
  size = "icon",
  render,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SheetTrigger>, "className"> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & {
    className?: string
    /** The icon button's accessible name. */
    label?: string
  }) {
  return (
    <SheetTrigger
      aria-label={children == null ? label : undefined}
      render={
        render ?? <Button variant={variant} size={size} className={className} />
      }
      className={render ? className : undefined}
      {...props}
    >
      {children ?? <MenuIcon aria-hidden="true" />}
    </SheetTrigger>
  )
}

/**
 * The sheet. Any link chosen inside it closes it, so a router's soft
 * navigation doesn't leave it open. Its title names the menu for screen
 * readers and is hidden; pass `title={<MobileNavTitle>…</MobileNavTitle>}` to
 * show one, or `null` to place your own.
 */
function MobileNavContent({
  className,
  children,
  title = <MobileNavTitle className="sr-only" />,
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof SheetContent>, "children" | "title"> & {
  children?: React.ReactNode
  /** The sheet's title. It sits in the top row, beside the close button. */
  title?: React.ReactElement | null
}) {
  const closeFromLink = React.useContext(MobileNavContext)

  return (
    <SheetContent
      className={cn("gap-0", className)}
      onClick={(event) => {
        onClick?.(event)
        // Routers call preventDefault() to navigate in place, so it can't mean "stay open" here.
        const link =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>("a[href]")
            : null
        if (
          !link ||
          !event.currentTarget.contains(link) ||
          link.getAttribute("aria-disabled") === "true" ||
          (link.target !== "" && link.target !== "_self") ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return
        }
        closeFromLink?.(event.nativeEvent)
      }}
      {...props}
    >
      <div
        data-slot="mobile-nav-header"
        className="flex min-h-14 shrink-0 items-center py-3 ps-6 pe-14"
      >
        {title}
      </div>
      <nav
        data-slot="mobile-nav-body"
        className="flex flex-1 flex-col gap-0.5 px-3 pb-6"
      >
        {children}
      </nav>
    </SheetContent>
  )
}

function MobileNavTitle({
  className,
  children = "Navigation",
  ...props
}: React.ComponentProps<typeof SheetTitle>) {
  return (
    <SheetTitle className={cn("min-w-0", className)} {...props}>
      {children}
    </SheetTitle>
  )
}

/** A run of links under a `MobileNavLabel`. */
function MobileNavGroup({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "mobile-nav-group",
      className: cn("flex flex-col gap-0.5 not-first:mt-5", className),
      ...props,
    },
    render
  )
}

/** A group's label. A heading under the sheet's title; change it with `render`. */
function MobileNavLabel({
  className,
  render,
  ...props
}: Omit<PartProps<"h3">, "className"> & { className?: string }) {
  return renderElement(
    "h3",
    {
      "data-slot": "mobile-nav-label",
      className: cn(
        "px-3 pb-1 text-sm text-pretty wrap-break-word text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

/**
 * A row in the menu. Pass your router's link as `render`, and
 * `aria-current="page"` on the page you're on.
 */
function MobileNavLink({
  className,
  render,
  ...props
}: Omit<PartProps<"a">, "className"> & { className?: string }) {
  return renderElement(
    "a",
    {
      "data-slot": "mobile-nav-link",
      // One line sits centered in the 44px row; a label that wraps keeps its
      // icon on the first line.
      className: cn(
        "flex min-h-11 items-start gap-3 rounded-lg px-3 py-2.5 text-start text-base text-pretty wrap-anywhere transition-[color,background-color] duration-(--duration-state) ease-(--easing-state) outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-[current=page]:bg-muted forced-colors:aria-[current=page]:bg-[Highlight] forced-colors:aria-[current=page]:text-[HighlightText] forced-colors:aria-[current=page]:outline-[HighlightText]! forced-colors:aria-[current=page]:forced-color-adjust-none [&_svg]:pointer-events-none [&_svg]:mt-[calc((1lh-1rem)/2)] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

/** Actions under the links, like a sign-in or a call to action, held to the bottom. */
function MobileNavFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "mobile-nav-footer",
      className: cn("mt-auto flex flex-col gap-2 pt-6", className),
      ...props,
    },
    render
  )
}

export {
  MobileNav,
  MobileNavTrigger,
  MobileNavContent,
  MobileNavTitle,
  MobileNavGroup,
  MobileNavLabel,
  MobileNavLink,
  MobileNavFooter,
}
