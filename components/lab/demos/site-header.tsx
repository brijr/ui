"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  MobileNav,
  MobileNavContent,
  MobileNavLink,
  MobileNavTrigger,
} from "@/components/ui/mobile-nav"
import { SiteHeader } from "@/components/ui/site-header"

import { Case, Demo } from "../demo"

const links = ["Work", "Writing", "About"]

const here = <Link href="/lab/site-header" scroll={false} />

function Bar({ label }: { label?: string }) {
  return (
    <div className="flex h-14 items-center gap-6 px-4">
      <span className="text-base tracking-tight">Acme</span>
      <span className="ms-auto font-mono text-xs text-muted-foreground">
        {label ?? (
          <>
            <span className="group-data-scrolled/site-header:hidden">
              at the top
            </span>
            <span className="hidden group-data-scrolled/site-header:inline">
              data-scrolled
            </span>
          </>
        )}
      </span>
    </div>
  )
}

export default function SiteHeaderDemo() {
  return (
    <>
      <Demo
        title="Live"
        layout="stack"
        note="SiteHeader listens to the window, not to a box, so these follow this page’s scroll. From the top of the page, scroll a little: the first gains its edge past 8px, the second past 200px. Scroll back up and they lose it. They sit in short boxes, so they don’t stick here; in a page they stick to the top."
      >
        <Case label="threshold=8 (default)" className="items-stretch">
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader>
              <Bar />
            </SiteHeader>
          </div>
        </Case>
        <Case label="threshold={200}" className="items-stretch">
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader threshold={200}>
              <Bar />
            </SiteHeader>
          </div>
        </Case>
      </Demo>

      <Demo
        title="States"
        layout="stack"
        note="Pinned with data-scrolled, so both show at once. The edge is a transparent bottom border until then, so it never moves the page."
      >
        <Case label="at the top" className="items-stretch">
          <div className="overflow-hidden rounded-xl border border-dashed">
            <SiteHeader data-scrolled={undefined}>
              <Bar label="no data-scrolled" />
            </SiteHeader>
          </div>
        </Case>
        <Case label="data-scrolled" className="items-stretch">
          <div className="overflow-hidden rounded-xl border border-dashed">
            <SiteHeader data-scrolled>
              <Bar label="data-scrolled" />
            </SiteHeader>
          </div>
        </Case>
      </Demo>

      <Demo
        title="Composed"
        layout="stack"
        note="A header with desktop links and a MobileNav below 768px. render={<div />} swaps the element when the page already has a banner landmark."
      >
        <Case label="links · actions · MobileNav" className="items-stretch">
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader>
              <div className="flex h-14 items-center gap-6 px-4">
                <a href="#composed" className="text-base tracking-tight">
                  Acme
                </a>
                <nav
                  aria-label="Main"
                  className="hidden items-center gap-5 md:flex"
                >
                  {links.map((label) => (
                    <a
                      key={label}
                      href="#composed"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
                <div className="ms-auto flex items-center gap-2">
                  <Button size="sm" className="hidden md:inline-flex">
                    Contact
                  </Button>
                  <MobileNav>
                    <MobileNavTrigger className="md:hidden" />
                    <MobileNavContent>
                      {links.map((label) => (
                        <MobileNavLink key={label} render={here}>
                          {label}
                        </MobileNavLink>
                      ))}
                    </MobileNavContent>
                  </MobileNav>
                </div>
              </div>
            </SiteHeader>
          </div>
        </Case>
        <Case label="render={<div />}" className="items-stretch">
          <div className="overflow-hidden rounded-xl border">
            <SiteHeader render={<div />}>
              <Bar />
            </SiteHeader>
          </div>
        </Case>
      </Demo>
    </>
  )
}
