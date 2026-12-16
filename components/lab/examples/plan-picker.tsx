"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

const defaultPlans = [
  { value: "starter", label: "Starter", seats: "1 person", month: 0 },
  { value: "team", label: "Team", seats: "Up to 10 people", month: 24 },
  { value: "business", label: "Business", seats: "No limit", month: 80 },
]

type Period = "month" | "year"

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

type Plan = { value: string; label: string; seats: string; month: number }

export default function PlanPicker({
  plans = defaultPlans,
}: {
  plans?: Plan[]
}) {
  const [plan, setPlan] = React.useState("team")
  const [period, setPeriod] = React.useState<Period>("month")
  const current = "team"

  // Two months are free on a yearly plan.
  const price = (month: number) =>
    month === 0
      ? "Free"
      : dollars.format(period === "month" ? month : month * 10)
  const chosen = plans.find((item) => item.value === plan)
  const isCurrent = chosen?.value === current && period === "month"

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <SegmentedControl<Period>
            aria-label="Billing period"
            size="sm"
            value={period}
            onValueChange={(next) => next && setPeriod(next)}
          >
            <SegmentedControlItem value="month">Monthly</SegmentedControlItem>
            <SegmentedControlItem value="year">
              Yearly, 2 months free
            </SegmentedControlItem>
          </SegmentedControl>
          {plans.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No plans are available right now.
            </p>
          ) : (
            <RadioGroup
              aria-label="Plan"
              value={plan}
              onValueChange={(next) => next && setPlan(next)}
            >
              {plans.map((item) => (
                <FieldLabel key={item.value}>
                  <Field orientation="horizontal" className="w-full">
                    <RadioGroupItem value={item.value} />
                    <FieldContent>
                      <span className="flex justify-between gap-2">
                        {item.label}
                        {/* A price never wraps; the name beside it does. */}
                        <span className="shrink-0 tabular-nums">
                          {price(item.month)}
                        </span>
                      </span>
                      <FieldDescription>{item.seats}</FieldDescription>
                    </FieldContent>
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          )}
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <span className="text-muted-foreground tabular-nums">
          {chosen ? price(chosen.month) : null}
          {chosen?.month ? ` a ${period}` : null}
        </span>
        <Button size="sm" disabled={!chosen || isCurrent} focusableWhenDisabled>
          {isCurrent ? "Current plan" : "Change plan"}
        </Button>
      </CardFooter>
    </Card>
  )
}
