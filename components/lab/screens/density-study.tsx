"use client"

import * as React from "react"
import { CopyButton } from "@/components/ui/copy-button"
import { Switch } from "@/components/ui/switch"

const sizes = [
  ["xs", "Compact", 28],
  ["sm", "Toolbar", 32],
  ["default", "Form", 36],
  ["lg", "Prominent", 40],
] as const

// Stop at the edge of the button. In dark mode its face is translucent.
function Guides() {
  return (
    <span
      aria-hidden
      className="pointer-events-none flex min-w-0 flex-1 items-center border-y border-control opacity-0 transition-opacity group-data-guides:opacity-100"
    >
      <span className="w-full border-t border-dashed border-control" />
    </span>
  )
}

function Specimen({ sample }: { sample: (typeof sizes)[number] }) {
  const [size, label, nominal] = sample
  const [height, setHeight] = React.useState<number>(nominal)
  const face = React.useRef<HTMLDivElement>(null)

  // Report the face people actually see, including wrapped text and zoom.
  React.useEffect(() => {
    const element = face.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.round(entry.borderBoxSize[0].blockSize))
    })
    observer.observe(element, { box: "border-box" })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex flex-col gap-3">
      <p
        id={`density-${size}`}
        className="flex items-baseline justify-between gap-2 text-sm"
      >
        {label}
        <span className="text-muted-foreground tabular-nums">{height}px</span>
      </p>
      <div className="relative grid min-h-11 place-items-center">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 bg-muted opacity-0 transition-opacity group-data-guides:opacity-100"
        />
        <div className="relative flex w-full justify-center" ref={face}>
          <Guides />
          <CopyButton
            size={size}
            variant="outline"
            value={`size="${size}"`}
            aria-describedby={`density-${size}`}
            showStatus
            failedLabel="Copy failed"
          >
            Copy size
          </CopyButton>
          <Guides />
        </div>
      </div>
    </div>
  )
}

export function DensityStudy() {
  const [guides, setGuides] = React.useState(true)
  return (
    <div
      className="group flex flex-col gap-6"
      data-guides={guides || undefined}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
        <p className="max-w-132 text-pretty text-muted-foreground">
          Each button copies its size prop. The lines follow the face and its
          center. The shaded band marks 44px of touch space.
        </p>
        <label className="flex min-h-11 items-center gap-3">
          Show guides
          <Switch checked={guides} onCheckedChange={setGuides} />
        </label>
      </div>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {sizes.map((sample) => (
          <Specimen sample={sample} key={sample[0]} />
        ))}
      </div>
    </div>
  )
}
