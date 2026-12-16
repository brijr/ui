"use client"

import * as React from "react"

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarMonths,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
} from "@/components/ui/calendar"

import { Case, Demo, Pattern } from "../demo"

const today = "2026-10-16"

export default function CalendarDemo() {
  const [range, setRange] = React.useState<[string, string] | null>([
    "2026-10-12",
    "2026-10-18",
  ])

  return (
    <>
      <Demo title="Example" preview="card">
        <Calendar
          mode="range"
          today={today}
          value={range}
          onValueChange={setRange}
        />
        <p className="text-sm text-muted-foreground tabular-nums">
          {range ? `${range[0]} to ${range[1]}` : "No dates"}
        </p>
      </Demo>
      <Demo
        title="Modes"
        note="The default header and grid fit the same column. On touch screens, seven days share up to 308px. Dates are ISO strings, and the value’s type follows the mode."
      >
        <Case label="single">
          <Calendar today={today} defaultValue="2026-10-20" />
        </Case>
        <Case label="multiple">
          <Calendar
            mode="multiple"
            today={today}
            defaultValue={["2026-10-05", "2026-10-07", "2026-10-21"]}
          />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Months" layout="stack">
          <Case label="months 2 · range">
            <Calendar
              mode="range"
              months={2}
              pageBy="page"
              today={today}
              defaultValue={["2026-10-26", "2026-11-05"]}
            />
          </Case>
          <Case label="fixedWeeks false · weekStartsOn 1 · no outside days">
            <Calendar
              fixedWeeks={false}
              showOutsideDays={false}
              weekStartsOn={1}
              today={today}
              defaultMonth="2026-10"
            />
          </Case>
        </Pattern>
        <Pattern title="States">
          <Case label="min · max">
            <Calendar today={today} min="2026-10-08" max="2026-10-24" />
          </Case>
          <Case label="unavailable weekends">
            <Calendar today={today} unavailable={[{ weekday: [0, 6] }]} />
          </Case>
          <Case label="disabled">
            <Calendar today={today} disabled defaultValue={today} />
          </Case>
          <Case label="readOnly">
            <Calendar today={today} readOnly defaultValue="2026-10-20" />
          </Case>
        </Pattern>
        <Pattern title="Parts">
          <Case label="month and year selects">
            <Calendar
              today={today}
              defaultMonth="1990-06"
              min="1920-01-01"
              max="2026-10-16"
            >
              <CalendarHeader>
                <CalendarPrevious />
                <CalendarHeading className="sr-only" />
                <div className="flex gap-1">
                  <CalendarMonthSelect />
                  <CalendarYearSelect />
                </div>
                <CalendarNext />
              </CalendarHeader>
              <CalendarGrid />
            </Calendar>
          </Case>
          <Case label="weekdays · weeks · days">
            <Calendar today={today} defaultValue="2026-10-20">
              <CalendarHeader />
              <CalendarGrid>
                <CalendarWeekdays>
                  {(index) => <CalendarWeekday index={index} />}
                </CalendarWeekdays>
                <CalendarWeeks>
                  {(cell) => <CalendarDay value={cell.date} />}
                </CalendarWeeks>
              </CalendarGrid>
            </Calendar>
          </Case>
          <Case label="CalendarMonths · stacked">
            <Calendar months={2} today={today} defaultMonth="2026-10">
              <CalendarMonths count={2} className="flex-col" />
            </Calendar>
          </Case>
          <Case label="locale de">
            <Calendar today={today} locale="de" defaultValue="2026-10-20" />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
