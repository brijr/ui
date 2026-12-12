import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { Case, Demo } from "../demo"

const sizes = ["sm", "default"] as const

const settings = [
  { id: "comments", label: "Comments", on: true },
  { id: "mentions", label: "Mentions", on: true },
  { id: "summary", label: "Weekly summary", on: false },
  { id: "marketing", label: "Product announcements", on: false },
]

export default function SwitchDemo() {
  return (
    <>
      <Demo
        title="Sizes"
        note="Hold a switch to stretch its thumb. Release to change the setting. Reduced motion keeps the thumb at its usual size."
      >
        {sizes.map((size) => (
          <Case key={`${size}-off`} label={`${size} · off`}>
            <Switch size={size} aria-label={`${size} off`} />
          </Case>
        ))}
        {sizes.map((size) => (
          <Case key={`${size}-on`} label={`${size} · on`}>
            <Switch size={size} aria-label={`${size} on`} defaultChecked />
          </Case>
        ))}
      </Demo>

      <Demo title="States">
        {sizes.map((size) => (
          <Case key={`${size}-disabled-off`} label={`${size} · disabled`}>
            <Switch size={size} aria-label={`${size} disabled off`} disabled />
          </Case>
        ))}
        {sizes.map((size) => (
          <Case key={`${size}-disabled-on`} label={`${size} · disabled · on`}>
            <Switch
              size={size}
              aria-label={`${size} disabled on`}
              defaultChecked
              disabled
            />
          </Case>
        ))}
        <Case label="aria-invalid · off">
          <Switch aria-label="Invalid off" aria-invalid />
        </Case>
        <Case label="aria-invalid · on">
          <Switch aria-label="Invalid on" aria-invalid defaultChecked />
        </Case>
        <Case label="readOnly · on">
          <Switch aria-label="Read only" defaultChecked readOnly />
        </Case>
        <Case label="required">
          <Switch aria-label="Required" required />
        </Case>
      </Demo>

      <Demo title="With label" layout="stack">
        <Case label="label after">
          <div className="flex items-center gap-2">
            <Switch id="switch-demo-airplane" />
            <Label htmlFor="switch-demo-airplane">Airplane mode</Label>
          </div>
        </Case>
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
      </Demo>

      <Demo title="Settings list" layout="stack">
        <Case label="many items · narrow" className="w-full max-w-xs">
          <div className="flex w-full flex-col divide-y rounded-lg border">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between gap-4 px-3 py-2.5"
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
      </Demo>
    </>
  )
}
