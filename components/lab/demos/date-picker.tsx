"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { CalendarMonths } from "@/components/ui/calendar"
import {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
} from "@/components/ui/date-picker"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const today = "2026-10-16"

export default function DatePickerDemo() {
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <Field className="w-full">
            <FieldLabel>Due date</FieldLabel>
            <DatePicker today={today}>
              <DatePickerGroup>
                <DatePickerInput />
                <DatePickerTrigger />
              </DatePickerGroup>
              <DatePickerHint />
              <DatePickerContent />
            </DatePicker>
          </Field>
        </div>
      </Demo>
      <Demo layout="compare" title="States" resettable>
        <div className="w-48 max-w-full">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <DatePicker today={today} defaultValue={today} />
          </Field>
        </div>
        <div className="w-48 max-w-full">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <DatePicker today={today} readOnly defaultValue={today} />
          </Field>
        </div>
        <div className="w-48 max-w-full">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <DatePicker today={today} defaultValue={today} />
            <FieldError>That day is booked.</FieldError>
          </Field>
        </div>
        <Case label="min · max" className="w-48">
          <Field className="w-full">
            <FieldLabel>This week</FieldLabel>
            <DatePicker today={today} min="2026-10-11" max="2026-10-17" />
          </Field>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Parts"
          note="Use Pin open in the header to hold this calendar open. Type a date and press Enter, or choose one."
        >
          <Case label="all parts · open" className="w-56 in-data-room:mb-96">
            <Pinned>
              {(pin) => (
                <DatePicker
                  today={today}
                  defaultValue="2026-10-20"
                  open={pin.open}
                >
                  <DatePickerGroup>
                    <DatePickerInput aria-label="Due date" />
                    <DatePickerClear />
                    <DatePickerTrigger />
                  </DatePickerGroup>
                  <DatePickerHint />
                  <DatePickerContent>
                    <CalendarMonths />
                    <div className="flex gap-1">
                      <DatePickerPreset value="2026-10-16">
                        Today
                      </DatePickerPreset>
                      <DatePickerPreset value="2026-10-23">
                        In a week
                      </DatePickerPreset>
                    </div>
                  </DatePickerContent>
                </DatePicker>
              )}
            </Pinned>
          </Case>
        </Pattern>
        <Pattern
          title="In a Field"
          note="Empty, it renders the field and the calendar."
        >
          <Case label="range · months 2" className="w-72">
            <Field className="w-full">
              <FieldLabel>Stay</FieldLabel>
              <DatePicker
                mode="range"
                months={2}
                today={today}
                defaultValue={["2026-10-20", "2026-10-24"]}
              />
            </Field>
          </Case>
          <Case label="format hint · placeholder" className="w-56">
            <DatePicker today={today}>
              <DatePickerGroup>
                <DatePickerInput aria-label="Birthday" placeholder="Birthday" />
                <DatePickerTrigger />
              </DatePickerGroup>
              <DatePickerHint>
                {(state) => `Like ${state.example}`}
              </DatePickerHint>
              <DatePickerContent />
            </DatePicker>
          </Case>
          <Case label="range · presets" className="w-72">
            <DatePicker mode="range" today={today}>
              <DatePickerGroup startLabel="From" endLabel="To" />
              <DatePickerContent>
                <CalendarMonths />
                <div className="flex gap-1">
                  <DatePickerPreset value={["2026-10-10", "2026-10-16"]}>
                    Last 7 days
                  </DatePickerPreset>
                  <DatePickerPreset value={["2026-10-01", "2026-10-31"]}>
                    This month
                  </DatePickerPreset>
                </div>
              </DatePickerContent>
            </DatePicker>
          </Case>
          <Case label="presentation sheet" className="w-56">
            <Field className="w-full">
              <FieldLabel>Sheet</FieldLabel>
              <DatePicker today={today} presentation="sheet" />
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(`Submitted ${data.get("due")}.`)
            }}
          >
            <Field name="due" className="w-56">
              <FieldLabel>Due date</FieldLabel>
              <DatePicker required today={today} />
              <FieldDescription>When the work is finished.</FieldDescription>
              <FieldError match="valueMissing">Enter a date.</FieldError>
              <FieldError match="customError">
                Enter a date, like 12/31/2026.
              </FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Save
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">{sent}</output>
            </div>
          </form>
        </Pattern>
      </Demo>
    </>
  )
}
