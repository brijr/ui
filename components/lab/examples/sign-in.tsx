"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function SignIn() {
  const [pending, setPending] = React.useState(false)
  const [sentTo, setSentTo] = React.useState("")

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Sign in to Acme</CardTitle>
        <CardDescription aria-live="polite">
          {sentTo
            ? `We sent a link to ${sentTo}.`
            : "We’ll email you a link. No password needed."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sentTo ? (
          <Button
            variant="outline"
            size="sm"
            autoFocus
            onClick={() => setSentTo("")}
          >
            Use another email
          </Button>
        ) : (
          <form
            className="flex flex-col items-start gap-4"
            onSubmit={async (event) => {
              event.preventDefault()
              if (pending) return
              const data = new FormData(event.currentTarget)
              setPending(true)
              await new Promise((resolve) => setTimeout(resolve, 800))
              setPending(false)
              setSentTo(String(data.get("email")))
            }}
          >
            <Field name="email" className="w-full">
              <FieldLabel>Email</FieldLabel>
              <Input type="email" required autoComplete="email" />
              <FieldError match="valueMissing">Enter your email.</FieldError>
              <FieldError match="typeMismatch">
                Enter a full email address.
              </FieldError>
            </Field>
            <Button type="submit" disabled={pending} focusableWhenDisabled>
              {pending ? "Sending…" : "Email me a link"}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
