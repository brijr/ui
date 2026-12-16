"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

type Key = { name: string; prefix: string; used: string }

const issued: Key[] = [
  { name: "Production", prefix: "acme_live_4f9a", used: "Used today" },
  { name: "Staging", prefix: "acme_test_81c2", used: "Used Oct 13" },
]

// A server makes the rest of the key, and stores only its hash.
const secret = (prefix: string) => `${prefix}7c1e9b52d0a84f6`

export default function ApiKeys({ start = issued }: { start?: Key[] }) {
  const [keys, setKeys] = React.useState(start)
  const [count, setCount] = React.useState(0)
  // Names can repeat, so keys are told apart by their prefix.
  const fresh = keys.find((key) => key.prefix === `acme_test_new${count}`)
  const nameOf = (prefix: unknown) =>
    keys.find((key) => key.prefix === prefix)?.name

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>API keys</CardTitle>
        <CardAction>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const name = `Key ${count + 1}`
              const prefix = `acme_test_new${count + 1}`
              setKeys([{ name, prefix, used: "Never used" }, ...keys])
              setCount(count + 1)
            }}
          >
            New key
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <p aria-live="polite" className="sr-only">
            {fresh ? `${fresh.name} created` : null}
          </p>
          {fresh ? (
            <Field>
              <FieldLabel>{fresh.name}</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  readOnly
                  value={secret(fresh.prefix)}
                  onFocus={(event) => event.currentTarget.select()}
                />
                <InputGroupAddon align="inline-end">
                  <CopyButton value={secret(fresh.prefix)} size="xs">
                    Copy
                  </CopyButton>
                </InputGroupAddon>
              </InputGroup>
              <FieldDescription>
                Copy it now. You won’t see it again.
              </FieldDescription>
            </Field>
          ) : null}
          <AlertDialog>
            {keys.length > 0 ? (
              <ul className="flex flex-col divide-y">
                {keys.map((key) => (
                  <li
                    key={key.prefix}
                    className="flex items-center gap-2 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="min-w-0 wrap-break-word">
                          {key.name}
                        </span>
                        {key.used === "Never used" ? (
                          <Badge variant="info">New</Badge>
                        ) : null}
                      </p>
                      {/* The prefix is what tells keys apart, so it wraps
                        instead of losing its end. The dot sits in the gap
                        and is clipped when the date wraps to a new line. */}
                      <p className="flex flex-wrap items-baseline gap-x-3 overflow-hidden text-muted-foreground">
                        <code
                          dir="ltr"
                          className="min-w-0 font-mono text-xs wrap-anywhere"
                        >
                          {key.prefix}…
                        </code>
                        <span className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -start-2"
                          >
                            ·
                          </span>
                          {key.used}
                        </span>
                      </p>
                    </div>
                    <AlertDialogTrigger
                      payload={key.prefix}
                      render={
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Revoke ${key.name}, ${key.prefix}`}
                        />
                      }
                    >
                      Revoke
                    </AlertDialogTrigger>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No API keys.</p>
            )}
            <AlertDialogContent>
              {({ payload: prefix }) => (
                <>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Revoke “{nameOf(prefix)}”?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Anything using this key stops working at once.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() =>
                        setKeys(keys.filter((key) => key.prefix !== prefix))
                      }
                    >
                      Revoke key
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </>
              )}
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}
