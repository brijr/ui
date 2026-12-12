"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  TimeInput,
  TimeInputSegment,
  createTimeInputController,
} from "@/components/ui/time-input"

import { Case, Demo, Pattern } from "../demo"

export default function TimeInputDemo() {
  const [value, setValue] = React.useState<string | null>("09:30")
  const [controller] = React.useState(createTimeInputController)
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-36">
          <Field className="w-full">
            <FieldLabel>Meeting time</FieldLabel>
            <TimeInput defaultValue="09:30" />
          </Field>
        </div>
      </Demo>
      <Demo layout="compare" title="States">
        <Case label="disabled" className="w-36">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <TimeInput defaultValue="09:30" />
          </Field>
        </Case>
        <Case label="readOnly" className="w-36">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <TimeInput readOnly defaultValue="09:30" />
          </Field>
        </Case>
        <Case label="invalid" className="w-36">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <TimeInput defaultValue="09:30" />
            <FieldError>That slot is taken.</FieldError>
          </Field>
        </Case>
        <Case label="min · max, out of range" className="w-36">
          <Field className="w-full">
            <FieldLabel>Pickup</FieldLabel>
            <TimeInput min="09:00" max="17:30" defaultValue="18:15" />
            <FieldDescription>9:00 AM to 5:30 PM.</FieldDescription>
          </Field>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In a Field"
          note="Click the hour and type 230, then P. Every clock submits a 24-hour value."
        >
          <Case label="empty · placeholder" className="w-36">
            <Field className="w-full">
              <FieldLabel>Opens at</FieldLabel>
              <TimeInput />
            </Field>
          </Case>
          <Case label="hourCycle 12" className="w-36">
            <Field className="w-full">
              <FieldLabel>12-hour clock</FieldLabel>
              <TimeInput hourCycle={12} defaultValue="18:45" />
            </Field>
          </Case>
          <Case label="hourCycle 24" className="w-36">
            <Field className="w-full">
              <FieldLabel>24-hour clock</FieldLabel>
              <TimeInput hourCycle={24} defaultValue="18:45" />
            </Field>
          </Case>
          <Case label='granularity="second"' className="w-36">
            <Field className="w-full">
              <FieldLabel>With seconds</FieldLabel>
              <TimeInput
                granularity="second"
                hourCycle={24}
                defaultValue="18:45:30"
              />
            </Field>
          </Case>
          <Case label='granularity="hour"' className="w-36">
            <Field className="w-full">
              <FieldLabel>Hour only</FieldLabel>
              <TimeInput granularity="hour" defaultValue="14:00" />
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Controlled">
          <Case label="value · onValueChange" className="w-40">
            <Field className="w-full">
              <FieldLabel>Alarm</FieldLabel>
              <TimeInput value={value} onValueChange={setValue} />
              <FieldDescription>
                <code className="font-mono">{JSON.stringify(value)}</code>
              </FieldDescription>
            </Field>
          </Case>
          <Case label="controller" className="w-56">
            <Field className="w-full">
              <FieldLabel>Reminder</FieldLabel>
              <TimeInput controller={controller} />
            </Field>
            <div className="flex gap-2">
              <Button
                size="xs"
                variant="outline"
                onClick={() => controller.setValue("12:00")}
              >
                Noon
              </Button>
              <Button
                size="xs"
                variant="outline"
                onClick={() => controller.clear()}
              >
                Clear
              </Button>
            </div>
          </Case>
          <Case label="custom segments" className="w-36">
            <Field className="w-full">
              <FieldLabel>Start</FieldLabel>
              <TimeInput hourCycle={24} defaultValue="07:05">
                {({ segments }) =>
                  segments.map((segment) =>
                    segment.editable ? (
                      <TimeInputSegment key={segment.key} segment={segment} />
                    ) : (
                      <TimeInputSegment key={segment.key} segment={segment}>
                        .
                      </TimeInputSegment>
                    )
                  )
                }
              </TimeInput>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(`Submitted ${data.get("time")}.`)
            }}
            onReset={() => setSent("")}
          >
            <Field name="time" className="w-36">
              <FieldLabel>Arrival</FieldLabel>
              <TimeInput required defaultValue="08:15" />
              <FieldError match="valueMissing">Enter a time.</FieldError>
              <FieldError match="customError">Finish the time.</FieldError>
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
