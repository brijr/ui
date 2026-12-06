"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"

import { Case, Demo } from "../demo"

const values = [0, 33, 66, 100] as const

function Changing() {
  const [value, setValue] = React.useState<number | null>(20)

  return (
    <>
      <Progress value={value}>
        <ProgressLabel>Uploading files</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setValue((n) => Math.min((n ?? 0) + 20, 100))}
        >
          Add 20
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue(0)}>
          Reset
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue(null)}>
          Indeterminate
        </Button>
      </div>
    </>
  )
}

export default function ProgressDemo() {
  return (
    <>
      <Demo title="Value" layout="stack">
        {values.map((value) => (
          <Case
            key={value}
            label={`value={${value}}`}
            className="w-full max-w-sm"
          >
            <Progress value={value} aria-label={`Upload at ${value}%`} />
          </Case>
        ))}
        <Case label="value={null} · indeterminate" className="w-full max-w-sm">
          <Progress value={null} aria-label="Upload, indeterminate" />
        </Case>
      </Demo>

      <Demo
        title="Label and value"
        layout="stack"
        note="ProgressLabel names the bar; ProgressValue shows the formatted value and is empty while indeterminate."
      >
        {values.map((value) => (
          <Case
            key={value}
            label={`ProgressLabel · ProgressValue · ${value}`}
            className="w-full max-w-sm"
          >
            <Progress value={value}>
              <ProgressLabel>Uploading files</ProgressLabel>
              <ProgressValue />
            </Progress>
          </Case>
        ))}
        <Case
          label="ProgressLabel · ProgressValue · null"
          className="w-full max-w-sm"
        >
          <Progress value={null}>
            <ProgressLabel>Preparing export</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
        <Case label="ProgressLabel only" className="w-full max-w-sm">
          <Progress value={40}>
            <ProgressLabel>Indexing repository</ProgressLabel>
          </Progress>
        </Case>
        <Case label="long label" className="w-full max-w-xs">
          <Progress value={72}>
            <ProgressLabel>
              Copying 1,284 files from the archive to the shared workspace
            </ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
      </Demo>

      <Demo title="Range and format" layout="stack">
        <Case label="min={1} max={5} value={3}" className="w-full max-w-sm">
          <Progress value={3} min={1} max={5}>
            <ProgressLabel>Account setup, step 3 of 5</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
        <Case
          label="ProgressValue children · getValueLabel"
          className="w-full max-w-sm"
        >
          <Progress
            value={3}
            max={12}
            getValueLabel={(value, details) =>
              `${value} of ${details.max} files, ${details.formatted}`
            }
          >
            <ProgressLabel>Copying files</ProgressLabel>
            <ProgressValue>3 of 12</ProgressValue>
          </Progress>
        </Case>
        <Case label='format · unit "gigabyte"' className="w-full max-w-sm">
          <Progress
            value={4.2}
            max={10}
            format={{ style: "unit", unit: "gigabyte" }}
          >
            <ProgressLabel>Downloading</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
      </Demo>

      <Demo
        title="Parts"
        layout="stack"
        note="Progress adds a ProgressTrack after its children unless one of its direct children is a ProgressTrack, or track is passed. track takes the element to render, or null for none; use track={null} when your track sits inside a wrapper. ProgressTrack fills itself with a ProgressIndicator unless it has children."
      >
        <Case
          label='<ProgressTrack className="h-1" /> as a child · one track'
          className="w-full max-w-sm"
        >
          <Progress value={50}>
            <ProgressLabel>Syncing</ProgressLabel>
            <ProgressTrack className="h-1" />
          </Progress>
        </Case>
        <Case
          label='track={<ProgressTrack className="h-3" />}'
          className="w-full max-w-sm"
        >
          <Progress
            value={50}
            aria-label="Sync thick"
            track={<ProgressTrack className="h-3" />}
          />
        </Case>
        <Case
          label="ProgressTrack first · label below"
          className="w-full max-w-sm"
        >
          <Progress value={50}>
            <ProgressTrack />
            <ProgressLabel>Syncing</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
        <Case
          label="track={null} · ProgressTrack inside a wrapper"
          className="w-full max-w-sm"
        >
          <Progress value={50} track={null}>
            <ProgressLabel>Syncing</ProgressLabel>
            <ProgressValue />
            <div className="flex w-full items-center gap-3">
              <ProgressTrack />
              <span className="text-xs text-muted-foreground">2 min left</span>
            </div>
          </Progress>
        </Case>
        <Case
          label="ProgressTrack · ProgressIndicator children"
          className="w-full max-w-sm"
        >
          <Progress value={50} aria-label="Sync, own indicator">
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
        </Case>
        <Case label="track={null} · value only" className="w-full max-w-sm">
          <Progress value={50} track={null}>
            <ProgressLabel>Syncing</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Case>
      </Demo>

      <Demo title="Width">
        <Case label="w-24" className="w-24">
          <Progress value={60} aria-label="Narrow" />
        </Case>
        <Case label="w-48" className="w-48">
          <Progress value={60} aria-label="Medium" />
        </Case>
        <Case label="w-full" className="w-full">
          <Progress value={60} aria-label="Full width" />
        </Case>
      </Demo>

      <Demo
        title="Changes"
        layout="stack"
        note="The fill slides to each new value over --duration-layout, and jumps under reduced motion. Indeterminate sweeps at a constant speed; under reduced motion it pulses in place."
      >
        <Case label="value changes" className="w-full max-w-sm">
          <Changing />
        </Case>
      </Demo>
    </>
  )
}
