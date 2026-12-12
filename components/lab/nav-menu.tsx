"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, SearchIcon, ArrowUpRightIcon } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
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
  const sections = [{ title: "Library", items: pages }, ...groups]
  const category = groups.find((g) =>
    g.items.some((item) => item.href === pathname)
  )
  const current = sections
    .flatMap((g) => g.items)
    .find((item) => item.href === pathname)
  const listing =
    tab === "Pages"
      ? sections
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
        className="flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-base tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <BrandMark className="h-6 w-auto" />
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
                document.querySelectorAll<HTMLElement>("main section[id]"),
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
          if (location.hash !== "#pin")
            history.pushState(null, "", target.current)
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
                    className="sticky top-0 z-1 border-b bg-overlay py-2 text-xs text-muted-foreground"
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
            </nav>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
