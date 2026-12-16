"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronRightIcon,
  MenuIcon,
  SearchIcon,
  ArrowUpRightIcon,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { DialogTrigger } from "@/components/ui/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { BrandMark } from "./brand-mark"
import type { LabNavGroup, LabNavItem } from "./nav"
import s from "./page.module.css"

export function LabNavBar({
  pages,
  groups,
  studies,
}: {
  pages: LabNavItem[]
  groups: LabNavGroup[]
  studies: LabNavItem[]
}) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [tab, setTab] = React.useState("Pages")
  const [headings, setHeadings] = React.useState<LabNavItem[]>([])
  const body = React.useRef<HTMLDivElement>(null)
  const target = React.useRef("")
  const library = { title: "Library", items: pages }
  const category = groups.find((g) =>
    g.items.some((item) => item.href === pathname)
  )
  const current = [library, ...groups]
    .flatMap((g) => g.items)
    .find((item) => item.href === pathname)
  const listing =
    tab === "Pages"
      ? [library]
      : tab === "Screens"
        ? [{ title: "Screen studies", items: studies }]
        : [{ title: current?.title, items: headings }]

  React.useLayoutEffect(() => {
    if (!open || !body.current) return
    const link = body.current.querySelector<HTMLElement>(
      '[aria-current="page"]'
    )
    const scroll = body.current
    scroll.scrollTop = link
      ? scroll.scrollTop +
        link.getBoundingClientRect().top -
        scroll.getBoundingClientRect().top -
        scroll.clientHeight / 3
      : 0
  }, [open, tab])
  return (
    <div
      data-lab-press="nav"
      className={
        s.mobileHeader +
        " sticky top-0 z-10 flex items-center gap-3 border-b bg-background lg:hidden"
      }
    >
      <Link
        href="/"
        prefetch={false}
        className="flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-sm tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <BrandMark className="h-5 w-auto" />
        brijr/ui
      </Link>
      <span className="me-auto truncate text-sm text-muted-foreground">
        {category?.title}
      </span>
      <DialogTrigger
        aria-label="Search pages"
        render={<Button variant="ghost" size="icon-sm" />}
      >
        <SearchIcon />
      </DialogTrigger>
      <ThemeToggle />
      <Drawer
        open={open}
        onOpenChange={(next) => {
          if (next) {
            target.current = ""
            setTab("Pages")
            setHeadings(
              Array.from(
                document.querySelectorAll<HTMLElement>(
                  "main section[id]:not(section section)"
                ),
                (node) => ({
                  title: node.querySelector("h2")?.textContent || node.id,
                  href: "#" + node.id,
                })
              )
            )
          }
          setOpen(next)
        }}
        onOpenChangeComplete={(visible) => {
          if (visible || !target.current) return
          const section = document.getElementById(target.current.slice(1))
          if (!section) return
          if (location.hash !== "#pin" && location.hash !== target.current) {
            history.pushState(null, "", target.current)
            window.dispatchEvent(new HashChangeEvent("hashchange"))
          }
          section.tabIndex = -1
          section.focus({ preventScroll: true })
          section.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          })
          target.current = ""
        }}
      >
        <DrawerTrigger
          aria-label={"Menu, current page: " + (current?.title ?? "Library")}
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <MenuIcon />
        </DrawerTrigger>
        <DrawerContent initialFocus="content" showCloseButton>
          <DrawerHeader>
            <DrawerTitle>Browse brijr/ui</DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-3">
            <SegmentedControl
              value={tab}
              aria-label="Navigation"
              onValueChange={(v) => v && setTab(v)}
            >
              {[
                "Pages",
                "Screens",
                ...(headings.length ? ["Sections"] : []),
              ].map((label) => (
                <SegmentedControlItem value={label} key={label}>
                  {label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <DrawerBody ref={body} className="h-96 flex-auto">
            <nav aria-label="Lab pages" className="flex flex-col gap-4 pb-5">
              {listing.map((group, index) => (
                <div key={group.title}>
                  <p
                    id={"lab-menu-" + index}
                    className="sticky top-0 z-1 bg-overlay py-2 text-xs text-muted-foreground"
                  >
                    {group.title}
                  </p>
                  <ul
                    aria-labelledby={"lab-menu-" + index}
                    className={
                      tab === "Screens"
                        ? "divide-y"
                        : "-mx-2 grid grid-cols-2 gap-x-2"
                    }
                  >
                    {group.items.map((item, i) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          prefetch={false}
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                          onClick={(event) => {
                            if (tab === "Sections") {
                              event.preventDefault()
                              target.current = item.href
                            }
                            setOpen(false)
                          }}
                          className="flex min-h-11 items-center gap-3 rounded-md px-2 py-1 text-sm outline-none hover:bg-muted focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50 active:bg-muted aria-[current=page]:bg-muted"
                        >
                          {tab === "Screens" && (
                            <span className="font-mono text-xs text-muted-foreground">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          )}
                          {item.title}
                          {tab === "Screens" && (
                            <ArrowUpRightIcon className="ms-auto size-4 rtl:-scale-x-100" />
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {tab === "Pages" && (
                <div className="-mx-2">
                  <p className="px-2 py-2 text-xs text-muted-foreground">
                    Components
                  </p>
                  <ComponentGroups
                    pathname={pathname}
                    groups={groups}
                    onNavigate={() => setOpen(false)}
                  />
                </div>
              )}
            </nav>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

/** Open the active category on first paint and on route changes. */
export function ComponentGroups({
  groups,
  pathname,
  onNavigate,
}: {
  groups: LabNavGroup[]
  pathname: string
  onNavigate?: () => void
}) {
  return (
    <>
      {groups.map((group) => {
        const active = group.items.some((item) => item.href === pathname)
        return (
          <Collapsible
            key={group.title + (active ? pathname : "")}
            defaultOpen={active}
          >
            {/* Like the home page shelves, a full-width row presses with its
                fill alone instead of Button's 97% scale. */}
            <CollapsibleTrigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  className="group/section w-full justify-between active:scale-none! pointer-coarse:min-h-11 pointer-coarse:after:inset-y-0"
                />
              }
            >
              {group.title}
              <ChevronRightIcon
                aria-hidden
                className="size-3.5 text-muted-foreground group-aria-expanded/section:rotate-90 motion-safe:transition-transform motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-move) rtl:-scale-x-100 rtl:group-aria-expanded/section:-rotate-90"
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ul
                aria-label={group.title}
                className={
                  onNavigate
                    ? "grid grid-cols-2 gap-x-2 py-1"
                    : "ms-2.5 flex flex-col gap-px border-s py-1 ps-2"
                }
              >
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={onNavigate}
                      className="flex min-h-8 scroll-mt-10 scroll-mb-4 items-center rounded-md px-2 py-1 text-sm text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50 active:bg-muted aria-[current=page]:bg-accent aria-[current=page]:text-foreground pointer-coarse:min-h-11"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </>
  )
}
