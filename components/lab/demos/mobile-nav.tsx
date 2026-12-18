"use client"

import Link from "next/link"
import {
  BookOpenIcon,
  BriefcaseIcon,
  FileTextIcon,
  LifeBuoyIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  MobileNav,
  MobileNavContent,
  MobileNavFooter,
  MobileNavGroup,
  MobileNavLabel,
  MobileNavLink,
  MobileNavTitle,
  MobileNavTrigger,
} from "@/components/ui/mobile-nav"
import { SiteHeader } from "@/components/ui/site-header"

import { Case, Demo, Pattern } from "../demo"

// Every link goes back to this page through Next's Link, so choosing one shows
// the menu close after a soft navigation without leaving the lab.
const here = <Link href="/lab/mobile-nav" scroll={false} />

const primary = ["Product", "Pricing", "Customers", "Changelog"]

const archive = Array.from(
  { length: 30 },
  (_, i) => `Issue ${30 - i}: notes from week ${30 - i}`
)

export default function MobileNavDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="in-a-header"
        note="Narrow the window below 768px to open the menu. Widen it again to return to the desktop links."
        preview="wide"
      >
        <div className="items-stretch">
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader>
              <div className="flex h-14 items-center gap-6 px-4">
                <a
                  href="#in-a-header"
                  className="rounded-sm text-base tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Acme
                </a>
                <nav
                  aria-label="Main"
                  className="hidden items-center gap-5 md:flex"
                >
                  {primary.map((label, i) => (
                    <a
                      key={label}
                      href="#in-a-header"
                      aria-current={i === 1 ? "page" : undefined}
                      className="rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:text-foreground"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
                <div className="ms-auto flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden md:inline-flex"
                  >
                    Sign in
                  </Button>
                  <MobileNav>
                    <MobileNavTrigger className="md:hidden" />
                    <MobileNavContent>
                      {primary.map((label, i) => (
                        <MobileNavLink
                          key={label}
                          render={here}
                          aria-current={i === 1 ? "page" : undefined}
                        >
                          {label}
                        </MobileNavLink>
                      ))}
                      <MobileNavFooter>
                        <Button variant="outline" render={here}>
                          Sign in
                        </Button>
                        <Button render={here}>Start free</Button>
                      </MobileNavFooter>
                    </MobileNavContent>
                  </MobileNav>
                </div>
              </div>
            </SiteHeader>
          </div>
        </div>
      </Demo>
      <Demo
        title="Parts"
        note="These set breakpoint to null, so they open at any width. Follow a link or press Escape to close the sheet and return focus to the trigger. Opening a link in a new tab keeps the sheet open."
      >
        <Case label="groups · aria-current · icons · long labels · footer">
          <MobileNav breakpoint={null}>
            <MobileNavTrigger />
            <MobileNavContent title={<MobileNavTitle>Acme</MobileNavTitle>}>
              <MobileNavGroup>
                <MobileNavLabel>Product</MobileNavLabel>
                <MobileNavLink render={here}>Overview</MobileNavLink>
                <MobileNavLink render={here} aria-current="page">
                  Pricing
                </MobileNavLink>
                <MobileNavLink render={here}>
                  Integrations with the accounting, payroll and banking tools
                  you already use
                </MobileNavLink>
                <MobileNavLink render={here}>
                  Internationalizationandlocalization
                </MobileNavLink>
              </MobileNavGroup>
              <MobileNavGroup>
                <MobileNavLabel>
                  Resources and support for teams of every size
                </MobileNavLabel>
                <MobileNavLink render={here}>
                  <BookOpenIcon aria-hidden="true" />
                  Guides
                </MobileNavLink>
                <MobileNavLink render={here}>
                  <FileTextIcon aria-hidden="true" />
                  Docs
                </MobileNavLink>
                <MobileNavLink render={here}>
                  <ShieldCheckIcon aria-hidden="true" />
                  Security, compliance and the data processing agreement
                </MobileNavLink>
                <MobileNavLink render={here}>
                  <LifeBuoyIcon aria-hidden="true" />
                  Support
                </MobileNavLink>
              </MobileNavGroup>
              <MobileNavGroup>
                <MobileNavLabel>Company</MobileNavLabel>
                <MobileNavLink render={here}>
                  <BriefcaseIcon aria-hidden="true" />
                  Careers
                </MobileNavLink>
                <MobileNavLink aria-disabled="true">
                  Press kit (soon)
                </MobileNavLink>
              </MobileNavGroup>
              <MobileNavFooter>
                <Button variant="outline" render={here}>
                  Sign in
                </Button>
                <Button render={here}>Start free</Button>
              </MobileNavFooter>
            </MobileNavContent>
          </MobileNav>
        </Case>

        <Case label="flat links · hidden title">
          <MobileNav breakpoint={null}>
            <MobileNavTrigger />
            <MobileNavContent>
              {primary.map((label, i) => (
                <MobileNavLink
                  key={label}
                  render={here}
                  aria-current={i === 0 ? "page" : undefined}
                >
                  {label}
                </MobileNavLink>
              ))}
            </MobileNavContent>
          </MobileNav>
        </Case>

        <Case label="30 links · scrolls">
          <MobileNav breakpoint={null}>
            <MobileNavTrigger />
            <MobileNavContent title={<MobileNavTitle>Archive</MobileNavTitle>}>
              <MobileNavGroup>
                <MobileNavLabel>2026</MobileNavLabel>
                {archive.map((label) => (
                  <MobileNavLink key={label} render={here}>
                    {label}
                  </MobileNavLink>
                ))}
              </MobileNavGroup>
              <MobileNavFooter>
                <Button render={here}>Subscribe</Button>
              </MobileNavFooter>
            </MobileNavContent>
          </MobileNav>
        </Case>

        <Case label="new-tab link stays open">
          <MobileNav breakpoint={null}>
            <MobileNavTrigger />
            <MobileNavContent>
              <MobileNavLink render={here}>Closes the menu</MobileNavLink>
              <MobileNavLink
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
              >
                GitHub, in a new tab
              </MobileNavLink>
            </MobileNavContent>
          </MobileNav>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Trigger"
          note="With no children it shows the menu icon, named “Menu” by label. It takes Button’s variant and size; every size reaches 44px on touch."
        >
          <Case label="default · label=“Menu”" className="self-end">
            <MobileNav>
              <MobileNavTrigger />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="variant=outline" className="self-end">
            <MobileNav>
              <MobileNavTrigger variant="outline" />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="size=icon-sm" className="self-end">
            <MobileNav>
              <MobileNavTrigger size="icon-sm" />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="text children · size=sm" className="self-end">
            <MobileNav>
              <MobileNavTrigger variant="outline" size="sm">
                Menu
              </MobileNavTrigger>
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
        </Pattern>
        <Pattern
          title="Breakpoint and side"
          note="The menu closes when its breakpoint matches. Hide the trigger at the same width with a class like md:hidden. Set breakpoint to null to keep the menu open."
        >
          <Case label="default · (min-width: 768px)">
            <MobileNav>
              <MobileNavTrigger />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="breakpoint=“(min-width: 1280px)”">
            <MobileNav breakpoint="(min-width: 1280px)">
              <MobileNavTrigger />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="breakpoint={null}">
            <MobileNav breakpoint={null}>
              <MobileNavTrigger />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
          <Case label="side=start">
            <MobileNav side="start">
              <MobileNavTrigger />
              <MobileNavContent>
                <MobileNavLink render={here}>Home</MobileNavLink>
              </MobileNavContent>
            </MobileNav>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
