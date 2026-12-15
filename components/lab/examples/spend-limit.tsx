"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Meter, MeterLabel, MeterValue } from "@/components/ui/meter"
import { Slider, SliderValue } from "@/components/ui/slider"

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export default function SpendLimit({
  spent = 412,
  limit = 500,
  email = "hollis@example.com",
}: {
  spent?: number
  limit?: number
  email?: string
}) {
  const [value, setValue] = React.useState(limit)
  const [saved, setSaved] = React.useState(limit)
  const [status, setStatus] = React.useState("")

  const amount = `${usd.format(spent)} of ${usd.format(value)}`
  // Past the limit, or past 80% of it.
  const state =
    spent > value ? "Over limit" : spent > value * 0.8 ? "Near limit" : null

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Spending limit</CardTitle>
        <CardDescription>Resets December 1.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          {/* The bar takes the status color; the badge says it in words. */}
          <div
            data-state={
              state === "Over limit" ? "over" : state ? "near" : undefined
            }
            className="data-[state=near]:not-forced-colors:**:data-[slot=meter-indicator]:bg-warning data-[state=over]:not-forced-colors:**:data-[slot=meter-indicator]:bg-destructive"
          >
            <Meter
              value={spent}
              max={value}
              locale="en-US"
              getValueLabel={() =>
                state ? `${amount}, ${state.toLowerCase()}` : amount
              }
            >
              <MeterLabel>This month</MeterLabel>
              {state ? (
                <Badge
                  variant={state === "Over limit" ? "destructive" : "warning"}
                >
                  {state}
                </Badge>
              ) : null}
              <MeterValue>{amount}</MeterValue>
            </Meter>
          </div>
          <Field>
            <Slider<number>
              value={value}
              onValueChange={(next) => {
                setValue(next)
                setStatus("")
              }}
              min={100}
              max={2000}
              step={50}
              locale="en-US"
              format={{
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <FieldLabel>Monthly limit</FieldLabel>
                <SliderValue />
              </div>
            </Slider>
            <FieldDescription>
              We’ll email {email} at 80% of the limit.
            </FieldDescription>
          </Field>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground">
          {status}
        </p>
        <Button
          size="sm"
          disabled={value === saved}
          focusableWhenDisabled
          onClick={() => {
            setSaved(value)
            setStatus(`Limit set to ${usd.format(value)}.`)
          }}
        >
          Save limit
        </Button>
      </CardFooter>
    </Card>
  )
}
