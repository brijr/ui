"use client"

import * as React from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DatePicker,
  createDatePickerController,
} from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Range = [string, string]

// Fixed, so the server and the browser show the same numbers.
const today = "2026-11-14"

const dayOf = (date: string) => Date.parse(`${date}T00:00:00Z`) / 86_400_000
const dateOf = (day: number) =>
  new Date(day * 86_400_000).toISOString().slice(0, 10)

const presets: { value: string; range: Range }[] = [
  { value: "7D", range: [dateOf(dayOf(today) - 6), today] },
  { value: "30D", range: [dateOf(dayOf(today) - 29), today] },
  { value: "90D", range: [dateOf(dayOf(today) - 89), today] },
  { value: "YTD", range: ["2026-01-01", today] },
]

// Sunday first: weekends sell less.
const weekdays = [0.55, 1.05, 1.12, 1.1, 1.08, 0.98, 0.62]

/** One day's sales: a weekday pattern, steady growth and some noise. */
function sales(day: number) {
  const noise = ((day * 248) % 997) / 997
  const growth = 1 + (day - dayOf("2026-01-01")) / 1000
  return weekdays[(day + 4) % 7] * growth * (0.8 + 0.4 * noise)
}

function sum(first: number, last: number) {
  let total = 0
  for (let day = first; day <= last; day++) total += sales(day)
  return total
}

// Scaled so the last 30 days come to $48,210.
const scale = 48210 / sum(dayOf(today) - 29, dayOf(today))

/** Revenue for a range, and for the same number of days before it. */
function revenue([start, end]: Range) {
  const first = dayOf(start)
  const last = dayOf(end)
  const days = last - first + 1
  return {
    current: Math.round(sum(first, last) * scale),
    previous: Math.round(sum(first - days, first - 1) * scale),
  }
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
})

export default function ReportRange() {
  const [range, setRange] = React.useState<Range | null>(presets[1].range)
  // Presets set the picker through this, so clearing one of its dates keeps the other.
  const [picker] = React.useState(() => createDatePickerController())
  const preset = presets.find(
    (item) => item.range[0] === range?.[0] && item.range[1] === range?.[1]
  )
  const result = range ? revenue(range) : null
  const change = result
    ? (result.current - result.previous) / result.previous
    : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Revenue</CardTitle>
        <CardAction>
          <ToggleGroup
            size="sm"
            variant="outline"
            aria-label="Range"
            deselectable={false}
            value={preset ? [preset.value] : []}
            onValueChange={(next) => {
              const chosen = presets.find((item) => item.value === next[0])
              if (chosen) picker.setValue(chosen.range)
            }}
          >
            {presets.map((item) => (
              <ToggleGroupItem key={item.value} value={item.value}>
                {item.value}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-3xl tabular-nums">
              {result ? dollars.format(result.current) : "–"}
            </p>
            {result ? (
              <p className="text-muted-foreground">
                <span
                  dir="ltr"
                  data-down={change < 0 || undefined}
                  className="text-success tabular-nums data-down:text-destructive"
                >
                  {percent.format(change)}
                </span>{" "}
                vs previous period
              </p>
            ) : (
              <p className="text-muted-foreground">
                Pick a start and an end date.
              </p>
            )}
          </div>
          <Field>
            <FieldLabel>Dates</FieldLabel>
            <DatePicker
              mode="range"
              today={today}
              max={today}
              locale="en-US"
              controller={picker}
              defaultValue={presets[1].range}
              onValueChange={setRange}
            />
          </Field>
        </div>
      </CardContent>
    </Card>
  )
}
