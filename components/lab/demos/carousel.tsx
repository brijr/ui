"use client"

import * as React from "react"
import Image from "next/image"

import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
  createCarouselController,
} from "@/components/ui/carousel"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const prints = ["dusk", "lake", "ice", "hudson"] as const
const photos = ["Dunes", "Forest", "Glacier", "Canyon", "Meadow", "Harbor"]

function Tile({ name, index }: { name: string; index: number }) {
  return (
    <div className="flex h-40 flex-col justify-end rounded-lg border bg-muted p-4">
      <span className="text-xs text-muted-foreground tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-lg">{name}</span>
    </div>
  )
}

function Slides({ className }: { className?: string }) {
  return (
    <CarouselViewport>
      <CarouselContent>
        {photos.map((name, index) => (
          <CarouselItem key={name} className={className}>
            <Tile name={name} index={index} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </CarouselViewport>
  )
}

function Dots({ pages = photos }: { pages?: string[] }) {
  return (
    <CarouselIndicatorGroup aria-label="Choose a photo">
      {pages.map((name, index) => (
        <CarouselIndicator key={name} page={index + 1} aria-label={name} />
      ))}
    </CarouselIndicatorGroup>
  )
}

function Footer({ pages }: { pages?: string[] }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Dots pages={pages} />
      <div className="flex gap-2 pointer-coarse:gap-3">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </div>
  )
}

function PageStatus() {
  const [carousel] = React.useState(createCarouselController)
  const page = React.useSyncExternalStore(
    carousel.subscribe,
    () => carousel.getPage() ?? 1,
    () => 1
  )
  const pageCount = React.useSyncExternalStore(
    carousel.subscribe,
    () => carousel.getPageCount(),
    () => null
  )
  const canPrevious = React.useSyncExternalStore(
    carousel.subscribe,
    () => carousel.canPrevious() ?? false,
    () => false
  )
  const canNext = React.useSyncExternalStore(
    carousel.subscribe,
    () => carousel.canNext() ?? false,
    () => false
  )
  return (
    <Carousel aria-label="Photos with a page count" controller={carousel}>
      <Slides />
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground tabular-nums">
          {page} of {pageCount ?? photos.length}
        </p>
        <div className="flex gap-2 pointer-coarse:gap-3">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        canPrevious: {String(canPrevious)} · canNext: {String(canNext)}
      </p>
    </Carousel>
  )
}

export default function CarouselDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="loop"
        note="Next on the last page goes round to the first. Previous and Next never dim."
        preview="wide"
      >
        <div className="w-full max-w-md">
          <Carousel aria-label="Photos, looping" loop>
            <CarouselViewport>
              <CarouselContent>
                {prints.map((name) => (
                  <CarouselItem key={name}>
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                      <Image
                        unoptimized
                        src={"/lab/art/" + name + "-small.webp"}
                        alt={art[name].alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </CarouselViewport>
            <Footer pages={[...prints]} />
          </Carousel>
        </div>
      </Demo>
      <Demo
        title="Horizontal"
        layout="compare"
        note="Swipe, drag, use Previous and Next, or focus the slides and use the arrow keys. Previous and Next stay focusable at the ends and dim."
      >
        <Case label="indicators · Previous · Next" className="w-full max-w-md">
          <Carousel aria-label="Photos">
            <Slides />
            <Footer />
          </Carousel>
        </Case>
        <Case label="24 slides · indicators wrap" className="w-full max-w-xs">
          <Carousel aria-label="Many photos">
            <CarouselViewport>
              <CarouselContent>
                {Array.from({ length: 24 }, (_, index) => (
                  <CarouselItem key={index}>
                    <Tile name={photos[index % photos.length]} index={index} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </CarouselViewport>
            <div className="flex items-center justify-between gap-4">
              <CarouselIndicatorGroup aria-label="Choose a photo">
                {Array.from({ length: 24 }, (_, index) => (
                  <CarouselIndicator
                    key={index}
                    page={index + 1}
                    aria-label={`Photo ${index + 1}`}
                  />
                ))}
              </CarouselIndicatorGroup>
              <div className="flex gap-2 pointer-coarse:gap-3">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </div>
          </Carousel>
        </Case>
        <Case label="controls beside the slides" className="w-full max-w-md">
          <Carousel aria-label="Photos, flanked">
            <div className="flex items-center gap-2">
              <CarouselPrevious />
              <Slides />
              <CarouselNext />
            </div>
          </Carousel>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Page indicator"
          layout="stack"
          note="A controller reads the page, the page count, and canPrevious and canNext from anywhere."
        >
          <Case
            label="createCarouselController() · subscribe"
            className="w-full max-w-md"
          >
            <PageStatus />
          </Case>
        </Pattern>
        <Pattern
          title="Several in view"
          layout="stack"
          note="Slides carry the gap as padding, so basis-1/2 or basis-1/3 fits that many. slidesPerPage sets how far Next moves."
        >
          <Case
            label='basis-1/2 · slidesPerPage="auto"'
            className="w-full max-w-xl"
          >
            <Carousel aria-label="Photos, two in view" slidesPerPage="auto">
              <Slides className="basis-1/2" />
              <Footer pages={photos.filter((_, index) => index % 2 === 0)} />
            </Carousel>
          </Case>
          <Case
            label="basis-1/3 · slidesPerPage={1}"
            className="w-full max-w-xl"
          >
            <Carousel aria-label="Photos, three in view">
              <Slides className="basis-1/3" />
              <Footer pages={photos.slice(0, -2)} />
            </Carousel>
          </Case>
          <Case label='basis-4/5 · align="center"' className="w-full max-w-xl">
            <Carousel
              aria-label="Photos, centered"
              align="center"
              defaultPage={2}
            >
              <Slides className="basis-4/5" />
              <Footer />
            </Carousel>
          </Case>
        </Pattern>
        <Pattern
          title="Vertical"
          note='orientation="vertical" pages up and down. Give the viewport a height.'
        >
          <Case label='orientation="vertical"' className="w-full max-w-xs">
            <Carousel aria-label="Photos, vertical" orientation="vertical">
              <div className="flex items-center gap-3">
                <CarouselViewport className="h-44 flex-1">
                  <CarouselContent>
                    {photos.map((name, index) => (
                      <CarouselItem key={name}>
                        <div className="flex h-full flex-col justify-end rounded-lg border bg-muted p-4">
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-lg">{name}</span>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </CarouselViewport>
                <div className="flex flex-col gap-2 pointer-coarse:gap-3">
                  <CarouselPrevious />
                  <CarouselNext />
                </div>
              </div>
            </Carousel>
          </Case>
        </Pattern>
        <Pattern
          title="Autoplay"
          layout="stack"
          note="Rotation pauses on hover, stops when keyboard focus moves in, and never starts on its own under reduced motion."
        >
          <Case
            label="defaultPlaying · CarouselPlayToggle"
            className="w-full max-w-md"
          >
            <Carousel
              aria-label="Photos, rotating"
              defaultPlaying
              loop
              interval={4000}
            >
              <Slides />
              <div className="flex items-center justify-between gap-4">
                <Dots />
                <div className="flex gap-2 pointer-coarse:gap-3">
                  <CarouselPlayToggle />
                  <CarouselPrevious />
                  <CarouselNext />
                </div>
              </div>
            </Carousel>
          </Case>
        </Pattern>
        <Pattern
          title="Controls"
          note="Previous, Next and the play toggle take Button’s variant and size."
        >
          <Case label='variant="ghost" · size="icon"'>
            <Carousel aria-label="Photos, ghost controls" className="w-72">
              <Slides />
              <div className="flex justify-end gap-2">
                <CarouselPrevious variant="ghost" size="icon" />
                <CarouselNext variant="ghost" size="icon" />
              </div>
            </Carousel>
          </Case>
          <Case label="with text">
            <Carousel aria-label="Photos, labelled controls" className="w-72">
              <Slides />
              <div className="flex justify-between gap-2">
                <CarouselPrevious size="sm">Previous</CarouselPrevious>
                <CarouselNext size="sm">Next</CarouselNext>
              </div>
            </Carousel>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
