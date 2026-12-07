"use client"

import { Button } from "@/components/ui/button"
import { SkipLink } from "@/components/ui/skip-link"

import { Case, Demo } from "../demo"

export default function SkipLinkDemo() {
  return (
    <>
      <Demo
        title="In a page"
        layout="stack"
        note="It’s hidden until it has focus. Click the box’s heading, then press Tab (Option-Tab in Safari). Press Enter on the link and the next Tab lands in the main content. Here it sits in the box; in an app it’s fixed to the top of the window."
      >
        <Case label='href="#skip-link-demo-main"' className="w-full max-w-lg">
          <div className="relative w-full overflow-hidden rounded-xl border">
            <SkipLink href="#skip-link-demo-main" className="absolute" />
            <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
              <p className="text-sm font-medium">Acme</p>
              <nav aria-label="Demo" className="flex gap-1">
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
        </Case>
      </Demo>

      <Demo
        title="Shown"
        note="Pinned open to show the pill. Tab to it to see the focus ring."
      >
        <Case label="default">
          <SkipLink
            href="#skip-link-demo-main"
            className="static not-focus:not-sr-only"
          />
        </Case>
        <Case label="children">
          <SkipLink
            href="#skip-link-demo-main"
            className="static not-focus:not-sr-only"
          >
            Skip to the article
          </SkipLink>
        </Case>
      </Demo>
    </>
  )
}
