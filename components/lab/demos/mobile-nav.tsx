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

import { Case, Demo } from "../demo"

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
        title="In a header"
        layout="stack"
        note="The links fold into the menu below 768px, the default breakpoint, so on a wide window you see the desktop links and no button. Narrow the window to get the button, open the menu, then widen the window: it closes."
      >
        <Case
          label="SiteHeader · desktop links · MobileNav"
          className="items-stretch"
        >
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader>
              <div className="flex h-14 items-center gap-6 px-4">
                <a href="#in-a-header" className="text-base tracking-tight">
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
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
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
        </Case>
      </Demo>

      <Demo
        title="Parts"
        note="Choosing any link inside the sheet closes it, footer buttons rendered as links included, and focus returns to the button. Escape and a press on the backdrop close it too. A modified click (open in new tab) leaves it open."
      >
        <Case label="groups · aria-current · icons · long labels · footer">
          <MobileNav>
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
          <MobileNav>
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
          <MobileNav>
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
          <MobileNav>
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

      <Demo
        title="Trigger"
        note="With no children it shows the menu icon, named “Menu” by label. It takes Button’s variant and size; every size reaches 44px on touch."
      >
        <Case label="default · label=“Menu”">
          <MobileNav>
            <MobileNavTrigger />
            <MobileNavContent>
              <MobileNavLink render={here}>Home</MobileNavLink>
            </MobileNavContent>
          </MobileNav>
        </Case>
        <Case label="variant=outline">
          <MobileNav>
            <MobileNavTrigger variant="outline" />
            <MobileNavContent>
              <MobileNavLink render={here}>Home</MobileNavLink>
            </MobileNavContent>
          </MobileNav>
        </Case>
        <Case label="size=icon-sm">
          <MobileNav>
            <MobileNavTrigger size="icon-sm" />
            <MobileNavContent>
              <MobileNavLink render={here}>Home</MobileNavLink>
            </MobileNavContent>
          </MobileNav>
        </Case>
        <Case label="text children · size=sm">
          <MobileNav>
            <MobileNavTrigger variant="outline" size="sm">
              Menu
            </MobileNavTrigger>
            <MobileNavContent>
              <MobileNavLink render={here}>Home</MobileNavLink>
            </MobileNavContent>
          </MobileNav>
        </Case>
      </Demo>

      <Demo
        title="Breakpoint and side"
        note="breakpoint is a media query; while it matches, the menu closes. Open each one, then resize the window across the width it names. null turns it off. side defaults to end. Hiding the button at that width is the header’s job: give the trigger a matching class such as md:hidden."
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
      </Demo>
    </>
  )
}
