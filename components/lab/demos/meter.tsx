"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/meter"

import { Case, Demo, Pattern } from "../demo"

const values = [0, 25, 68, 100] as const

function Controlled() {
  const [used, setUsed] = React.useState(120)

  return (
    <div className="flex w-full flex-col gap-3">
      <Meter
        value={used}
        max={250}
        format={{ style: "unit", unit: "gigabyte" }}
      >
        <MeterLabel>Storage used</MeterLabel>
        <MeterValue />
      </Meter>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setUsed((value) => Math.max(0, value - 30))}
        >
          Free 30 GB
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setUsed((value) => Math.min(250, value + 30))}
        >
          Use 30 GB
        </Button>
      </div>
    </div>
  )
}

export default function MeterDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full max-w-sm">
          <Meter value={720} min={300} max={850} format={{ style: "decimal" }}>
            <MeterLabel>Credit score</MeterLabel>
            <MeterValue />
          </Meter>
        </div>
      </Demo>
      <Demo
        title="Value"
        layout="compare"
        note="A meter shows a reading within a known range, like storage or a quota. For a task working toward done, use Progress."
      >
        {values.map((value) => (
          <Case
            key={value}
            label={`value={${value}}`}
            className="w-full max-w-sm"
          >
            <Meter value={value} aria-label={`Quota at ${value}%`} />
          </Case>
        ))}
        <Case label="value={140} · clamped to max" className="w-full max-w-sm">
          <Meter value={140} aria-label="Quota over the limit" />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Label and value"
          layout="stack"
          note="MeterLabel names the meter; MeterValue shows the formatted value and is hidden from screen readers, which read it from the meter."
        >
          {values.map((value) => (
            <Case
              key={value}
              label={`MeterLabel · MeterValue · ${value}`}
              className="w-full max-w-sm"
            >
              <Meter value={value}>
                <MeterLabel>Seats used</MeterLabel>
                <MeterValue />
              </Meter>
            </Case>
          ))}
          <Case label="long label" className="w-full max-w-xs">
            <Meter value={72}>
              <MeterLabel>
                Monthly API requests across every workspace in the organization
              </MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
        </Pattern>
        <Pattern title="Range and format" layout="stack">
          <Case label='format · unit "gigabyte"' className="w-full max-w-sm">
            <Meter
              value={120}
              max={250}
              format={{ style: "unit", unit: "gigabyte" }}
            >
              <MeterLabel>Storage</MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
          <Case label='format · currency "USD"' className="w-full max-w-sm">
            <Meter
              value={1840}
              max={2500}
              format={{
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }}
            >
              <MeterLabel>Budget</MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
          <Case label="format · function" className="w-full max-w-sm">
            <Meter
              value={18}
              max={25}
              format={(seats) => `${seats} of 25 seats`}
            >
              <MeterLabel>Seats</MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
          <Case label='locale="de-DE"' className="w-full max-w-sm">
            <Meter value={40} locale="de-DE">
              <MeterLabel lang="de">Auslastung</MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
          <Case
            label="MeterValue children · getValueLabel"
            className="w-full max-w-sm"
          >
            <Meter
              value={750}
              max={1000}
              getValueLabel={(value, details) =>
                `${value} of ${details.max} requests, ${details.formatted}`
              }
            >
              <MeterLabel>API requests</MeterLabel>
              <MeterValue>750 / 1,000</MeterValue>
            </Meter>
          </Case>
          <Case
            label="controlled · value from state"
            className="w-full max-w-sm"
          >
            <Controlled />
          </Case>
        </Pattern>
        <Pattern
          title="Parts"
          layout="stack"
          note="Supply MeterTrack as a direct child or through track. Pass null to omit it. An empty track renders MeterIndicator."
        >
          <Case
            label='<MeterTrack className="h-1" /> as a child'
            className="w-full max-w-sm"
          >
            <Meter value={50}>
              <MeterLabel>Battery</MeterLabel>
              <MeterTrack className="h-1" />
            </Meter>
          </Case>
          <Case
            label='track={<MeterTrack className="h-3" />}'
            className="w-full max-w-sm"
          >
            <Meter
              value={50}
              aria-label="Battery, thick"
              track={<MeterTrack className="h-3" />}
            />
          </Case>
          <Case
            label="MeterTrack first · label below"
            className="w-full max-w-sm"
          >
            <Meter value={50}>
              <MeterTrack />
              <MeterLabel>Battery</MeterLabel>
              <MeterValue />
            </Meter>
          </Case>
          <Case
            label="track={null} · MeterTrack inside a wrapper"
            className="w-full max-w-sm"
          >
            <Meter value={50} track={null}>
              <MeterLabel>Battery</MeterLabel>
              <MeterValue />
              <div className="flex w-full items-center gap-3">
                <MeterTrack />
                <span className="shrink-0 text-xs text-muted-foreground">
                  4 h left
                </span>
              </div>
            </Meter>
          </Case>
          <Case
            label="MeterTrack · MeterIndicator children"
            className="w-full max-w-sm"
          >
            <Meter value={50} aria-label="Battery, own indicator">
              <MeterTrack>
                <MeterIndicator />
              </MeterTrack>
            </Meter>
          </Case>
          <Case label="dir=rtl" className="w-full max-w-sm">
            <div dir="rtl" className="w-full">
              <Meter value={30}>
                <MeterLabel>Battery</MeterLabel>
                <MeterValue />
              </Meter>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Width">
          <Case label="w-24" className="w-24">
            <Meter value={60} aria-label="Narrow" />
          </Case>
          <Case label="w-48" className="w-48">
            <Meter value={60} aria-label="Medium" />
          </Case>
          <Case label="w-full" className="w-full">
            <Meter value={60} aria-label="Full width" />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
