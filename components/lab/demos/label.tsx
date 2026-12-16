import { InfoIcon, LockIcon } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider, SliderValue } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { Case, Demo, Pattern } from "../demo"

export default function LabelDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full max-w-sm">
          <div className="flex w-full flex-col gap-1.5">
            <Label htmlFor="label-demo-input">Display name</Label>
            <Input id="label-demo-input" defaultValue="Ada Lovelace" />
          </div>
        </div>
      </Demo>
      <Demo title="Content">
        <Case label="text">
          <Label>Email address</Label>
        </Case>
        <Case label="with icon">
          <Label>
            <LockIcon className="size-4" aria-hidden="true" />
            Password
          </Label>
        </Case>
        <Case label="trailing icon">
          <Label>
            API key
            <InfoIcon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </Label>
        </Case>
        <Case label="required marker">
          <Label>
            Full name
            <span
              className="-ms-1.5 self-start text-destructive"
              aria-hidden="true"
            >
              *
            </span>
          </Label>
        </Case>
        <Case label="optional hint">
          <Label>
            Company
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="With controls"
          layout="stack"
          note="Press each label: it focuses, checks or toggles its control."
        >
          <Case label="Textarea · above" className="w-full max-w-sm">
            <div className="flex w-full flex-col gap-1.5">
              <Label htmlFor="label-demo-textarea">Bio</Label>
              <Textarea id="label-demo-textarea" placeholder="A few words" />
            </div>
          </Case>
          <Case label="Checkbox · after">
            <div className="flex items-center gap-2">
              <Checkbox id="label-demo-checkbox" defaultChecked />
              <Label htmlFor="label-demo-checkbox">Remember me</Label>
            </div>
          </Case>
          <Case label="Checkbox · wrapped">
            <Label>
              <Checkbox />
              Subscribe to the newsletter
            </Label>
          </Case>
          <Case label="Switch · after">
            <div className="flex items-center gap-2">
              <Switch id="label-demo-switch" />
              <Label htmlFor="label-demo-switch">Dark mode</Label>
            </div>
          </Case>
          <Case label="RadioGroup · htmlFor group">
            <div className="flex flex-col gap-3">
              <Label htmlFor="label-demo-radio">Shipping speed</Label>
              <RadioGroup id="label-demo-radio" defaultValue="standard">
                {["Standard", "Express"].map((speed) => (
                  <div key={speed} className="flex items-center gap-2">
                    <RadioGroupItem
                      value={speed.toLowerCase()}
                      id={`label-demo-radio-${speed}`}
                    />
                    <Label htmlFor={`label-demo-radio-${speed}`}>{speed}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </Case>
          <Case label="Slider · htmlFor slider" className="w-full max-w-sm">
            <Slider id="label-demo-slider" defaultValue={40}>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="label-demo-slider">Brightness</Label>
                <SliderValue />
              </div>
            </Slider>
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          layout="stack"
          note="A label after a disabled peer control dims. A label before it is not a peer, so put the pair in a Field: there the label dims wherever it sits."
        >
          <Case label="peer disabled · after">
            <div className="flex items-center gap-2">
              <Checkbox id="label-demo-disabled-after" disabled />
              <Label htmlFor="label-demo-disabled-after">
                Archived projects
              </Label>
            </div>
          </Case>
          <Case label="peer disabled · before" className="w-full max-w-sm">
            <div className="flex w-full flex-col gap-1.5">
              <Label htmlFor="label-demo-disabled-before">Workspace URL</Label>
              <Input
                id="label-demo-disabled-before"
                defaultValue="acme.example.com"
                disabled
              />
            </div>
          </Case>
          <Case
            label="Field · disabled control · before"
            className="w-full max-w-sm"
          >
            <Field id="label-demo-field-control" className="w-full">
              <Label htmlFor="label-demo-field-control-input">
                Workspace URL
              </Label>
              <Input
                id="label-demo-field-control-input"
                defaultValue="acme.example.com"
                disabled
              />
            </Field>
          </Case>
          <Case label="Field disabled · before" className="w-full max-w-sm">
            <Field id="label-demo-field-disabled" disabled className="w-full">
              <Label htmlFor="label-demo-field-disabled-input">
                Billing email
              </Label>
              <Input
                id="label-demo-field-disabled-input"
                defaultValue="billing@example.com"
              />
            </Field>
          </Case>
          <Case label="Field disabled · wraps its control">
            <Field id="label-demo-field-wrapped" disabled>
              <Label>
                <Checkbox defaultChecked />
                Sync over Wi-Fi only
              </Label>
            </Field>
          </Case>
          <Case label="group data-disabled=true · before">
            <div data-disabled="true" className="group flex items-center gap-2">
              <Label htmlFor="label-demo-group-disabled">
                Sync over cellular
              </Label>
              <Switch id="label-demo-group-disabled" disabled />
            </div>
          </Case>
        </Pattern>
        <Pattern title="Long text" layout="stack">
          <Case label="unbroken identifier" className="w-48">
            <Label>customer_01J872B8W5XPJ1MBKB8QF9NPZJ</Label>
          </Case>
          <Case label="wraps · max-w-xs" className="max-w-xs">
            <Label>
              Send a copy of every invoice to the billing contact listed on the
              account
            </Label>
          </Case>
          <Case label="truncate" className="w-48">
            <Label className="w-full">
              <span className="truncate">
                A very long label that does not fit on one line
              </span>
            </Label>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
