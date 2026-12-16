"use client"

import * as React from "react"
import { CircleCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const today = "2026-10-16"
const defaultTimes = ["9 AM", "10:30 AM", "1 PM", "2:30 PM", "4 PM"]

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })

export default function Schedule({
  times = defaultTimes,
}: {
  times?: string[]
}) {
  const [date, setDate] = React.useState<string | null>("2026-10-20")
  const [time, setTime] = React.useState<string | null>(null)
  const [booked, setBooked] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Book a call</CardTitle>
        <CardDescription>
          30 minutes with Ines, on weekdays. Times are Pacific.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start">
          <p role="status">
            {booked && date ? (
              <span className="mb-3 flex items-center gap-2">
                <CircleCheckIcon
                  aria-hidden="true"
                  className="size-4 text-success"
                />
                {longDate(date)} at {time}
              </span>
            ) : null}
          </p>
          {booked ? null : (
            <div className="mb-4 flex flex-col items-start gap-4">
              <Calendar
                today={today}
                min={today}
                unavailable={[{ weekday: [0, 6] }]}
                value={date}
                onValueChange={(next) => {
                  setDate(next)
                  setTime(null)
                }}
              />
              {times.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No times are left on this day.
                </p>
              ) : (
                <ToggleGroup
                  aria-label={date ? `Time on ${longDate(date)}` : "Time"}
                  variant="outline"
                  size="sm"
                  spacing={1}
                  disabled={date === null}
                  value={time ? [time] : []}
                  onValueChange={(next) => setTime(next[0] ?? null)}
                  className="flex-wrap"
                >
                  {times.map((item) => (
                    <ToggleGroupItem key={item} value={item}>
                      {item}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              )}
            </div>
          )}
          <Button
            variant={booked ? "outline" : "default"}
            disabled={date === null || time === null}
            focusableWhenDisabled
            onClick={() => setBooked(!booked)}
          >
            {booked ? "Change" : "Book"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
