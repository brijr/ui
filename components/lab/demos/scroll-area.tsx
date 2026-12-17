"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

import { Case, Demo, Pattern } from "../demo"

const tags = Array.from(
  { length: 30 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

const types = ["hover", "scroll", "auto", "always"] as const

const albums = [
  "Blue Train",
  "Kind of Blue",
  "Mingus Ah Um",
  "Time Out",
  "Moanin'",
  "Somethin' Else",
  "Saxophone Colossus",
  "Speak No Evil",
  "Maiden Voyage",
  "Empyrean Isles",
]

function Tags() {
  return (
    <div className="flex flex-col p-3 text-sm">
      <p className="pb-2">Tags</p>
      {tags.map((tag) => (
        <p key={tag} className="border-t py-1.5 font-mono text-xs">
          {tag}
        </p>
      ))}
    </div>
  )
}

function Albums() {
  return (
    <div className="flex w-max gap-3 p-3">
      {albums.map((album) => (
        <figure key={album} className="flex w-32 flex-col gap-2">
          <div className="aspect-square rounded-md bg-muted" />
          <figcaption className="text-xs text-muted-foreground">
            {album}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** onScroll and viewportRef both reach the element that scrolls. */
function ScrollPosition() {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [top, setTop] = React.useState(0)

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="rounded-lg border bg-card">
        <ScrollArea
          role="region"
          aria-label="Tags, scroll position"
          type="auto"
          className="h-56 w-48"
          viewportRef={viewportRef}
          onScroll={(event) =>
            setTop(Math.round(event.currentTarget.scrollTop))
          }
        >
          <Tags />
        </ScrollArea>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="sm"
          variant="outline"
          onClick={() => viewportRef.current?.scrollTo({ top: 0 })}
        >
          Back to top
        </Button>
        <output
          aria-label="Scroll position"
          className="text-sm text-muted-foreground tabular-nums"
        >
          scrollTop {top}px
        </output>
      </div>
    </div>
  )
}

export default function ScrollAreaDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="viewport"
        note="The viewport is the element that scrolls. onScroll fires from it and viewportRef points at it; ref stays on the root."
        preview="plain"
      >
        <ScrollPosition />
      </Demo>
      <Demo
        title="Type"
        note="When the scrollbar shows. hover is the default; hover or scroll each list to compare."
      >
        {types.map((type) => (
          <Case key={type} label={`type="${type}"`}>
            <div className="rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label={`Tags, ${type}`}
                type={type}
                className="h-56 w-44"
              >
                <Tags />
              </ScrollArea>
            </div>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Orientation"
          layout="stack"
          note='Both use type="auto" so the bars stay visible.'
        >
          <Case
            label='ScrollBar orientation="horizontal"'
            className="w-full max-w-lg"
          >
            <div className="w-full rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Albums"
                type="auto"
                className="w-full"
              >
                <Albums />
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </div>
          </Case>
          <Case label="both axes" className="w-full max-w-lg">
            <div className="w-full rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Albums, both axes"
                type="auto"
                className="h-56 w-full"
              >
                <div className="w-max">
                  <Albums />
                  <Albums />
                  <Albums />
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Scrollbar slot"
          layout="stack"
          note="ScrollArea renders a vertical ScrollBar through its scrollbar prop. Pass the bars you want, or null to keep the browser’s own."
        >
          <Case
            label='scrollbar={<ScrollBar orientation="horizontal" />}'
            className="w-full max-w-lg"
          >
            <div className="w-full rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Albums, horizontal bar only"
                type="auto"
                className="w-full"
                scrollbar={<ScrollBar orientation="horizontal" />}
              >
                <Albums />
              </ScrollArea>
            </div>
          </Case>
          <Case label="scrollbar={null} · browser scrollbar">
            <div className="rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Tags, browser scrollbar"
                className="h-56 w-48"
                scrollbar={null}
              >
                <Tags />
              </ScrollArea>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label='fits · type="auto" · no bar'>
            <div className="rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Short content, auto"
                type="auto"
                className="h-56 w-48"
              >
                <div className="p-3 text-sm">Only one line of content.</div>
              </ScrollArea>
            </div>
          </Case>
          <Case label='fits · type="always" · no thumb'>
            <div className="rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Short content, always"
                type="always"
                className="h-56 w-48"
              >
                <div className="p-3 text-sm">Only one line of content.</div>
              </ScrollArea>
            </div>
          </Case>
          <Case label="long prose" className="w-80">
            <div className="w-full rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Release notes"
                type="auto"
                className="h-56 w-full"
              >
                <div className="flex flex-col gap-3 p-4 text-sm">
                  {Array.from({ length: 6 }, (_, index) => (
                    <p key={index}>
                      Release {index + 1}. Scroll areas keep the end in view
                      while content grows, and let go as soon as you scroll up.
                      Tabs report which way the selection moved, so panels can
                      slide in from the matching side.
                    </p>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </Case>
          <Case label="long link · no horizontal bar" className="w-80">
            <div className="w-full rounded-lg border bg-card">
              <ScrollArea
                role="region"
                aria-label="Shared files"
                type="auto"
                className="h-56 w-full"
              >
                <div className="flex flex-col p-4 text-sm">
                  <p className="py-1.5">
                    https://example.com/workspaces/northwind/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved
                  </p>
                  <p className="border-t py-1.5">
                    IMG_20250914_183022_HDR_portrait_edited_edited.HEIC
                  </p>
                </div>
              </ScrollArea>
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
