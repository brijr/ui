"use client"

import * as React from "react"
import { CircleCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  TokenInput,
  TokenInputEditor,
  createTokenInputController,
  type Token,
  type TokenInputValue,
} from "@/components/ui/token-input"

const team = ["hollis@example.com", "ines@example.com"]

const formats = [
  { value: "pdf", label: "PDF" },
  { value: "csv", label: "CSV" },
  { value: "xlsx", label: "Spreadsheet" },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function toToken(email: string): Token {
  return { type: "email", value: email, label: email, id: email }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Turns the typed addresses into tokens, in order, and drops repeats. The
 * first word that isn’t an address stays text, and so does everything after.
 */
function settle(value: TokenInputValue) {
  const seen = new Set<string>()
  const tokens: Token[] = []
  const words: string[] = []
  let invalid = ""
  let changed = false
  const keep = (token: Token) => {
    const key = token.value.toLowerCase()
    if (seen.has(key)) changed = true
    else tokens.push(token)
    seen.add(key)
  }
  for (const part of value) {
    if (typeof part !== "string") {
      keep(part)
      continue
    }
    for (const word of part.split(/[\s,;]+/)) {
      if (!word) continue
      if (invalid || !emailPattern.test(word)) {
        invalid ||= word
        words.push(word)
      } else {
        changed = true
        keep(toToken(word))
      }
    }
  }
  return {
    value: [
      ...tokens.flatMap((token) => [token, " "]),
      ...(words.length > 0 ? [words.join(" ")] : []),
    ],
    count: tokens.length,
    invalid,
    changed,
  }
}

export default function SendReport({
  recipients = team,
}: {
  recipients?: string[]
}) {
  const [controller] = React.useState(createTokenInputController)
  const [initial] = React.useState(() =>
    recipients.flatMap((email) => [toToken(email), " "])
  )
  const [error, setError] = React.useState("")
  // What screen readers hear about the address being typed.
  const [notice, setNotice] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [sent, setSent] = React.useState("")

  // Runs on Enter, on send, and after a space, comma or semicolon.
  const commit = (value: TokenInputValue, sending = false) => {
    const result = settle(value)
    // The input may still be applying the change that ended the address.
    if (result.changed) queueMicrotask(() => controller.setValue(result.value))
    const message = result.invalid
      ? `“${result.invalid}” isn’t a full email address.`
      : sending && result.count === 0
        ? "Add at least one email address."
        : ""
    setError(message)
    setNotice(message)
    return { count: result.count, message }
  }

  return (
    <Card
      render={
        <form
          onSubmit={async (event) => {
            event.preventDefault()
            if (pending) return
            const { count, message } = commit(controller.getValue(), true)
            setSent("")
            if (message) {
              controller.focus({ at: "end" })
              return
            }
            setPending(true)
            await wait(1000)
            setPending(false)
            setSent(`Sent to ${count} ${count === 1 ? "person" : "people"}`)
          }}
        />
      }
    >
      <CardHeader>
        <CardTitle render={<h3 />}>October report</CardTitle>
        <CardDescription>Revenue and usage for Acme, Oct 1–31.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <Field invalid={error ? true : undefined}>
            <FieldLabel>Recipients</FieldLabel>
            <TokenInput
              name="recipients"
              controller={controller}
              defaultValue={initial}
              onValueChange={(value, details) => {
                if (details.reason === "imperative") return
                const typed = (details.event as InputEvent | undefined)?.data
                if (
                  details.reason === "paste" ||
                  details.reason === "drop" ||
                  details.inputType === "insertLineBreak" ||
                  /[\s,;]/.test(typed ?? "")
                ) {
                  commit(value)
                } else {
                  // Editing clears the error until the next check.
                  setError("")
                  setNotice("")
                }
              }}
              onSubmit={(value) => commit(value)}
            >
              <TokenInputEditor placeholder="Add an email" />
            </TokenInput>
            {error ? <FieldError match>{error}</FieldError> : null}
          </Field>
          <p aria-live="polite" className="sr-only">
            {notice}
          </p>
          <Field className="flex-row items-center justify-between">
            <FieldLabel>Format</FieldLabel>
            <Select name="format" items={formats} defaultValue="pdf">
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {formats.map((format) => (
                  <SelectItem key={format.value} value={format.value}>
                    {format.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal">
            <FieldLabel>Include charts</FieldLabel>
            <Switch name="charts" defaultChecked />
          </Field>
        </div>
      </CardContent>
      <CardFooter className="gap-3">
        <Button
          type="submit"
          size="sm"
          disabled={pending}
          focusableWhenDisabled
          data-pending={pending || undefined}
        >
          <span data-show="idle">Send report</span>
          <span data-show="pending" className="flex justify-center">
            <Spinner aria-label="Sending" />
          </span>
        </Button>
        <p
          aria-live="polite"
          className="flex items-center gap-1.5 text-success"
        >
          {sent ? (
            <>
              <CircleCheckIcon aria-hidden="true" className="size-4" />
              {sent}
            </>
          ) : null}
        </p>
      </CardFooter>
    </Card>
  )
}
