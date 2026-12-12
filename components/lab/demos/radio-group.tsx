"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { Case, Demo, Pattern } from "../demo"
import { StateTable } from "../state-table"

const densities = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
]

const plans = [
  {
    value: "starter",
    label: "Starter",
    description: "Up to 3 projects and 1 GB of storage.",
  },
  {
    value: "team",
    label: "Team",
    description: "Unlimited projects, shared folders and roles.",
  },
  {
    value: "enterprise",
    label: "Enterprise",
    description: "Single sign-on, audit logs and a dedicated contact.",
  },
]

const timezones = [
  "Pacific/Honolulu",
  "America/Anchorage",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Berlin",
  "Africa/Nairobi",
  "Asia/Kolkata",
  "Asia/Tokyo",
]

function Options({
  id,
  items = densities,
  disabledValue,
}: {
  id: string
  items?: { value: string; label: string }[]
  disabledValue?: string
}) {
  return items.map((item) => (
    <div key={item.value} className="flex items-center gap-2">
      <RadioGroupItem
        value={item.value}
        id={`${id}-${item.value}`}
        disabled={item.value === disabledValue}
      />
      <Label htmlFor={`${id}-${item.value}`}>{item.label}</Label>
    </div>
  ))
}

type Plan = "starter" | "team" | "enterprise"

function TypedPlan() {
  // The value type follows the state: a string-literal union, not string.
  const [plan, setPlan] = React.useState<Plan | null>("team")

  return (
    <div className="flex flex-col gap-3">
      <RadioGroup<Plan>
        value={plan}
        onValueChange={setPlan}
        aria-label="Plan, controlled"
      >
        <Options id="radio-group-demo-typed" items={plans} />
      </RadioGroup>
      <output className="font-mono text-xs text-muted-foreground">
        value: {plan ?? "null"}
      </output>
    </div>
  )
}

export default function RadioGroupDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full flex-col gap-4">
          <div className="border-b pb-4">
            <Label htmlFor="radio-group-demo-speed">Shipping speed</Label>
          </div>
          <RadioGroup id="radio-group-demo-speed" defaultValue="standard">
            <Options
              id="radio-group-demo-speed"
              items={[
                { value: "standard", label: "Standard" },
                { value: "express", label: "Express" },
                { value: "overnight", label: "Overnight" },
              ]}
            />
          </RadioGroup>
        </div>
      </Demo>
      <Demo
        title="Items"
        layout="stack"
        resettable
        note="Hold an item to see its press ring. Use the arrow keys in the shipping example to move between options."
      >
        <StateTable
          label="Radio item states"
          columns={["Unchecked", "Checked"]}
          rows={["Default", "Disabled", "Invalid"].map((name) => ({
            name,
            cells: [false, true].map((checked) => {
              const label = name + (checked ? " checked" : " unchecked")
              return (
                <RadioGroup
                  key={label}
                  aria-label={label}
                  defaultValue={checked ? "a" : undefined}
                  disabled={name === "Disabled" && checked}
                >
                  <RadioGroupItem
                    value="a"
                    aria-label={label + " item"}
                    disabled={name === "Disabled" && !checked}
                    aria-invalid={name === "Invalid" || undefined}
                  />
                </RadioGroup>
              )
            }),
          }))}
        />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Group states">
          <Case label="defaultValue">
            <RadioGroup defaultValue="comfortable" aria-label="Density">
              <Options id="radio-group-demo-default" />
            </RadioGroup>
          </Case>
          <Case label="no value">
            <RadioGroup aria-label="Density, no value">
              <Options id="radio-group-demo-empty" />
            </RadioGroup>
          </Case>
          <Case label="one item disabled">
            <RadioGroup
              defaultValue="default"
              aria-label="Density, one disabled"
            >
              <Options
                id="radio-group-demo-one-disabled"
                disabledValue="compact"
              />
            </RadioGroup>
          </Case>
          <Case label="disabled">
            <RadioGroup
              defaultValue="comfortable"
              aria-label="Density, disabled"
              disabled
            >
              <Options id="radio-group-demo-disabled" />
            </RadioGroup>
          </Case>
          <Case label="readOnly">
            <RadioGroup
              defaultValue="comfortable"
              aria-label="Density, read only"
              readOnly
            >
              <Options id="radio-group-demo-readonly" />
            </RadioGroup>
          </Case>
          <Case label="required">
            <RadioGroup aria-label="Density, required" required>
              <Options id="radio-group-demo-required" />
            </RadioGroup>
          </Case>
          <Case label="aria-invalid on the group">
            <RadioGroup aria-label="Density, invalid" aria-invalid required>
              <Options id="radio-group-demo-group-invalid" />
            </RadioGroup>
          </Case>
          <Case label="controlled · RadioGroup<Plan>">
            <TypedPlan />
          </Case>
        </Pattern>
        <Pattern title="Orientation" layout="stack">
          <Case label="vertical (default)">
            <RadioGroup
              defaultValue="comfortable"
              aria-label="Vertical density"
            >
              <Options id="radio-group-demo-vertical" />
            </RadioGroup>
          </Case>
          <Case label="horizontal · flex row">
            <RadioGroup
              defaultValue="comfortable"
              aria-label="Horizontal density"
              className="flex flex-wrap"
            >
              <Options id="radio-group-demo-horizontal" />
            </RadioGroup>
          </Case>
        </Pattern>
        <Pattern title="With label" layout="stack">
          <Case label="with descriptions" className="w-full max-w-sm">
            <div className="flex w-full flex-col gap-3">
              <p id="radio-group-demo-plan" className="text-sm">
                Plan
              </p>
              <RadioGroup
                defaultValue="team"
                aria-labelledby="radio-group-demo-plan"
              >
                {plans.map((plan) => (
                  <div key={plan.value} className="flex items-start gap-2">
                    <RadioGroupItem
                      value={plan.value}
                      id={`radio-group-demo-plan-${plan.value}`}
                      aria-describedby={`radio-group-demo-plan-${plan.value}-hint`}
                    />
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor={`radio-group-demo-plan-${plan.value}`}>
                        {plan.label}
                      </Label>
                      <p
                        id={`radio-group-demo-plan-${plan.value}-hint`}
                        className="text-sm text-muted-foreground"
                      >
                        {plan.description}
                      </p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </Case>
          <Case label="aria-invalid · error text">
            <div className="flex flex-col gap-3">
              <p id="radio-group-demo-invalid" className="text-sm">
                Contact method
              </p>
              <RadioGroup
                aria-labelledby="radio-group-demo-invalid"
                aria-describedby="radio-group-demo-invalid-error"
                aria-invalid
                required
              >
                {["Email", "Phone", "Post"].map((method) => (
                  <div key={method} className="flex items-center gap-2">
                    <RadioGroupItem
                      value={method}
                      id={`radio-group-demo-invalid-${method}`}
                    />
                    <Label htmlFor={`radio-group-demo-invalid-${method}`}>
                      {method}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <p
                id="radio-group-demo-invalid-error"
                className="text-xs text-destructive"
              >
                Choose how we should reach you.
              </p>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="long label · wraps" className="max-w-xs">
            <RadioGroup defaultValue="all" aria-label="Notification scope">
              <div className="flex items-start gap-2">
                <RadioGroupItem value="all" id="radio-group-demo-long-all" />
                <Label htmlFor="radio-group-demo-long-all">
                  Every change in projects I own, follow or have been mentioned
                  in
                </Label>
              </div>
              <div className="flex items-start gap-2">
                <RadioGroupItem value="none" id="radio-group-demo-long-none" />
                <Label htmlFor="radio-group-demo-long-none">Nothing</Label>
              </div>
            </RadioGroup>
          </Case>
          <Case label="many items · grid">
            <RadioGroup
              defaultValue="Europe/London"
              aria-label="Time zone"
              className="sm:grid-cols-2 lg:grid-cols-3"
            >
              {timezones.map((zone, index) => (
                <div key={zone} className="flex items-center gap-2">
                  <RadioGroupItem
                    value={zone}
                    id={`radio-group-demo-zone-${index}`}
                  />
                  <Label htmlFor={`radio-group-demo-zone-${index}`}>
                    {zone}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
