"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  MobileNav,
  MobileNavContent,
  MobileNavFooter,
  MobileNavLink,
  MobileNavTrigger,
} from "@/components/ui/mobile-nav"
import { SiteHeader } from "@/components/ui/site-header"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export type NavLink = { label: string; href: string }

const pages: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
]

export default function SiteNav({
  name = "Field Studio",
  links = pages,
  current = "Work",
  theme,
  resolvedTheme,
  onThemeChange,
}: {
  name?: string
  links?: NavLink[]
  /** The label of the page you're on. */
  current?: string
  /** With next-themes, pass `theme`, `resolvedTheme` and `setTheme`. */
  theme?: string
  resolvedTheme?: string
  onThemeChange?: (theme: string) => void
}) {
  // Without next-themes the choice stays here and the page keeps its theme.
  const [localTheme, setLocalTheme] = React.useState("system")

  return (
    <div className="@container overflow-hidden rounded-xl border bg-card text-card-foreground">
      <SiteHeader>
        <div className="flex min-h-14 items-center gap-6 px-4 py-2">
          <a
            href="#top"
            className="min-w-0 rounded-sm text-base tracking-tight wrap-break-word outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {name}
          </a>
          <nav
            aria-label="Main"
            className="hidden flex-wrap items-center gap-x-5 gap-y-1 @lg:flex"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.label === current ? "page" : undefined}
                className="rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-1">
            <ThemeToggle
              value={theme ?? localTheme}
              resolvedValue={resolvedTheme}
              onValueChange={onThemeChange ?? setLocalTheme}
            />
            <Button size="sm" className="ms-1 hidden @lg:inline-flex">
              Contact
            </Button>
            {/* The links fold into the menu when the header is narrower than
                32rem, wherever it sits. To go by the window instead, use md:
                classes and leave out breakpoint. */}
            <MobileNav breakpoint={null}>
              <MobileNavTrigger className="@lg:hidden" />
              <MobileNavContent>
                {links.map((link) => (
                  <MobileNavLink
                    key={link.label}
                    href={link.href}
                    aria-current={link.label === current ? "page" : undefined}
                  >
                    {link.label}
                  </MobileNavLink>
                ))}
                <MobileNavFooter>
                  <Button>Contact</Button>
                </MobileNavFooter>
              </MobileNavContent>
            </MobileNav>
          </div>
        </div>
      </SiteHeader>
      <div className="flex flex-col gap-2 px-4 pt-10 pb-12">
        <h3 className="max-w-md text-2xl leading-tight tracking-tight text-balance">
          Websites for people who make things by hand.
        </h3>
        <p className="max-w-md text-pretty text-muted-foreground">
          A two-person studio in Portland, Maine. We design and build sites that
          load fast and read well on a phone.
        </p>
      </div>
    </div>
  )
}
