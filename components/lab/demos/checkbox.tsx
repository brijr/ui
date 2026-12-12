"use client"

import * as React from "react"
import {
  AtSignIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  MessageSquareIcon,
  PanelsTopLeftIcon,
  RotateCcwIcon,
  Rows3Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { Demo } from "../demo"
import s from "./checkbox.module.css"

const channels = [
  { name: "Mentions", icon: AtSignIcon },
  { name: "Replies to my comments", icon: MessageSquareIcon },
  { name: "Tasks assigned to me", icon: CircleCheckIcon },
]
const choices = channels.map(({ name }) => name)

function Preferences() {
  const [selected, setSelected] = React.useState(() => choices.slice(0, 2))
  return (
    <div className={s.stage}>
      <div className={s.preferences}>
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
              <Label key={name} className="items-start">
                <Checkbox value={name} />
                <span className="flex-1">{name}</span>
                <Icon aria-hidden className="size-4 text-muted-foreground" />
              </Label>
            ))}
          </div>
        </CheckboxGroup>
      </div>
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
    <table className={s.states} aria-label="Checkbox states">
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">State</span>
          </th>
          {values.map(([label]) => (
            <th scope="col" key={label}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, id, props }) => (
          <tr key={id} id={id}>
            <th scope="row">{name}</th>
            {values.map(([label, value]) => (
              <td key={label}>
                <Checkbox
                  className="mx-auto"
                  aria-label={name + " " + label.toLowerCase()}
                  defaultChecked={value}
                  {...props}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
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

const patterns = [
  { id: "with-label", title: "Labels, hints and errors", View: Labels },
  {
    id: "group-with-parent",
    title: "Select all and nested groups",
    View: Groups,
  },
  { id: "content", title: "Long labels and lists", View: Content },
]

function Pattern({ id, title, View }: (typeof patterns)[number]) {
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    function followLink() {
      if (location.hash === "#" + id) setOpen(true)
    }
    followLink()
    window.addEventListener("hashchange", followLink)
    return () => window.removeEventListener("hashchange", followLink)
  }, [id])
  return (
    <div id={id} className={s.pattern} data-open={open || undefined}>
      <h3 className="text-sm font-medium">
        <button
          type="button"
          className={s.disclosure}
          data-specimen-action=""
          aria-expanded={open}
          aria-controls={id + "-body"}
          onClick={() => setOpen(!open)}
        >
          {title}
          <ChevronDownIcon
            aria-hidden
            className="size-4 text-muted-foreground"
          />
        </button>
        <span className={s.compactTitle}>{title}</span>
      </h3>
      <div id={id + "-body"} className={s.panel}>
        <div className="overflow-hidden">
          <div className="px-4 pt-3 pb-6">
            <View />
          </div>
        </div>
      </div>
    </div>
  )
}

function ViewButton() {
  function changeView() {
    const compact = document.documentElement.toggleAttribute(
      "data-compact-specimens"
    )
    try {
      localStorage.setItem("lab-view", compact ? "compact" : "showcase")
    } catch {
      // Browsers with blocked storage keep the view for this tab.
    }
  }
  return (
    <Button
      size="sm"
      variant="ghost"
      data-specimen-action=""
      onClick={changeView}
    >
      <span className={s.toCompact}>
        <Rows3Icon aria-hidden />
        Compact view
      </span>
      <span className={s.toShowcase}>
        <PanelsTopLeftIcon aria-hidden />
        Showcase view
      </span>
    </Button>
  )
}

export default function CheckboxDemo() {
  const [revision, reset] = React.useReducer((i: number) => i + 1, 0)
  return (
    <>
      <Demo title="Example" layout="stack" actions={<ViewButton />}>
        <Preferences />
      </Demo>
      <Demo
        title="States"
        layout="stack"
        actions={
          <Button
            variant="ghost"
            size="sm"
            aria-label="Reset states"
            data-specimen-action=""
            onClick={reset}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
        }
      >
        <States key={revision} />
      </Demo>
      <Demo title="Patterns" layout="stack">
        <div>
          {patterns.map((pattern) => (
            <Pattern key={pattern.id} {...pattern} />
          ))}
        </div>
      </Demo>
    </>
  )
}
