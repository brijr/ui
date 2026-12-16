"use client"

import * as React from "react"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export default function Newsletter() {
  const [email, setEmail] = React.useState("")
  const status = React.useRef<HTMLParagraphElement>(null)

  return (
    <section className="flex flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground">
      <div className="text-lg leading-6">
        <h3>The Acme newsletter</h3>
        <p className="text-pretty text-muted-foreground">
          Release notes and the stories behind them.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {/* The confirmation takes the field’s place at the field’s height, so the line below stays put. */}
        <div className="flex min-h-9 flex-col justify-center pointer-coarse:min-h-11">
          {email ? null : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                // Focus the message before the field leaves, so focus stays in the block.
                status.current?.focus()
                setEmail(String(new FormData(event.currentTarget).get("email")))
              }}
            >
              <Field name="email">
                <FieldLabel className="sr-only">Email</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton type="submit" variant="default">
                      Subscribe
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError match="valueMissing">Enter your email.</FieldError>
                <FieldError match="typeMismatch">
                  Enter a full address, like lena@example.com.
                </FieldError>
              </Field>
            </form>
          )}
          <p
            ref={status}
            tabIndex={-1}
            role="status"
            className="text-sm wrap-anywhere outline-none"
          >
            {email ? `Check ${email} to confirm.` : null}
          </p>
        </div>
        <p className="text-sm text-pretty text-muted-foreground">
          One email a month. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
