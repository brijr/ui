"use client"

import { CalendarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"
import { Pinned } from "../pin"

// `room` goes around the case, `pad` sits above the caption, so a pinned card
// covers neither its neighbors nor its own caption.
const sides = [
  { side: "top", room: "in-data-room:mt-32 in-data-room:ml-28", pad: "" },
  { side: "right", room: "in-data-room:my-12", pad: "" },
  { side: "bottom", room: "in-data-room:ml-28", pad: "in-data-room:pb-32" },
  { side: "left", room: "in-data-room:my-12 in-data-room:ml-72", pad: "" },
] as const

const aligns = ["start", "center", "end"] as const

const link =
  "rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

function Profile() {
  return (
    <div className="flex gap-3">
      <Avatar>
        <AvatarImage src={art.avatars.sun} alt="" />
        <AvatarFallback>HG</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-1">
        <p>Hollis Grant</p>
        <p className="text-muted-foreground">
          Design engineer on the payments team.
        </p>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarIcon className="size-3.5" aria-hidden="true" />
          Joined March 2021
        </p>
      </div>
    </div>
  )
}

export default function HoverCardDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="max-w-sm">
          <div className="text-sm text-muted-foreground">
            Reviewed by{" "}
            <HoverCard>
              <HoverCardTrigger
                href="#hover-card-demo-inline"
                render={<a className={link} />}
              >
                Hollis Grant
              </HoverCardTrigger>
              <HoverCardContent>
                <Profile />
              </HoverCardContent>
            </HoverCard>{" "}
            and merged into the release branch on Tuesday.
          </div>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Sides"
          layout="stack"
          note="Use Pin open in the header to hold the cards in Sides, Align and Arrow open."
        >
          {sides.map(({ side, room, pad }) => (
            <Case key={side} label={side} className={room}>
              <div className={pad}>
                <Pinned>
                  {(pin) => (
                    <HoverCard open={pin.open}>
                      <HoverCardTrigger
                        href="#hover-card-demo-hollis"
                        render={<a className={link} />}
                      >
                        @hollis
                      </HoverCardTrigger>
                      <HoverCardContent side={side}>
                        <Profile />
                      </HoverCardContent>
                    </HoverCard>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Align"
          layout="stack"
          note="side bottom, on a long link."
        >
          {aligns.map((align) => (
            <Case key={align} label={align}>
              <div className="in-data-room:pb-20">
                <Pinned>
                  {(pin) => (
                    <HoverCard open={pin.open}>
                      <HoverCardTrigger
                        href="#hover-card-demo-release"
                        render={<a className={link} />}
                      >
                        Release notes for version 4.2, published last week
                      </HoverCardTrigger>
                      <HoverCardContent align={align} className="w-56">
                        <p>align {align}</p>
                        <p className="text-muted-foreground">
                          Lines up with the link’s {align}.
                        </p>
                      </HoverCardContent>
                    </HoverCard>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Arrow" layout="stack" note="sideOffset 10.">
          {sides.map(({ side, room, pad }) => (
            <Case key={side} label={side} className={room}>
              <div className={pad}>
                <Pinned>
                  {(pin) => (
                    <HoverCard open={pin.open}>
                      <HoverCardTrigger
                        href="#hover-card-demo-hollis"
                        render={<a className={link} />}
                      >
                        @hollis
                      </HoverCardTrigger>
                      <HoverCardContent side={side} sideOffset={10}>
                        <HoverCardArrow />
                        <Profile />
                      </HoverCardContent>
                    </HoverCard>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Content">
          <Case label="very little · w-auto">
            <HoverCard>
              <HoverCardTrigger
                href="#hover-card-demo-short"
                render={<a className={link} />}
              >
                Short
              </HoverCardTrigger>
              <HoverCardContent className="w-auto">Archived</HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="long text">
            <HoverCard>
              <HoverCardTrigger
                href="#hover-card-demo-long"
                render={<a className={link} />}
              >
                Long
              </HoverCardTrigger>
              <HoverCardContent>
                <p>Billing migration</p>
                <p className="text-muted-foreground">
                  Moves every workspace from monthly invoices to usage-based
                  billing. Workspaces on annual plans keep their current terms
                  until renewal, and anyone with an open invoice is migrated
                  once it is paid. Support has a script for the questions we
                  expect.
                </p>
              </HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="unbroken string">
            <HoverCard>
              <HoverCardTrigger
                href="#hover-card-demo-url"
                render={<a className={link} />}
              >
                URL
              </HoverCardTrigger>
              <HoverCardContent>
                https://example.com/files/0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a
              </HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="className w-80">
            <HoverCard>
              <HoverCardTrigger
                href="#hover-card-demo-wide"
                render={<a className={link} />}
              >
                Wide
              </HoverCardTrigger>
              <HoverCardContent className="w-80">
                <Profile />
              </HoverCardContent>
            </HoverCard>
          </Case>
        </Pattern>
        <Pattern
          title="Triggers"
          note="The trigger is a link: pressing it navigates, hover or focus opens the card."
        >
          <Case label="unstyled trigger">
            <HoverCard>
              <HoverCardTrigger href="#hover-card-demo-plain">
                @hollis
              </HoverCardTrigger>
              <HoverCardContent>
                <Profile />
              </HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="delay 0 · closeDelay 0">
            <HoverCard delay={0} closeDelay={0}>
              <HoverCardTrigger
                href="#hover-card-demo-instant"
                render={<a className={link} />}
              >
                Instant
              </HoverCardTrigger>
              <HoverCardContent>
                <Profile />
              </HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="delay 1000">
            <HoverCard delay={1000}>
              <HoverCardTrigger
                href="#hover-card-demo-slow"
                render={<a className={link} />}
              >
                Slow
              </HoverCardTrigger>
              <HoverCardContent>
                <Profile />
              </HoverCardContent>
            </HoverCard>
          </Case>
          <Case label="disabled">
            <HoverCard disabled>
              <HoverCardTrigger
                href="#hover-card-demo-disabled"
                render={<a className={link} />}
              >
                Disabled
              </HoverCardTrigger>
              <HoverCardContent>Never opens</HoverCardContent>
            </HoverCard>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
