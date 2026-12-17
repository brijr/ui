"use client"

import { Button } from "@/components/ui/button"
import { SkipLink } from "@/components/ui/skip-link"

import { Case, Demo } from "../demo"

export default function SkipLinkDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="in-a-page"
        note="Click the box, then press Tab (Option-Tab in Safari) to reveal the link. Press Enter, then Tab to reach the main content."
        preview="wide"
      >
        <div className="w-full max-w-lg">
          {/* Takes focus from a click, so the next Tab starts at the link. */}
          <div
            tabIndex={-1}
            className="relative w-full overflow-hidden rounded-xl border bg-card outline-none"
          >
            <SkipLink href="#skip-link-demo-main" className="absolute" />
            <header className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
              <p className="text-sm font-medium">Acme</p>
              <nav aria-label="Demo" className="flex flex-wrap gap-1">
                {["Work", "About", "Journal", "Contact"].map((item) => (
                  <Button key={item} variant="ghost" size="sm">
                    {item}
                  </Button>
                ))}
              </nav>
            </header>
            <div
              id="skip-link-demo-main"
              className="flex flex-col items-start gap-3 p-4 outline-none focus:bg-muted/50"
            >
              <p className="text-sm text-pretty text-muted-foreground">
                The main content. It has no tabindex, so the link gives it
                tabindex=&quot;-1&quot; and moves focus here.
              </p>
              <Button variant="outline" size="sm">
                Read more
              </Button>
            </div>
          </div>
        </div>
      </Demo>
      <Demo
        title="Shown"
        note="Pinned open to show the pill. Tab to it to see the focus ring."
      >
        <Case label="default">
          <div className="relative">
            <SkipLink
              href="#skip-link-demo-main"
              // eslint-disable-next-line shadcn/no-restyle -- the pill’s own padding, which not-sr-only removes
              className="static not-focus:not-sr-only not-focus:px-3 not-focus:py-1.5"
            />
          </div>
        </Case>
        <Case label="children">
          <div className="relative">
            <SkipLink
              href="#skip-link-demo-main"
              // eslint-disable-next-line shadcn/no-restyle -- the pill’s own padding, which not-sr-only removes
              className="static not-focus:not-sr-only not-focus:px-3 not-focus:py-1.5"
            >
              Skip to the article
            </SkipLink>
          </div>
        </Case>
      </Demo>
    </>
  )
}
