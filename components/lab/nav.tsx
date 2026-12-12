"use client"

import * as React from "react"
import Link from "next/link"
import {
  BookOpenIcon,
  PanelsTopLeftIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  ArrowUpRightIcon,
} from "lucide-react"
import { screens } from "./screens/catalog"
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

const studies = screens.map(({ name, title }) => ({
  href: "/screens/" + name,
  title,
}))
const icons = new Map([
  ["/", <BookOpenIcon key="/" className="size-4" aria-hidden />],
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
        "flex min-h-8 scroll-mt-10 scroll-mb-16 items-center gap-2.5 rounded-md px-2 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset pointer-coarse:min-h-11",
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
              className="mx-3 flex h-16 items-center gap-2 rounded-sm px-2 text-lg tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <BrandMark className="h-7 w-auto" />
              brijr/ui
            </Link>
            <div className="px-3">
              <LabNavSearch />
            </div>
            <ul className="mx-3 flex flex-col border-b py-3">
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
            <div className="flex flex-col gap-3 px-3 pb-2">
              {groups.map((group, index) => (
                <div key={group.title}>
                  <p
                    id={`lab-nav-${index}`}
                    className="sticky top-0 bg-background px-2 py-3 text-xs text-muted-foreground"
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
            className="mx-3 mt-2 flex items-center justify-between border-t px-2 pt-3 pb-2 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:text-foreground"
          >
            By Bridger Tower{" "}
            <ArrowUpRightIcon
              className="size-3.5 rtl:-scale-x-100"
              aria-hidden
            />
          </a>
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
