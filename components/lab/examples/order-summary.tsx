"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/components/ui/number-input"

const start = [
  { name: "Desk lamp", detail: "Black", price: 68, quantity: 1 },
  { name: "Notebook", detail: "A5, dotted", price: 14, quantity: 3 },
]

const dollars = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" })

export default function OrderSummary() {
  const [items, setItems] = React.useState(start)
  const title = React.useRef<HTMLHeadingElement>(null)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle
          render={<h3 ref={title} tabIndex={-1} className="outline-none" />}
        >
          Your order
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="flex flex-col items-start gap-3">
            <p className="text-muted-foreground">Your order is empty.</p>
            <Button
              size="sm"
              variant="outline"
              autoFocus
              onClick={() => {
                title.current?.focus()
                setItems(start)
              }}
            >
              Put items back
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{item.name}</p>
                  <p className="truncate text-muted-foreground">
                    {item.detail} · {dollars(item.price)}
                  </p>
                </div>
                <NumberInput
                  className="w-28"
                  min={1}
                  max={9}
                  value={item.quantity}
                  onValueChange={(next) =>
                    setItems(
                      items.map((other) =>
                        other === item
                          ? { ...item, quantity: next ?? item.quantity }
                          : other
                      )
                    )
                  }
                >
                  <NumberInputGroup>
                    <NumberInputDecrement
                      aria-label={`One fewer ${item.name}`}
                    />
                    <NumberInputControl
                      aria-label={`Quantity of ${item.name}`}
                    />
                    <NumberInputIncrement
                      aria-label={`One more ${item.name}`}
                    />
                  </NumberInputGroup>
                </NumberInput>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Remove ${item.name}`}
                  onClick={(event) => {
                    const row = event.currentTarget.closest("li")
                    const next =
                      row?.nextElementSibling ?? row?.previousElementSibling
                    next?.querySelector<HTMLElement>(":scope > button")?.focus()
                    setItems(items.filter((other) => other !== item))
                  }}
                >
                  <XIcon />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <span aria-live="polite" className="font-medium tabular-nums">
          <span className="font-normal text-muted-foreground">Total</span>{" "}
          {dollars(total)}
        </span>
        <Button size="sm" disabled={items.length === 0} focusableWhenDisabled>
          Check out
        </Button>
      </CardFooter>
    </Card>
  )
}
