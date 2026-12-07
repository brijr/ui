"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { DialogController } from "@ui-sdk/react/dialog"
import { ChevronDownIcon, SearchIcon } from "lucide-react"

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
import { cn } from "@/lib/utils"

import { BrandMark } from "./brand-mark"
import type { LabNavGroup, LabNavItem } from "./nav"
import s from "./page.module.css"

/** Below 1024px: a bar with search and a drawer that lists every page. */
export function LabNavBar({
  pages,
  groups,
  palette,
}: {
  pages: LabNavItem[]
  groups: LabNavGroup[]
  palette: DialogController
}) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const sections = [{ title: "Pages", items: pages }, ...groups]
  const current = sections
    .flatMap((section) => section.items)
    .find((item) => item.href === pathname)

  // Open on the current page. Only the list scrolls, so the drawer stays put.
  React.useEffect(() => {
    const body = bodyRef.current
    const link = body?.querySelector('[aria-current="page"]')
    if (!open || !body || !link) return
    const top =
      link.getBoundingClientRect().top - body.getBoundingClientRect().top
    body.scrollTop += top - body.clientHeight / 3
  }, [open])

  return (
    <div
      className={cn(
        s.mobileHeader,
        "sticky top-0 z-10 flex items-center gap-2 bg-muted lg:hidden"
      )}
    >
      <Link
        href="/"
        prefetch={false}
        className="relative me-auto flex items-center gap-2 rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
      >
        <BrandMark className="h-4 w-auto" />
        brijr/ui
      </Link>
      <DialogTrigger
        controller={palette}
        aria-label="Search pages"
        render={<Button variant="ghost" size="icon-sm" />}
      >
        <SearchIcon />
      </DialogTrigger>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger
          render={
            <Button variant="outline" size="sm" className="min-w-0 shrink" />
          }
        >
          <span className="sr-only">Menu, current page: </span>
          <span className="truncate">{current?.title ?? "Go to page"}</span>
          <ChevronDownIcon data-icon="inline-end" />
        </DrawerTrigger>
        <DrawerContent initialFocus="content">
          <DrawerHeader>
            <DrawerTitle>Go to a page</DrawerTitle>
          </DrawerHeader>
          <DrawerBody ref={bodyRef}>
            <nav aria-label="Lab pages" className="flex flex-col gap-4 pb-6">
              {sections.map((section, index) => (
                <div key={section.title}>
                  <p
                    id={`lab-menu-${index}`}
                    className="sticky top-0 z-1 bg-popover py-2 font-mono text-xs text-muted-foreground"
                  >
                    {section.title}
                  </p>
                  <ul
                    aria-labelledby={`lab-menu-${index}`}
                    className="-mx-2 grid grid-cols-2 gap-x-2"
                  >
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          prefetch={false}
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex min-h-11 scroll-mt-10 items-center rounded-md px-2 py-1 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                            pathname === item.href
                              ? "bg-muted font-medium"
                              : "hover:bg-muted/50 active:bg-muted"
                          )}
                        >
                          {item.title}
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
