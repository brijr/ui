"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { cn } from "@/lib/utils"

export type LabNavItem = { href: string; title: string }
export type LabNavGroup = { title: string; items: LabNavItem[] }

const OVERVIEW: LabNavItem = { href: "/", title: "Overview" }

function RailLink({ item, current }: { item: LabNavItem; current: boolean }) {
  return (
    <Link
      href={item.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={cn(
        "block rounded-sm px-2 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        current
          ? "bg-background font-medium text-foreground"
          : "text-muted-foreground hover:bg-background/60 hover:text-foreground"
      )}
    >
      {item.title}
    </Link>
  )
}

/**
 * Lab navigation. From 1024px it is a panel that floats beside the page; below
 * that it is a bar across the top with a picker. It is deliberately not on the
 * page's grid: a muted block with no border or shadow, so it reads as lab
 * chrome and not as part of the kit being shown.
 */
export function LabNav({ groups }: { groups: LabNavGroup[] }) {
  const pathname = usePathname()
  const router = useRouter()
  const railRef = React.useRef<HTMLDivElement>(null)

  // Keep the open page's link in view when the list is taller than the window.
  React.useEffect(() => {
    railRef.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest" })
  }, [pathname])

  return (
    <>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-muted px-6 py-2 lg:hidden">
        <Link
          href="/"
          prefetch={false}
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          brijr/ui
        </Link>
        <select
          aria-label="Go to page"
          value={pathname}
          onChange={(event) => router.push(event.target.value)}
          className="h-8 min-w-0 rounded-sm bg-background px-2 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
        >
          <option value={OVERVIEW.href}>{OVERVIEW.title}</option>
          {groups.map((group) => (
            <optgroup key={group.title} label={group.title}>
              {group.items.map((item) => (
                <option key={item.href} value={item.href}>
                  {item.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <nav
        aria-label="Lab pages"
        className="sticky top-0 hidden h-svh w-56 shrink-0 py-3 pl-3 lg:block"
      >
        <div
          ref={railRef}
          className="flex max-h-full scroll-py-2 flex-col gap-3 overflow-y-auto rounded-xl bg-muted p-2"
        >
          <RailLink item={OVERVIEW} current={pathname === OVERVIEW.href} />
          {groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <p className="px-2 font-mono text-xs text-muted-foreground">
                {group.title}
              </p>
              <ul className="flex flex-col">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <RailLink item={item} current={pathname === item.href} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </>
  )
}
