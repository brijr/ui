"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DateInput,
  DateInputSegment,
  createDateInputController,
} from "@/components/ui/date-input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"

import { Case, Demo, Pattern } from "../demo"

export default function DateInputDemo() {
  const [value, setValue] = React.useState<string | null>("2026-11-02")
  const [controller] = React.useState(createDateInputController)
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-44">
          <Field className="w-full">
            <FieldLabel>Start date</FieldLabel>
            <DateInput defaultValue="2026-11-02" />
          </Field>
        </div>
      </Demo>
      <Demo layout="compare" title="States">
        <Case label="disabled" className="w-44">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <DateInput defaultValue="2026-11-02" />
          </Field>
        </Case>
        <Case label="readOnly" className="w-44">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <DateInput readOnly defaultValue="2026-11-02" />
          </Field>
        </Case>
        <Case label="invalid" className="w-44">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <DateInput defaultValue="2026-11-02" />
            <FieldError>That day is booked.</FieldError>
          </Field>
        </Case>
        <Case label="min · max, out of range" className="w-44">
          <Field className="w-full">
            <FieldLabel>Check-in</FieldLabel>
            <DateInput
              min="2026-01-01"
              max="2026-12-31"
              defaultValue="2027-01-04"
            />
            <FieldDescription>Any day in 2026.</FieldDescription>
          </Field>
        </Case>
        <Case label="unavailable weekends" className="w-44">
          <Field className="w-full">
            <FieldLabel>Delivery</FieldLabel>
            <DateInput
              unavailable={{ weekday: [0, 6] }}
              defaultValue="2026-11-07"
            />
            <FieldDescription>Weekdays only.</FieldDescription>
          </Field>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In a Field"
          note="Click a part and type digits; each part moves on as it fills. ArrowUp and ArrowDown step the part you are on."
        >
          <Case label="empty · placeholder" className="w-44">
            <Field className="w-full">
              <FieldLabel>Birthday</FieldLabel>
              <DateInput />
              <FieldDescription>We send a card on the day.</FieldDescription>
            </Field>
          </Case>
          <Case label='granularity="minute"' className="w-64">
            <Field className="w-full">
              <FieldLabel>Departure</FieldLabel>
              <DateInput granularity="minute" defaultValue="2026-11-02T14:30" />
            </Field>
          </Case>
          <Case label='locale="de-DE"' className="w-44">
            <Field className="w-full">
              <FieldLabel>Datum</FieldLabel>
              <DateInput locale="de-DE" defaultValue="2026-11-02" />
            </Field>
          </Case>
        </Pattern>
        <Pattern
          title="Controlled"
          note="The value stays null until every part holds something."
        >
          <Case label="value · onValueChange" className="w-56">
            <Field className="w-full">
              <FieldLabel>Due date</FieldLabel>
              <DateInput value={value} onValueChange={setValue} />
              <FieldDescription>
                <code className="font-mono">{JSON.stringify(value)}</code>
              </FieldDescription>
            </Field>
          </Case>
          <Case label="controller" className="w-64">
            <Field className="w-full">
              <FieldLabel>Reminder</FieldLabel>
              <DateInput controller={controller} />
            </Field>
            <div className="flex gap-2">
              <Button
                size="xs"
                variant="outline"
                onClick={() => controller.setValue("2026-12-25")}
              >
                Christmas
              </Button>
              <Button
                size="xs"
                variant="outline"
                onClick={() => controller.clear()}
              >
                Clear
              </Button>
              <Button
                size="xs"
                variant="ghost"
                onClick={() => controller.focus("year")}
              >
                Focus year
              </Button>
            </div>
          </Case>
          <Case label="custom segments" className="w-44">
            <Field className="w-full">
              <FieldLabel>Start date</FieldLabel>
              <DateInput defaultValue="2026-11-02">
                {({ segments }) =>
                  segments.map((segment) =>
                    segment.editable ? (
                      <DateInputSegment key={segment.key} segment={segment} />
                    ) : (
                      <DateInputSegment key={segment.key} segment={segment}>
                        –
                      </DateInputSegment>
                    )
                  )
                }
              </DateInput>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(`Submitted ${data.get("birthday")}.`)
            }}
            onReset={() => setSent("")}
          >
            <Field name="birthday" className="w-44">
              <FieldLabel>Birthday</FieldLabel>
              <DateInput required defaultValue="1990-04-12" max="2026-12-31" />
              <FieldError match="valueMissing">Enter a date.</FieldError>
              <FieldError match="customError">Finish the date.</FieldError>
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
