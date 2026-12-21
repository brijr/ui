import Link from "next/link"

import { cn } from "@/lib/utils"

import { componentPreviews } from "./component-previews"
import s from "./component-tiles.module.css"

/**
 * Components as tiles, like the screen studies: a small preview above the
 * name. The name is the link and covers the whole tile, so the preview's
 * controls never sit inside it; they are inert and hidden from assistive
 * technology.
 */
export function ComponentTiles({
  items,
}: {
  items: { name: string; title: string }[]
}) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
      {items.map(({ name, title }) => (
        <div
          key={name}
          className="relative flex min-w-0 flex-col gap-2.5 text-sm"
        >
          <div
            aria-hidden
            inert
            data-preview={name}
            className={cn(
              s.preview,
              "flex aspect-3/2 items-center justify-center overflow-hidden rounded-md border bg-muted select-none"
            )}
          >
            {/* Drawn at full size, then shrunk as a whole, so every
                preview keeps the kit's proportions at one scale. */}
            <div className="shrink-0 scale-75">{componentPreviews[name]}</div>
          </div>
          <Link
            href={"/lab/" + name}
            prefetch={false}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-md hover:underline hover:underline-offset-4 focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {title}
          </Link>
        </div>
      ))}
    </div>
  )
}
