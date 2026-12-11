"use client"

import * as React from "react"
import { CopyButton } from "@/components/ui/copy-button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

const widths = {
  Desktop: { range: "1280px and up", reading: 6, media: 8 },
  Tablet: { range: "768–1279px", reading: 8, media: 10 },
  Phone: { range: "Below 768px", reading: 12, media: 12 },
} as const

type Width = keyof typeof widths

const columns: Record<number, string> = {
  6: "col-span-6",
  8: "col-span-8",
  10: "col-span-10",
  12: "col-span-12",
}

const layout = `<div className="mx-auto grid w-full max-w-336 grid-cols-12 gap-x-2 gap-y-12 sm:gap-x-6 sm:gap-y-18">
  <header className="col-span-full md:col-span-8 xl:col-span-6">
    {/* Reading */}
  </header>
  <figure className="col-span-full md:col-span-10 xl:col-span-8">
    {/* Wide media */}
  </figure>
  <section className="col-span-full">
    {/* Full canvas */}
  </section>
</div>`

export function LayoutStudy() {
  const [width, setWidth] = React.useState<Width>("Desktop")
  const { range, reading, media } = widths[width]
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl<Width>
          aria-label="Preview width"
          value={width}
          onValueChange={(value) => value && setWidth(value)}
        >
          {Object.keys(widths).map((name) => (
            <SegmentedControlItem key={name} value={name}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <CopyButton
          showStatus
          value={layout}
          failedLabel="Copy failed"
          variant="outline"
        >
          Copy layout
        </CopyButton>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="relative grid grid-cols-12 gap-x-1 gap-y-3 pb-3 sm:gap-x-3">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              aria-hidden
              className="relative pt-2 text-center text-xs text-muted-foreground tabular-nums"
            >
              {i + 1}
            </span>
          ))}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 grid grid-cols-12 gap-1 sm:gap-3"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="bg-foreground/5" />
            ))}
          </div>
          {Object.entries({ Reading: reading, Media: media, Canvas: 12 }).map(
            ([role, span]) => (
              <div
                key={role}
                className={`relative col-start-1 flex items-center justify-between gap-1 bg-foreground px-3 py-2 text-sm text-background ${columns[span]}`}
              >
                {role}
                <span className="tabular-nums">
                  {span}
                  <span className="sr-only"> columns</span>
                </span>
              </div>
            )
          )}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {range} ·{" "}
          {width === "Phone"
            ? "Stack all three at the full reading width."
            : "Let media extend past the text. Keep the same start edge."}
        </p>
      </div>
    </div>
  )
}
