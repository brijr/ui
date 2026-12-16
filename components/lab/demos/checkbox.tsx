"use client"

import * as React from "react"
import { AtSignIcon, CircleCheckIcon, MessageSquareIcon } from "lucide-react"

import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { Demo, Pattern } from "../demo"
import { StateTable } from "../state-table"

const channels = [
  { name: "Mentions", icon: AtSignIcon },
  { name: "Replies to my comments", icon: MessageSquareIcon },
  { name: "Tasks assigned to me", icon: CircleCheckIcon },
]
const choices = channels.map(({ name }) => name)

function Preferences() {
  const [selected, setSelected] = React.useState(() => choices.slice(0, 2))
  return (
    <div className="w-full">
      <CheckboxGroup
        aria-label="Email notifications"
        allValues={choices}
        value={selected}
        onValueChange={setSelected}
      >
        <div className="flex items-center justify-between gap-2 border-b pb-4 pointer-coarse:pb-5">
          <Label>
            <Checkbox parent />
            <span className="font-medium">Email notifications</span>
          </Label>
          <span
            className="font-mono text-xs text-muted-foreground tabular-nums"
            aria-hidden
          >
            {selected.length} / {choices.length}
          </span>
        </div>
        <div className="flex flex-col gap-4 py-1 pointer-coarse:gap-8">
          {channels.map(({ name, icon: Icon }) => (
            <Label key={name}>
              <Checkbox value={name} />
              <span className="flex-1">{name}</span>
              <Icon
                aria-hidden
                className="mt-px size-4 shrink-0 text-muted-foreground"
              />
            </Label>
          ))}
        </div>
      </CheckboxGroup>
    </div>
  )
}

const values = [
  ["Unchecked", false],
  ["Checked", true],
  ["Mixed", "indeterminate"],
] as const

const rows = [
  { name: "Default", id: "default", props: {} },
  { name: "Disabled", id: "disabled", props: { disabled: true } },
  { name: "Invalid", id: "aria-invalid", props: { "aria-invalid": true } },
  { name: "Read only", id: "read-only", props: { readOnly: true } },
  { name: "Required", id: "required", props: { required: true } },
]

function States() {
  return (
    <StateTable
      label="Checkbox states"
      columns={values.map(([label]) => label)}
      rows={rows.map(({ id, name, props }) => ({
        id,
        name,
        cells: values.map(([label, value]) => (
          <Checkbox
            key={label}
            aria-label={name + " " + label.toLowerCase()}
            defaultChecked={value}
            {...props}
          />
        )),
      }))}
    />
  )
}

const notifications = [
  "Comments",
  "Mentions",
  "Assignments",
  "Status changes",
  "Due dates",
  "New members",
  "Weekly summary",
  "Product updates",
]

function Labels() {
  return (
    <div className="grid gap-5 pointer-coarse:gap-8">
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-demo-terms" />
        <Label htmlFor="checkbox-demo-terms">Accept terms and conditions</Label>
      </div>
      <Label>
        <Checkbox defaultChecked />
        Email me about product updates
      </Label>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-demo-security" defaultChecked disabled />
        <Label htmlFor="checkbox-demo-security">Security alerts</Label>
      </div>
      <div className="flex items-start gap-2">
        <Checkbox
          id="checkbox-demo-2fa"
          defaultChecked
          aria-describedby="checkbox-demo-2fa-hint"
        />
        <div className="grid gap-1.5">
          <Label htmlFor="checkbox-demo-2fa">
            Require two-factor authentication
          </Label>
          <p
            id="checkbox-demo-2fa-hint"
            className="text-sm text-muted-foreground"
          >
            Members must set up an authenticator app before signing in.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <Checkbox
          id="checkbox-demo-consent"
          aria-invalid
          required
          aria-describedby="checkbox-demo-consent-error"
        />
        <div className="grid gap-1.5">
          <Label htmlFor="checkbox-demo-consent">
            I agree to the data processing terms
          </Label>
          <p
            id="checkbox-demo-consent-error"
            className="text-xs text-destructive"
          >
            You must agree before continuing.
          </p>
        </div>
      </div>
    </div>
  )
}

function Groups() {
  const options = notifications.slice(0, 4)
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {[false, true].map((disabled) => {
        const label = disabled ? "Disabled" : "Interactive"
        return (
          <div key={label} className="grid gap-4">
            <span className="font-mono text-xs text-muted-foreground">
              {label}
            </span>
            <CheckboxGroup
              aria-label={label + " group"}
              defaultValue={options.slice(0, disabled ? 1 : 2)}
              allValues={options}
              disabled={disabled}
            >
              <div className="flex items-center gap-2">
                <Checkbox id={label + "-all"} parent />
                <Label htmlFor={label + "-all"}>Select all</Label>
              </div>
              <div className="grid gap-3 ps-6 pointer-coarse:gap-8">
                {options.map((option, index) => (
                  <div className="flex items-start gap-2" key={option}>
                    <Checkbox id={label + "-" + index} value={option} />
                    <Label htmlFor={label + "-" + index}>{option}</Label>
                  </div>
                ))}
              </div>
            </CheckboxGroup>
          </div>
        )
      })}
    </div>
  )
}

function Content() {
  return (
    <div className="grid gap-8">
      <div className="flex max-w-sm items-start gap-2">
        <Checkbox id="checkbox-demo-long" defaultChecked />
        <Label htmlFor="checkbox-demo-long">
          Send me a summary of every change made to projects I follow, including
          comments, status updates and new attachments
        </Label>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 pointer-coarse:gap-y-8">
        {notifications.map((name, index) => (
          <div className="flex items-start gap-2" key={name}>
            <Checkbox
              id={"checkbox-many-" + index}
              defaultChecked={index % 3 === 0}
            />
            <Label htmlFor={"checkbox-many-" + index}>{name}</Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CheckboxDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <Preferences />
      </Demo>
      <Demo title="States" layout="stack" resettable>
        <States />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          id="with-label"
          title="Labels, hints and errors"
          layout="stack"
        >
          <div className="px-3">
            <Labels />
          </div>
        </Pattern>
        <Pattern
          id="group-with-parent"
          title="Select all and nested groups"
          layout="stack"
        >
          <div className="px-3">
            <Groups />
          </div>
        </Pattern>
        <Pattern id="content" title="Long labels and lists" layout="stack">
          <div className="px-3">
            <Content />
          </div>
        </Pattern>
      </Demo>
    </>
  )
}
