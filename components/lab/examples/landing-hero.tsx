"use client"

import { Button } from "@/components/ui/button"
import { Marquee } from "@/components/ui/marquee"
import { Video } from "@/components/ui/video"

const clients = [
  "Northwind",
  "Halcyon",
  "Juniper & Co",
  "Atlas Freight",
  "Meridian",
  "Copperline",
]

export default function LandingHero({
  video = {
    webm: "/lab/art/clouds.webm",
    mp4: "/lab/art/clouds.mp4",
    poster: "/lab/art/clouds-poster.jpg",
  },
  logos = clients,
}: {
  /** A short, silent loop and the frame to show before it plays. */
  video?: { webm: string; mp4: string; poster: string }
  /** Names, or swap the spans below for logo images. */
  logos?: string[]
}) {
  return (
    <section className="flex flex-col gap-8 overflow-hidden rounded-xl border bg-card py-8 text-card-foreground">
      <div className="flex flex-col items-start gap-4 px-5 sm:px-6">
        <h3 className="max-w-md text-3xl leading-tight tracking-tight text-balance">
          Weather data{" "}
          <span className="block text-muted-foreground">you can build on.</span>
        </h3>
        <p className="max-w-md text-pretty text-muted-foreground">
          Forecasts for any point on Earth, every 15 minutes, from one simple
          API.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button>Start free</Button>
          <Button variant="outline">Read the docs</Button>
        </div>
      </div>
      <div className="px-5 sm:px-6">
        {/* Plays muted once on screen. With reduced motion it waits on the poster. */}
        <Video
          autoPlay
          loop
          muted
          poster={video.poster}
          aria-label="Clouds moving over a ridge"
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </Video>
      </div>
      <div className="flex flex-col gap-3">
        <p className="px-5 text-sm text-muted-foreground sm:px-6">
          Used by teams at
        </p>
        <Marquee fade>
          {logos.map((name) => (
            <span
              key={name}
              className="text-base tracking-tight whitespace-nowrap text-muted-foreground"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
