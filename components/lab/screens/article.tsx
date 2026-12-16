"use client"

import * as React from "react"
import { ExpandIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShareButton } from "@/components/ui/share-button"
import { Prose } from "@/components/ui/prose"
import { ThemedImage } from "@/components/ui/themed-image"
import {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxTrigger,
} from "@/components/ui/lightbox"

function Plate({
  src,
  alt,
  caption,
  number,
  width,
  height,
}: {
  src: string
  alt: string
  caption: string
  number: string
  width: number
  height: number
}) {
  const [failed, setFailed] = React.useState(false)
  const [attempt, retry] = React.useReducer((n) => n + 1, 0)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const image = { light: src, dark: src, alt, width, height, outline: false }
  return (
    <figure>
      <div
        className="relative aspect-(--plate) rounded-lg bg-muted"
        style={{ "--plate": width / height } as React.CSSProperties}
      >
        <Lightbox>
          <LightboxTrigger
            ref={(button) => {
              trigger.current = button
              // An eager image may already have failed before hydration.
              const image = button?.querySelector("img")
              if (image?.complete && !image.naturalWidth) setFailed(true)
            }}
            className="group size-full"
            inert={failed}
            aria-label={`Enlarge plate ${number}, ${alt}`}
          >
            <ThemedImage
              {...image}
              loading={number === "01" ? "eager" : "lazy"}
              key={attempt}
              onError={() => setFailed(true)}
              className="w-full"
            />
            <span
              aria-hidden
              className="absolute end-3 bottom-3 rounded-full bg-card p-2 text-foreground opacity-0 shadow-(--elevation-popup) transition-opacity duration-(--duration-state) group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100"
            >
              <ExpandIcon strokeWidth={1.5} className="size-4" />
            </span>
          </LightboxTrigger>
          <LightboxContent title={alt}>
            <ThemedImage {...image} loading="eager" />
            <LightboxCaption>{caption}</LightboxCaption>
          </LightboxContent>
        </Lightbox>
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-muted px-4 text-center text-sm">
            <span role="alert">
              Plate {number} unavailable. {alt}.
            </span>
            <Button
              variant="outline"
              onClick={() => {
                setFailed(false)
                retry()
                requestAnimationFrame(() =>
                  trigger.current?.focus({ preventScroll: true })
                )
              }}
            >
              Try again
            </Button>
          </div>
        )}
      </div>
      <figcaption className="mt-2 flex items-baseline justify-between gap-4 text-sm text-muted-foreground">
        <span className="text-pretty">{caption}</span>
        <span className="shrink-0 tabular-nums">Plate {number}</span>
      </figcaption>
    </figure>
  )
}

export default function Article() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <header className="mx-auto flex w-full max-w-132 flex-col gap-6">
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="flex flex-wrap items-center gap-1.5">
            <svg aria-hidden viewBox="0 0 24 20" className="w-5 fill-current">
              {[5, 3, 1, 0, 1, 3, 5, 7, 8, 7, 5, 3].map((y, i) => (
                <rect key={i} x={i * 2} y={y} width="1.6" height="12" />
              ))}
            </svg>
            Horizon Press{" "}
            <span className="ms-1 text-muted-foreground tabular-nums">
              Essay 07
            </span>
          </p>
          <ShareButton title="Where the sky ends" size="sm">
            Share
          </ShareButton>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl tracking-tighter text-balance sm:text-5xl">
            Where the sky ends
          </h1>
          <p className="max-w-100 text-lg leading-6 tracking-ui text-pretty text-muted-foreground">
            An afternoon with two paintings, a paper window and a horizon that
            kept moving.
          </p>
        </div>
        <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
          Mara Reed{" "}
          <time
            dateTime="2026-11-18"
            className="text-muted-foreground tabular-nums"
          >
            November 18, 2026
          </time>
        </p>
      </header>
      <Plate
        number="01"
        src="/lab/art/dusk.jpg"
        width={1600}
        height={1086}
        alt="An orange sunset fading into a dark sea"
        caption="Sea at dusk, full frame"
      />
      <Prose className="mx-auto max-w-132">
        <p>
          I cut a window in a sheet of paper and held it over the painting. All
          I could see was a thumb’s width of orange sky and a strip of gray
          water. I asked Ben to mark the horizon with a pencil.
        </p>
        <p>He drew his line a full finger above mine.</p>
        <p>
          We took the paper away. From across the room we could both see the
          same edge. Up close the paint had broken into little strokes, each one
          carrying a piece of the color above it.
        </p>
        <h2>A line made of small things</h2>
        <p>
          On the next page of the archive a ship sat between two walls of ice. I
          moved the window across the water until the ship disappeared. Ben put
          his pencil down almost exactly where I had.
        </p>
        <Plate
          number="02"
          src="/lab/art/ice.jpg"
          width={1440}
          height={960}
          alt="A small ship beside a pale iceberg reflected in still water"
          caption="At the far left, the ice gives the water an edge."
        />
        <p>
          We spent the rest of the afternoon sliding that scrap of paper over
          the prints. A sail became a triangle of cream. A mountain turned into
          a dark blue patch with a surprisingly pink seam.
        </p>
        <blockquote>
          <p>
            How little of a painting can you keep and still know where you are?
          </p>
        </blockquote>
        <p>
          I tucked the paper into the book before I left. It sits over the first
          painting now. Every time I open it, I get a second to guess where the
          water starts.
        </p>
      </Prose>
    </article>
  )
}
