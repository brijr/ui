"use client"

import * as React from "react"
import { TicketPercentIcon } from "lucide-react"

import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Ledger,
  LedgerItem,
  LedgerLabel,
  LedgerList,
  LedgerValue,
} from "@/components/ui/ledger"

// Each code and the share of the subtotal it takes off.
const offers: Record<string, number> = { WELCOME10: 0.1 }

function dollars(amount: number) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" })
}

export default function PromoCode({
  subtotal = 110,
  codes = offers,
}: {
  subtotal?: number
  codes?: Record<string, number>
}) {
  const [applied, setApplied] = React.useState<string | null>(null)
  const [invalid, setInvalid] = React.useState(false)
  const [removed, setRemoved] = React.useState(false)
  const [status, setStatus] = React.useState("")

  const off = (code: string) => Math.round(subtotal * codes[code] * 100) / 100
  const discount = applied ? off(applied) : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Promo code</CardTitle>
        <CardDescription>For this demo, try WELCOME10.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {/* The applied code takes the field’s place at the same height. */}
          {applied ? (
            <div className="flex h-9 items-center gap-2 rounded-lg border border-input ps-3 pe-1 pointer-coarse:min-h-11">
              <TicketPercentIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="truncate">{applied}</span>
              <span className="text-muted-foreground tabular-nums">
                {Math.round(codes[applied] * 100)}% off
              </span>
              <Button
                size="xs"
                variant="ghost"
                autoFocus
                aria-label={`Remove ${applied}`}
                className="ms-auto"
                onClick={() => {
                  setApplied(null)
                  setRemoved(true)
                  setStatus(`${applied} removed. Total ${dollars(subtotal)}.`)
                }}
              >
                Remove
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const value = new FormData(event.currentTarget).get("promo")
                const code = String(value).trim().toUpperCase()
                if (Object.hasOwn(codes, code)) {
                  setApplied(code)
                  setInvalid(false)
                  setStatus(
                    `${code} applied. Total ${dollars(subtotal - off(code))}.`
                  )
                } else {
                  setInvalid(true)
                  setStatus("That code isn’t valid or has expired.")
                }
              }}
            >
              <Field name="promo" invalid={invalid || undefined}>
                <InputGroup>
                  <InputGroupInput
                    aria-label="Promo code"
                    placeholder="Enter a code"
                    required
                    autoComplete="off"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    // After a removal, focus comes back here.
                    autoFocus={removed}
                    onValueChange={() => {
                      setInvalid(false)
                      setStatus("")
                    }}
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton type="submit" variant="secondary">
                      Apply
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError match="valueMissing">Enter a code.</FieldError>
                {invalid ? (
                  <FieldError match>
                    That code isn’t valid or has expired.
                  </FieldError>
                ) : null}
              </Field>
            </form>
          )}
          <AutoHeight>
            <Ledger>
              <LedgerList>
                <LedgerItem>
                  <LedgerLabel>Subtotal</LedgerLabel>
                  <LedgerValue>{dollars(subtotal)}</LedgerValue>
                </LedgerItem>
                {applied ? (
                  <LedgerItem>
                    <LedgerLabel>Discount</LedgerLabel>
                    <LedgerValue>−{dollars(discount)}</LedgerValue>
                  </LedgerItem>
                ) : null}
                <LedgerItem variant="total">
                  <LedgerLabel>Total</LedgerLabel>
                  <LedgerValue>{dollars(subtotal - discount)}</LedgerValue>
                </LedgerItem>
              </LedgerList>
            </Ledger>
          </AutoHeight>
          <p aria-live="polite" className="sr-only">
            {status}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
