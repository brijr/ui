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

import { Case, Demo, Pattern } from "../demo"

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
      <Demo
        title="Example"
        anchor="changes"
        note="The fill moves over --duration-layout. Reduced motion snaps to the new value and pulses in place for an unknown total."
        preview="card"
      >
        <div className="flex w-full max-w-sm flex-col gap-4">
          <Changing />
        </div>
      </Demo>
      <Demo title="Value" layout="compare">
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
      <Demo title="Patterns" layout="patterns">
        <Pattern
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
        </Pattern>
        <Pattern title="Range and format" layout="stack">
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
        </Pattern>
        <Pattern
          title="Parts"
          layout="stack"
          note="Supply ProgressTrack directly or through track. Use track={null} for a nested track. An empty track renders ProgressIndicator."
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
                <span className="text-xs text-muted-foreground">
                  2 min left
                </span>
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
        </Pattern>
        <Pattern title="Width">
          <Case label="w-24" className="w-24">
            <Progress value={60} aria-label="Narrow" />
          </Case>
          <Case label="w-48" className="w-48">
            <Progress value={60} aria-label="Medium" />
          </Case>
          <Case label="w-full" className="w-full">
            <Progress value={60} aria-label="Full width" />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
