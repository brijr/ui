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
  const [email, setEmail] = React.useState("")
  const [sent, setSent] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Sign in to Acme</CardTitle>
        <CardDescription aria-live="polite">
          {sent
            ? `We sent a link to ${email}.`
            : "We’ll email you a link. No password needed."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sent ? (
          <Button
            variant="outline"
            size="sm"
            autoFocus
            onClick={() => setSent(false)}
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
              try {
                // Stands in for a request.
                await new Promise((resolve) => setTimeout(resolve, 800))
                setEmail(String(data.get("email")))
                setSent(true)
              } finally {
                setPending(false)
              }
            }}
          >
            <Field name="email" className="w-full">
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                required
                autoComplete="email"
                defaultValue={email}
                autoFocus={email !== ""}
              />
              <FieldError match="valueMissing">Enter your email.</FieldError>
              <FieldError match="typeMismatch">
                Enter a full email address.
              </FieldError>
            </Field>
            <Button
              type="submit"
              disabled={pending}
              focusableWhenDisabled
              data-pending={pending || undefined}
            >
              <span data-show="idle">Email me a link</span>
              <span data-show="pending">Sending…</span>
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
