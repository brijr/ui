"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Video, VideoControl, YouTubeEmbed } from "@/components/ui/video"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const poster = art.clouds.poster

function Sources() {
  return (
    <>
      <source src={art.clouds.webm} type="video/webm" />
      <source src={art.clouds.mp4} type="video/mp4" />
    </>
  )
}

/** Remounts the embed, so it shows its thumbnail again. */
function Embed() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <YouTubeEmbed
        key={round}
        videoId="aqz-KE-bpKQ"
        title="Big Buck Bunny"
        poster={art.hudson.src}
      />
      <Button
        size="sm"
        variant="outline"
        onClick={() => setRound((n) => n + 1)}
      >
        Reset
      </Button>
    </div>
  )
}

export default function VideoDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-80">
          <Video autoPlay loop poster={poster} width={960} height={540}>
            <Sources />
          </Video>
        </div>
      </Demo>
      <Demo
        title="Shape"
        note="The box keeps its shape before the file loads. The clip is 16 / 9; other ratios crop it."
      >
        <Case label="ratio={1}" className="w-48 self-end">
          <Video poster={poster} ratio={1}>
            <Sources />
          </Video>
        </Case>
        <Case label="ratio={4 / 5}" className="w-48 self-end">
          <Video poster={poster} ratio={4 / 5}>
            <Sources />
          </Video>
        </Case>
        <Case label="control at the top" className="w-48 self-end">
          <Video
            poster={poster}
            ratio={4 / 5}
            control={<VideoControl className="top-3 bottom-auto" />}
          >
            <Sources />
          </Video>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Autoplay"
          note="The frame keeps its ratio as the poster gives way to video. Plays muted and inline in view and pauses offscreen. Pause the example above, scroll away and back: it stays paused."
        >
          <Case label="control={null} · decorative" className="w-80">
            <Video autoPlay loop poster={poster} control={null}>
              <Sources />
            </Video>
          </Case>
        </Pattern>
        <Pattern
          title="Reduced motion"
          note="With Reduce motion on in the system settings, the autoplay clips above don’t start. They wait on the poster with Play in the corner, and play when pressed."
        >
          <Case label="poster · no autoplay" className="w-80">
            <Video poster={poster} ratio={16 / 9}>
              <Sources />
            </Video>
          </Case>
          <Case label="no poster · first frame" className="w-80">
            <Video ratio={16 / 9}>
              <Sources />
            </Video>
          </Case>
        </Pattern>
        <Pattern
          title="YouTube embed"
          note="Only the thumbnail loads at first. Play loads youtube-nocookie.com and focuses the player. Reset restores the thumbnail."
        >
          <Case label="press to load" className="w-full max-w-xl">
            <Embed />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
