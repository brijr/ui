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
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/components/ui/password-input"

import { Case, Demo, Pattern } from "../demo"

export default function PasswordInputDemo() {
  const [sent, setSent] = React.useState(false)

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <Field className="w-full">
            <FieldLabel>New password</FieldLabel>
            <PasswordInput autoComplete="new-password" />
            <FieldDescription>At least 12 characters.</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Demo
        title="In a Field"
        note="The default toggle swaps icons in place. With reduced motion the icons only fade."
      >
        <Case label="current password" className="w-64">
          <Field className="w-full">
            <FieldLabel>Password</FieldLabel>
            <PasswordInput defaultValue="correct horse" />
          </Field>
        </Case>

        <Case label="defaultVisible" className="w-64">
          <Field className="w-full">
            <FieldLabel>Recovery phrase</FieldLabel>
            <PasswordInput defaultVisible defaultValue="battery staple" />
          </Field>
        </Case>
      </Demo>
      <Demo layout="compare" title="States" resettable>
        <div className="w-56 max-w-full">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <PasswordInput defaultValue="secret" />
          </Field>
        </div>
        <div className="w-56 max-w-full">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <PasswordInput readOnly defaultValue="secret" />
          </Field>
        </div>
        <div className="w-56 max-w-full">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <PasswordInput defaultValue="1234" />
            <FieldError>Use at least 12 characters.</FieldError>
          </Field>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Parts"
          note="Without a Field, name PasswordInputControl with aria-label."
        >
          <Case label="placeholder" className="w-64">
            <PasswordInput>
              <PasswordInputControl
                aria-label="Password"
                placeholder="Your password"
              />
              <PasswordInputToggle />
            </PasswordInput>
          </Case>
          <Case label="toggle text" className="w-64">
            <PasswordInput>
              <PasswordInputControl aria-label="PIN" />
              <PasswordInputToggle className="w-auto">
                {(state) => (
                  <span className="px-2 text-xs">
                    {state.visible ? "Hide" : "Show"}
                    <span className="sr-only"> PIN</span>
                  </span>
                )}
              </PasswordInputToggle>
            </PasswordInput>
          </Case>
          <Case label="caps lock" className="w-64">
            <PasswordInput>
              {(state) => (
                <>
                  <PasswordInputControl aria-label="Password with caps lock" />
                  {state.capsLock ? (
                    <span className="px-1 text-xs text-warning">Caps Lock</span>
                  ) : null}
                  <PasswordInputToggle />
                </>
              )}
            </PasswordInput>
          </Case>
        </Pattern>
        <Pattern
          title="Form"
          note="Submitting hides a shown password, so the browser offers to save it."
        >
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <Field name="password" className="w-full">
              <FieldLabel>Password</FieldLabel>
              <PasswordInput required />
              <FieldError match="valueMissing">Enter your password.</FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Sign in
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">
                {sent ? "Submitted." : null}
              </output>
            </div>
          </form>
        </Pattern>
      </Demo>
    </>
  )
}
