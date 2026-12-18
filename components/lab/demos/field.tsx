"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider, SliderValue } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Case, Demo, Pattern } from "../demo"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
]

const plans = [
  { value: "starter", label: "Starter", description: "Up to 3 projects." },
  { value: "team", label: "Team", description: "Unlimited projects." },
]

const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push" },
]

type FieldCaseProps = {
  /** Prefix for the ids the test scripts and labels use. */
  id: string
  invalid?: boolean
  disabled?: boolean
  required?: boolean
}

function OtpSlots() {
  return (
    <InputOTPGroup>
      {[0, 1, 2, 3].map((index) => (
        <InputOTPSlot key={index} index={index} />
      ))}
    </InputOTPGroup>
  )
}

function RoleSelect(props: { required?: boolean }) {
  return (
    <Select items={roles} placeholder="Choose a role" {...props}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {roles.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** A control of your own, joined to the field around it. */
function ColorInput(props: React.ComponentProps<"input">) {
  const field = useFieldControl()
  const input = { type: "color", name: field?.name, ...props }

  return <input {...(field ? field.props(input) : input)} />
}

/** One of each basic control, inside a Field, in one state. */
function ControlFields({ id, invalid, disabled, required }: FieldCaseProps) {
  // `undefined` leaves validation to the browser; `true` shows the error now.
  const field = { invalid: invalid || undefined, disabled }

  return (
    <div className="grid w-full max-w-3xl gap-x-8 gap-y-6 sm:grid-cols-2">
      <Field id={`${id}-input`} {...field}>
        <FieldLabel>Email</FieldLabel>
        <Input
          type="email"
          placeholder="ada@example.com"
          defaultValue={invalid ? "ada@" : undefined}
          required={required}
        />
        <FieldDescription>We only use it for receipts.</FieldDescription>
        <FieldError match={invalid}>Enter a full email address.</FieldError>
      </Field>

      <Field id={`${id}-textarea`} {...field}>
        <FieldLabel>Bio</FieldLabel>
        <Textarea placeholder="A few words" required={required} />
        <FieldDescription>Shown on your public profile.</FieldDescription>
        <FieldError match={invalid}>Tell us a little about you.</FieldError>
      </Field>

      <Field id={`${id}-select`} {...field}>
        <FieldLabel>Role</FieldLabel>
        <RoleSelect required={required} />
        <FieldDescription>
          Decides what this member can change.
        </FieldDescription>
        <FieldError match={invalid}>Choose a role.</FieldError>
      </Field>

      <Field id={`${id}-otp`} {...field}>
        <FieldLabel>Verification code</FieldLabel>
        <InputOTP
          maxLength={4}
          defaultValue={invalid ? "4829" : undefined}
          required={required}
        >
          <OtpSlots />
        </InputOTP>
        <FieldDescription>Sent to your phone.</FieldDescription>
        <FieldError match={invalid}>That code has expired.</FieldError>
      </Field>

      <Field id={`${id}-checkbox`} orientation="horizontal" {...field}>
        <Checkbox required={required} />
        <FieldContent>
          <FieldLabel>Accept the terms</FieldLabel>
          <FieldDescription>
            You agree to the terms of service.
          </FieldDescription>
          <FieldError match={invalid}>Accept the terms to continue.</FieldError>
        </FieldContent>
      </Field>

      <Field id={`${id}-switch`} orientation="horizontal" {...field}>
        <Switch required={required} />
        <FieldContent>
          <FieldLabel>Two-factor authentication</FieldLabel>
          <FieldDescription>Ask for a code at sign in.</FieldDescription>
          <FieldError match={invalid}>Your workspace requires this.</FieldError>
        </FieldContent>
      </Field>

      <Field id={`${id}-radio`} {...field}>
        <FieldLabel>Plan</FieldLabel>
        <RadioGroup required={required}>
          {plans.map((plan) => (
            <Label key={plan.value}>
              <RadioGroupItem value={plan.value} />
              {plan.label}
            </Label>
          ))}
        </RadioGroup>
        <FieldDescription>You can change it later.</FieldDescription>
        <FieldError match={invalid}>Choose a plan.</FieldError>
      </Field>

      <Field id={`${id}-toggle-group`} {...field}>
        <FieldLabel>Days</FieldLabel>
        <ToggleGroup variant="outline" multiple>
          <ToggleGroupItem value="sat">Sat</ToggleGroupItem>
          <ToggleGroupItem value="sun">Sun</ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>When we can call you.</FieldDescription>
        <FieldError match={invalid}>Choose a day.</FieldError>
      </Field>

      <Field id={`${id}-slider`} {...field}>
        <Slider defaultValue={40} required={required}>
          <div className="flex items-center justify-between gap-4">
            <FieldLabel>Volume</FieldLabel>
            <SliderValue />
          </div>
        </Slider>
        <FieldDescription>How loud notifications play.</FieldDescription>
        <FieldError match={invalid}>Keep it under 30 after 10pm.</FieldError>
      </Field>
    </div>
  )
}

function NativeValidationForm() {
  const [submitted, setSubmitted] = React.useState("")

  return (
    <form
      id="field-demo-native"
      className="flex w-full max-w-sm flex-col gap-4 pointer-coarse:gap-7"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(
          new URLSearchParams(
            new FormData(event.currentTarget) as unknown as Record<
              string,
              string
            >
          ).toString()
        )
      }}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">
          Enter an address like ada@example.com.
        </FieldError>
      </Field>
      <Field name="bio">
        <FieldLabel>Bio</FieldLabel>
        <Textarea required />
        <FieldError />
      </Field>
      <Field name="role">
        <FieldLabel>Role</FieldLabel>
        <RoleSelect required />
        <FieldError>Choose a role.</FieldError>
      </Field>
      <Field name="code">
        <FieldLabel>Verification code</FieldLabel>
        <InputOTP maxLength={4} required>
          <OtpSlots />
        </InputOTP>
        <FieldError>Enter the 4-digit code.</FieldError>
      </Field>
      <Field name="plan">
        <FieldLabel>Plan</FieldLabel>
        <RadioGroup required>
          {plans.map((plan) => (
            <Label key={plan.value}>
              <RadioGroupItem value={plan.value} />
              {plan.label}
            </Label>
          ))}
        </RadioGroup>
        <FieldError>Choose a plan.</FieldError>
      </Field>
      <Field name="terms" orientation="horizontal">
        <Checkbox required />
        <FieldContent>
          <FieldLabel>Accept the terms</FieldLabel>
          <FieldError>Accept the terms to continue.</FieldError>
        </FieldContent>
      </Field>
      <Field name="mfa" orientation="horizontal">
        <Switch required />
        <FieldContent>
          <FieldLabel>Two-factor authentication</FieldLabel>
          <FieldError>Your workspace requires this.</FieldError>
        </FieldContent>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Save</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <output className="font-mono text-xs text-muted-foreground">
        {submitted}
      </output>
    </form>
  )
}

function CompleteForm() {
  const [taken, setTaken] = React.useState(false)
  const [submitted, setSubmitted] = React.useState("")
  const [sameAddress, setSameAddress] = React.useState(true)

  return (
    <form
      id="field-demo-form"
      className="flex w-full max-w-md flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        // Stands in for a server that rejects one value.
        if (data.get("username") === "ada") {
          setTaken(true)
          setSubmitted("")
          return
        }
        setSubmitted(
          [...data].map(([name, value]) => `${name}=${value}`).join(" · ")
        )
      }}
      onReset={() => {
        setTaken(false)
        setSubmitted("")
      }}
    >
      <FieldSet>
        <FieldLegend>Account</FieldLegend>
        <FieldDescription>How you appear to your team.</FieldDescription>
        <FieldGroup>
          <Field name="username" invalid={taken ? true : undefined}>
            <FieldLabel>Username</FieldLabel>
            <Input
              required
              autoComplete="username"
              onValueChange={() => setTaken(false)}
            />
            <FieldDescription>
              Try “ada” to see an error from the server.
            </FieldDescription>
            <FieldError match="valueMissing">Choose a username.</FieldError>
            {taken ? (
              <FieldError match>That username is taken.</FieldError>
            ) : null}
          </Field>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required autoComplete="email" />
            <FieldError />
          </Field>
          <Field name="role">
            <FieldLabel>Role</FieldLabel>
            <RoleSelect required />
            <FieldError>Choose a role.</FieldError>
          </Field>
          <Field name="about">
            <FieldLabel>About</FieldLabel>
            <Textarea maxLength={160} />
            <FieldDescription>Up to 160 characters.</FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Plan</FieldLegend>
        <RadioGroup name="plan" required>
          {plans.map((plan) => (
            <FieldLabel key={plan.value}>
              <Field orientation="horizontal">
                <RadioGroupItem value={plan.value} />
                <FieldContent>
                  <span>{plan.label}</span>
                  <FieldDescription>{plan.description}</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Notifications</FieldLegend>
        <FieldDescription>Where we send account alerts.</FieldDescription>
        <CheckboxGroup name="channels" defaultValue={["email"]}>
          {channels.map((channel) => (
            <Label key={channel.value}>
              <Checkbox value={channel.value} />
              {channel.label}
            </Label>
          ))}
        </CheckboxGroup>
        <Field name="volume">
          <Slider defaultValue={60}>
            <div className="flex items-center justify-between gap-4">
              <FieldLabel>Alert volume</FieldLabel>
              <SliderValue />
            </div>
          </Slider>
        </Field>
      </FieldSet>

      <Field name="same-address" orientation="horizontal">
        <Switch defaultChecked onCheckedChange={setSameAddress} />
        <FieldLabel>Billing address is the same as shipping</FieldLabel>
      </Field>

      <FieldSet disabled={sameAddress}>
        <FieldLegend>Billing address</FieldLegend>
        <FieldGroup>
          <Field name="billing-street">
            <FieldLabel>Street address</FieldLabel>
            <Input autoComplete="billing street-address" />
          </Field>
          <Field name="billing-postcode">
            <FieldLabel>Postal code</FieldLabel>
            <Input autoComplete="billing postal-code" />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Field name="terms" orientation="horizontal">
        <Checkbox required />
        <FieldContent>
          <FieldLabel>Accept the terms</FieldLabel>
          <FieldError>Accept the terms to continue.</FieldError>
        </FieldContent>
      </Field>

      <div className="flex gap-2">
        <Button type="submit">Create account</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <output className="font-mono text-xs text-pretty text-muted-foreground">
        {submitted}
      </output>
    </form>
  )
}

export default function FieldDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <Field id="field-demo-receipts" className="w-full">
          <FieldLabel>Billing email</FieldLabel>
          <Input type="email" defaultValue="ada@example.com" required />
          <FieldDescription>Receipts go to this address.</FieldDescription>
          <FieldError match="typeMismatch">
            Enter a full email address.
          </FieldError>
          <FieldError match="valueMissing">Add a billing email.</FieldError>
        </Field>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Complete form"
          layout="stack"
          note="Try submitting an empty form, then correct the errors and reset the fields."
        >
          <CompleteForm />
        </Pattern>
        <Pattern
          title="Controls"
          layout="stack"
          note="A Field gives its control a label, a description and an error. Press a label: it focuses, checks or toggles its control."
        >
          <ControlFields id="field-demo-valid" />
        </Pattern>
        <Pattern
          title="Invalid"
          layout="stack"
          note="invalid on the Field marks the control and shows the error now, for a message from your server or form library."
        >
          <ControlFields id="field-demo-invalid" invalid />
        </Pattern>
        <Pattern
          title="Disabled"
          layout="stack"
          note="disabled on the Field disables the control and dims the label and description."
        >
          <ControlFields id="field-demo-disabled" disabled />
        </Pattern>
        <Pattern
          title="Required"
          layout="stack"
          note="A required control marks its label. A slider always has a value, so it never blocks a form."
        >
          <ControlFields id="field-demo-required" required />
        </Pattern>
        <Pattern
          title="Native validation"
          layout="stack"
          note="Press Save with the form empty. The first invalid control takes focus as the fields make room for errors. Fix each value to close the gap."
        >
          <NativeValidationForm />
        </Pattern>
        <Pattern
          title="Your own control"
          note="FieldControl connects a native element. useFieldControl lets a component of yours join the field."
        >
          <Case label="FieldControl">
            <Field>
              <FieldLabel>Department</FieldLabel>
              <FieldControl
                render={
                  <select className="h-9 rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11 md:pointer-fine:text-sm" />
                }
                defaultValue="design"
              >
                <option value="design">Design</option>
                <option value="sales">Sales</option>
              </FieldControl>
            </Field>
          </Case>
          <Case label="useFieldControl">
            <Field>
              <FieldLabel>Accent color</FieldLabel>
              <ColorInput
                defaultValue="#2563eb"
                className="outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
              />
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Layout" layout="stack">
          <Case label="wrapped label · small switch" className="w-52">
            <Field orientation="horizontal">
              <Switch size="sm" />
              <FieldLabel>Keep a copy of every revision for 30 days</FieldLabel>
            </Field>
          </Case>
          <Case label="orientation horizontal · label after">
            <Field orientation="horizontal">
              <Checkbox defaultChecked />
              <FieldLabel>Remember this device</FieldLabel>
            </Field>
          </Case>
          <Case
            label="orientation horizontal · label before"
            className="w-full max-w-sm"
          >
            <Field orientation="horizontal" className="w-full justify-between">
              <FieldContent>
                <FieldLabel>Automatic backups</FieldLabel>
                <FieldDescription>
                  Back up the workspace every night at 2:00.
                </FieldDescription>
              </FieldContent>
              <Switch defaultChecked />
            </Field>
          </Case>
          <Case label="FieldLabel around a Field · choice card">
            <RadioGroup defaultValue="team" aria-label="Plan">
              {plans.map((plan) => (
                <FieldLabel key={plan.value}>
                  <Field orientation="horizontal">
                    <RadioGroupItem value={plan.value} />
                    <FieldContent>
                      <span>{plan.label}</span>
                      <FieldDescription>{plan.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </Case>
          <Case label="control disabled" className="w-full max-w-sm">
            <div
              id="field-demo-control-disabled"
              className="flex w-full flex-col gap-4"
            >
              <Field>
                <FieldLabel>Workspace URL</FieldLabel>
                <Input defaultValue="acme.example.com" disabled />
                <FieldDescription>Set by your administrator.</FieldDescription>
              </Field>
              <Field>
                <Label htmlFor="field-demo-kit-label">Kit Label</Label>
                <Input
                  id="field-demo-kit-label"
                  defaultValue="acme.example.com"
                  disabled
                />
              </Field>
              <Field orientation="horizontal">
                <Switch disabled />
                <FieldLabel>Managed by your admin</FieldLabel>
              </Field>
              <Field>
                <FieldLabel>Plan</FieldLabel>
                <RadioGroup defaultValue="starter">
                  <Label>
                    <RadioGroupItem value="starter" />
                    Starter
                  </Label>
                  <Label>
                    <RadioGroupItem value="team" disabled />
                    Team
                  </Label>
                </RadioGroup>
              </Field>
              <Field>
                <FieldLabel>Plan</FieldLabel>
                <RadioGroup defaultValue="starter" disabled>
                  <Label>
                    <RadioGroupItem value="starter" />
                    Starter
                  </Label>
                </RadioGroup>
              </Field>
            </div>
          </Case>
          <Case label="FieldSet disabled" className="w-full max-w-sm">
            <FieldSet disabled className="w-full">
              <FieldLegend>Billing address</FieldLegend>
              <FieldDescription>Same as the shipping address.</FieldDescription>
              <FieldGroup>
                <Field>
                  <FieldLabel>Street address</FieldLabel>
                  <Input defaultValue="12 Analytical Row" />
                </Field>
                <Field orientation="horizontal">
                  <Checkbox defaultChecked />
                  <FieldLabel>Save for next time</FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>
          </Case>
        </Pattern>
        <Pattern
          title="Long text"
          layout="stack"
          note="A wrapped label keeps its * after the last word, and a long error wraps."
        >
          <Case label="required · narrow" className="w-64">
            <Field invalid>
              <FieldLabel>
                E-Mail-Adresse für Rechnungsbenachrichtigungseinstellungen
              </FieldLabel>
              <Input required defaultValue="bartholomew@example.com" />
              <FieldError>
                Diese Adresse ist bereits mit einem anderen Arbeitsbereich
                verknüpft.
              </FieldError>
            </Field>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
