"use client"

import * as React from "react"
import { CircleCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function VerifyCode({
  email = "hollis@example.com",
}: {
  email?: string
}) {
  const [code, setCode] = React.useState("")
  const [wait, setWait] = React.useState(0)
  const complete = code.length === 6
  const verified = code === "123456"

  React.useEffect(() => {
    if (wait === 0) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Check your email</CardTitle>
        <CardDescription>
          We sent a 6-digit code to {email}. For this demo, it’s 123456.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start gap-4">
          <Field invalid={(complete && !verified) || undefined}>
            <FieldLabel>Code</FieldLabel>
            <InputOTP
              maxLength={6}
              value={code}
              readOnly={verified}
              onValueChange={(next) => setCode(next)}
            >
              <InputOTPGroup>
                {Array.from({ length: 6 }, (_, index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            </InputOTP>
            {complete && !verified ? (
              <FieldError>That code isn’t right. Try again.</FieldError>
            ) : null}
          </Field>
          <div className="flex min-h-8 items-center">
            <p aria-live="polite">
              {verified ? (
                <span className="flex items-center gap-2 text-success">
                  <CircleCheckIcon aria-hidden="true" className="size-4" />
                  Email confirmed
                </span>
              ) : wait > 0 ? (
                <span className="sr-only">Code sent</span>
              ) : null}
            </p>
            {!verified ? (
              <Button
                size="sm"
                variant="outline"
                disabled={wait > 0}
                focusableWhenDisabled
                onClick={() => {
                  setCode("")
                  setWait(30)
                }}
              >
                {wait > 0 ? "Code sent" : "Send a new code"}
                {wait > 0 ? (
                  <span aria-hidden="true" className="tabular-nums">
                    {wait}s
                  </span>
                ) : null}
              </Button>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
