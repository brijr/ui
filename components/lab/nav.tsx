"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { createDialogController, Dialog } from "@/components/ui/dialog"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

import { BrandMark } from "./brand-mark"
import { LabNavBar } from "./nav-menu"
import { LabNavPalette, LabNavSearch } from "./nav-palette"
import { usePressReady } from "./use-press-ready"

export type LabNavItem = { href: string; title: string }
export type LabNavGroup = { title: string; items: LabNavItem[] }

function RailLink({ item, current }: { item: LabNavItem; current: boolean }) {
  return (
    <Link
      href={item.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={cn(
        "block scroll-mt-9 scroll-mb-16 rounded-sm px-2 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        current
          ? "bg-card text-foreground"
          : "text-muted-foreground hover:bg-card/60 hover:text-foreground active:bg-card/60 active:text-foreground"
      )}
    >
      {item.title}
    </Link>
  )
}

/**
 * Lab navigation. From 1024px it is a panel that floats beside the page; below
 * that it is a bar across the top with a drawer. It is deliberately not on the
 * page's grid: a muted block with no border or shadow, so it reads as lab
 * chrome and not as part of the kit being shown.
 */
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
  React.useEffect(() => {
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
  if (pathname === "/screens" || pathname.startsWith("/screens/")) return null

  return (
    <Dialog controller={palette}>
      <LabNavBar pages={pages} groups={groups} />

      <nav
        data-lab-press="nav"
        aria-label="Lab pages"
        className="sticky top-0 hidden h-svh w-56 shrink-0 py-2 ps-2 lg:block"
      >
        <div className="flex h-full flex-col rounded-xl bg-muted pb-2">
          <div>
            <Link
              href="/"
              prefetch={false}
              className="mx-2 mt-3 mb-1 flex items-center gap-2 rounded-sm px-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <BrandMark className="h-4 w-auto" />
              brijr/ui
            </Link>
            <div className="px-2 pt-2">
              <LabNavSearch />
            </div>
            <ul className="flex flex-col p-2">
              {pages.map((item) => (
                <li key={item.href}>
                  <RailLink item={item} current={pathname === item.href} />
                </li>
              ))}
            </ul>
          </div>
          <ScrollArea
            viewportRef={viewportRef}
            role="group"
            aria-label="Components"
            className="min-h-0 flex-1"
            scrollbar={<ScrollBar className="data-vertical:w-2" />}
          >
            <div className="flex flex-col gap-3 px-2 pb-2">
              {groups.map((group, index) => (
                <div key={group.title}>
                  <p
                    id={`lab-nav-${index}`}
                    className="sticky top-0 bg-muted px-2 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {group.title}
                  </p>
                  <ul
                    aria-labelledby={`lab-nav-${index}`}
                    className="flex flex-col"
                  >
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <RailLink
                          item={item}
                          current={pathname === item.href}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollArea>
          <a
            href="https://bridger.to"
            className="mx-2 mt-2 rounded-sm px-2 py-1 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:text-foreground"
          >
            By Bridger Tower
          </a>
        </div>
      </nav>
      <LabNavPalette pages={pages} groups={groups} controller={palette} />
    </Dialog>
  )
}
