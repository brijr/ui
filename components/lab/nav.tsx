"use client"

import * as React from "react"
import Link from "next/link"
import {
  BookOpenIcon,
  PanelsTopLeftIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  ArrowUpRightIcon,
  RulerIcon,
} from "lucide-react"
import { screens } from "./screens/catalog"
import { usePathname } from "next/navigation"

import { ThemeToggle } from "@/components/theme-toggle"
import { createDialogController, Dialog } from "@/components/ui/dialog"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

import { BrandMark } from "./brand-mark"
import { LabNavBar, ComponentGroups } from "./nav-menu"
import { LabNavPalette, LabNavSearch } from "./nav-palette"
import { usePressReady } from "./use-press-ready"

export type LabNavItem = { href: string; title: string }
export type LabNavGroup = { title: string; items: LabNavItem[] }

const studies = screens.map(({ name, title }) => ({
  href: "/screens/" + name,
  title,
}))
const icons = new Map([
  ["/", <BookOpenIcon key="/" className="size-4" aria-hidden />],
  [
    "/foundations",
    <RulerIcon key="/foundations" className="size-4" aria-hidden />,
  ],
  [
    "/screens",
    <PanelsTopLeftIcon key="/screens" className="size-4" aria-hidden />,
  ],
  [
    "/examples",
    <LayoutGridIcon key="/examples" className="size-4" aria-hidden />,
  ],
  [
    "/lab/chat",
    <MessageCircleIcon key="/lab/chat" className="size-4" aria-hidden />,
  ],
])

function RailLink({ item, current }: { item: LabNavItem; current: boolean }) {
  return (
    <Link
      href={item.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={cn(
        "flex min-h-8 scroll-mt-10 scroll-mb-4 items-center gap-2.5 rounded-md py-1 ps-2.75 pe-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset pointer-coarse:min-h-11",
        current
          ? "bg-accent text-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground active:bg-muted active:text-foreground"
      )}
    >
      {icons.get(item.href)}
      {item.title}
    </Link>
  )
}

export function LabNav({
  pages,
  groups,
}: {
  pages: LabNavItem[]
  groups: LabNavGroup[]
}) {
  usePressReady("nav")
  const pathname = usePathname()
  const [palette] = React.useState(() => createDialogController())
  const viewportRef = React.useRef<HTMLDivElement>(null)

  // Keep the open page's link in view when the list is taller than the window.
  React.useLayoutEffect(() => {
    const viewport = viewportRef.current
    const current = viewport?.querySelector('[aria-current="page"]')
    if (!viewport || !current || !viewport.clientHeight) return

    // scrollIntoView can also scroll the document past the page heading.
    const rail = viewport.getBoundingClientRect()
    const link = current.getBoundingClientRect()
    const style = getComputedStyle(current)
    const top = link.top - parseFloat(style.scrollMarginTop) - rail.top
    const bottom =
      link.bottom + parseFloat(style.scrollMarginBottom) - rail.bottom
    if (top < 0) viewport.scrollTop += top
    else if (bottom > 0) viewport.scrollTop += bottom
  }, [pathname])

  // Full-width references provide their own navigation.
  if (pathname.startsWith("/screens/")) return null

  return (
    <Dialog controller={palette}>
      <LabNavBar pages={pages} groups={groups} studies={studies} />

      <nav
        data-lab-press="nav"
        aria-label="Lab pages"
        className="sticky top-0 hidden h-dvh w-56 shrink-0 border-e lg:block"
      >
        <div className="flex h-full flex-col pb-2">
          <div>
            <Link
              href="/"
              prefetch={false}
              className="mx-3 flex h-16 items-center gap-2 rounded-sm px-2 text-base tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <BrandMark className="h-5 w-auto" />
              brijr/ui
            </Link>
            <div className="px-3">
              <LabNavSearch />
            </div>
          </div>
          <ScrollArea
            viewportRef={viewportRef}
            className="min-h-0 flex-1"
            scrollbar={<ScrollBar className="data-vertical:w-2" />}
          >
            <ul className="mx-3 flex flex-col pt-4 pb-5">
              {pages.map((item) => (
                <li key={item.href}>
                  <RailLink item={item} current={pathname === item.href} />
                </li>
              ))}
            </ul>
            <div className="px-3 pb-2">
              <p className="px-2 pb-2 text-sm text-muted-foreground">
                Components
              </p>
              <ComponentGroups groups={groups} pathname={pathname} />
            </div>
          </ScrollArea>
          <div className="mx-3 flex items-center justify-between gap-2 pt-2">
            <a
              href="https://bridger.to"
              className="flex min-h-11 items-center gap-1.5 rounded-sm px-2 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              By Bridger Tower
              <ArrowUpRightIcon
                className="size-3.5 rtl:-scale-x-100"
                aria-hidden
              />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </nav>
      <LabNavPalette
        pages={pages}
        groups={[{ title: "Screens", items: studies }, ...groups]}
        controller={palette}
      />
    </Dialog>
  )
}
