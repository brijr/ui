import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { Case, Demo, Pattern } from "../demo"
import { StateTable } from "../state-table"

const sizes = [
  { name: "Small", size: "sm" },
  { name: "Default", size: "default" },
] as const
const states = [
  { name: "Disabled", props: { disabled: true } },
  { name: "Small disabled", props: { disabled: true, size: "sm" } },
  { name: "Invalid", props: { "aria-invalid": true } },
  { name: "Read only", props: { readOnly: true } },
  { name: "Required", props: { required: true } },
] as const

const settings = [
  { id: "comments", label: "Comments", on: true },
  { id: "mentions", label: "Mentions", on: true },
  { id: "summary", label: "Weekly summary", on: false },
  { id: "marketing", label: "Product announcements", on: false },
]

export default function SwitchDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full items-center justify-between gap-3">
          <Label htmlFor="switch-demo-airplane">Airplane mode</Label>
          <Switch id="switch-demo-airplane" />
        </div>
      </Demo>
      <Demo
        title="Sizes"
        layout="stack"
        note="Hold a switch to stretch the thumb. Release to change the setting."
      >
        <StateTable
          label="Switch sizes"
          columns={["Off", "On"]}
          rows={sizes.map(({ name, size }) => ({
            name,
            cells: [false, true].map((on) => (
              <Switch
                key={String(on)}
                size={size}
                aria-label={name + (on ? " on" : " off")}
                defaultChecked={on}
              />
            )),
          }))}
        />
      </Demo>
      <Demo title="States" layout="stack" resettable>
        <StateTable
          label="Switch states"
          columns={["Off", "On"]}
          rows={states.map(({ name, props }) => ({
            name,
            cells: [false, true].map((on) => (
              <Switch
                key={String(on)}
                {...props}
                aria-label={name + (on ? " on" : " off")}
                defaultChecked={on}
              />
            )),
          }))}
        />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="With label" layout="stack">
          <Case label="sm · label after">
            <div className="flex items-center gap-2">
              <Switch id="switch-demo-sm" size="sm" defaultChecked />
              <Label htmlFor="switch-demo-sm">Compact rows</Label>
            </div>
          </Case>
          <Case label="disabled · Label dims">
            <div className="flex items-center gap-2">
              <Switch id="switch-demo-locked" defaultChecked disabled />
              <Label htmlFor="switch-demo-locked">Managed by your admin</Label>
            </div>
          </Case>
          <Case
            label="label before · with description"
            className="w-full max-w-sm"
          >
            <div className="flex w-full items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="switch-demo-backup">Automatic backups</Label>
                <p
                  id="switch-demo-backup-hint"
                  className="text-sm text-muted-foreground"
                >
                  Back up the workspace every night at 2:00.
                </p>
              </div>
              <Switch
                id="switch-demo-backup"
                defaultChecked
                aria-describedby="switch-demo-backup-hint"
              />
            </div>
          </Case>
          <Case label="aria-invalid · error text">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <Switch
                  id="switch-demo-terms"
                  aria-invalid
                  required
                  aria-describedby="switch-demo-terms-error"
                />
                <Label htmlFor="switch-demo-terms">
                  Share usage data with the team
                </Label>
              </div>
              <p
                id="switch-demo-terms-error"
                className="text-xs text-destructive"
              >
                Turn this on to continue.
              </p>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Settings list" layout="stack">
          <Case label="many items · narrow" className="w-full max-w-xs">
            <div className="flex w-full flex-col divide-y rounded-lg border">
              {settings.map((setting) => (
                <div
                  key={setting.id}
                  className="flex items-center justify-between gap-4 px-3 py-2.5 pointer-coarse:py-3.5"
                >
                  <Label htmlFor={`switch-demo-${setting.id}`}>
                    {setting.label}
                  </Label>
                  <Switch
                    id={`switch-demo-${setting.id}`}
                    size="sm"
                    defaultChecked={setting.on}
                  />
                </div>
              ))}
            </div>
          </Case>
          <Case label="long label · wraps" className="w-full max-w-xs">
            <div className="flex w-full items-start justify-between gap-4">
              <Label htmlFor="switch-demo-long">
                Notify me when someone outside the workspace opens a shared link
              </Label>
              <Switch id="switch-demo-long" />
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
