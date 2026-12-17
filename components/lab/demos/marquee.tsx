"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Marquee } from "@/components/ui/marquee"

import { Case, Demo, Pattern } from "../demo"

const marks = [
  { name: "Northwind", shape: "circle" },
  { name: "Halcyon", shape: "square" },
  { name: "Juniper & Co", shape: "triangle" },
  { name: "Atlas Freight", shape: "diamond" },
  { name: "Meridian", shape: "ring" },
  { name: "Copperline", shape: "bars" },
] as const

function Shape({ shape }: { shape: (typeof marks)[number]["shape"] }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="size-4 fill-current">
      {shape === "circle" ? <circle cx="8" cy="8" r="7" /> : null}
      {shape === "square" ? (
        <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
      ) : null}
      {shape === "triangle" ? <path d="M8 1.5 15 14.5H1z" /> : null}
      {shape === "diamond" ? <path d="M8 .5 15.5 8 8 15.5.5 8z" /> : null}
      {shape === "ring" ? (
        <path
          fillRule="evenodd"
          d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6"
        />
      ) : null}
      {shape === "bars" ? (
        <path d="M1 3h14v2.5H1zm0 3.75h14v2.5H1zM1 10.5h14V13H1z" />
      ) : null}
    </svg>
  )
}

function Logos() {
  return marks.map((mark) => (
    <span
      key={mark.name}
      className="flex items-center gap-2 text-base tracking-tight whitespace-nowrap text-muted-foreground"
    >
      <Shape shape={mark.shape} />
      {mark.name}
    </span>
  ))
}

const quotes = [
  {
    text: "We shipped the redesign in a week and nobody had to ask where anything went.",
    by: "Ana Ruiz, Northwind",
  },
  {
    text: "The pages load before I finish clicking. Our bounce rate fell by a third.",
    by: "Sam Okafor, Halcyon",
  },
  {
    text: "It reads like a magazine on a phone. That was the whole brief.",
    by: "Lena Park, Meridian",
  },
]

function Quotes() {
  return quotes.map((quote) => (
    <figure
      key={quote.by}
      className="flex w-72 flex-col gap-3 self-stretch rounded-xl bg-muted/50 p-4 text-sm wrap-break-word"
    >
      <blockquote className="text-pretty">{quote.text}</blockquote>
      <figcaption className="text-muted-foreground">{quote.by}</figcaption>
    </figure>
  ))
}

function Links() {
  return ["Pricing", "Changelog", "Docs", "Careers", "Blog"].map((label) => (
    <a
      key={label}
      href="#marquee"
      className="rounded-sm text-sm whitespace-nowrap underline decoration-brand underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {label}
    </a>
  ))
}

function SharedControl() {
  const [paused, setPaused] = React.useState(false)

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button variant="outline" size="sm" onClick={() => setPaused(!paused)}>
        {paused ? (
          <PlayIcon data-icon="inline-start" />
        ) : (
          <PauseIcon data-icon="inline-start" />
        )}
        <span className="inline-grid">
          <span className="invisible col-start-1 row-start-1" aria-hidden>
            Pause both
          </span>
          <span className="col-start-1 row-start-1">
            {paused ? "Play both" : "Pause both"}
          </span>
        </span>
      </Button>
      <Marquee paused={paused} control={null} className="w-full">
        <Logos />
      </Marquee>
      <Marquee paused={paused} control={null} reverse className="w-full">
        <Logos />
      </Marquee>
    </div>
  )
}

export default function MarqueeDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full">
          <Marquee fade className="w-full">
            <Logos />
          </Marquee>
        </div>
      </Demo>
      <Demo
        title="Speed"
        layout="stack"
        note="speed is in pixels per second, so it holds at any width."
      >
        <Case label="speed={20}" className="w-full">
          <Marquee speed={20} fade className="w-full">
            <Logos />
          </Marquee>
        </Case>
        <Case label="speed={120}" className="w-full">
          <Marquee speed={120} fade className="w-full">
            <Logos />
          </Marquee>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Logos"
          layout="stack"
          note="Hover, focus an item or press Pause to stop the row. Reduced motion shows each item once in a wrapping list."
        >
          <Case label="default · 40px/s" className="w-full">
            <Marquee className="w-full">
              <Logos />
            </Marquee>
          </Case>

          <Case label="reverse" className="w-full">
            <Marquee reverse fade className="w-full">
              <Logos />
            </Marquee>
          </Case>
          <Case label="right to left" className="w-full">
            <div dir="rtl" className="w-full">
              <Marquee fade className="w-full">
                <Logos />
              </Marquee>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="quotes · gap=sm" className="w-full">
            <Marquee fade speed={30} gap="sm" className="w-full">
              <Quotes />
            </Marquee>
          </Case>
          <Case label="logos · gap=lg" className="w-full">
            <Marquee fade gap="lg" className="w-full">
              <Logos />
            </Marquee>
          </Case>
          <Case label="links · tab in to pause" className="w-full">
            <Marquee fade className="w-full">
              <Links />
            </Marquee>
          </Case>
          <Case label="fewer items than the row" className="w-full">
            <Marquee className="w-full">
              <span className="text-sm whitespace-nowrap text-muted-foreground">
                Now booking for spring
              </span>
            </Marquee>
          </Case>
        </Pattern>
        <Pattern title="Control" layout="stack">
          <Case label="defaultPaused" className="w-full">
            <Marquee defaultPaused fade className="w-full">
              <Logos />
            </Marquee>
          </Case>
          <Case
            label="control={null} · one button pauses both through paused"
            className="w-full"
          >
            <SharedControl />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
