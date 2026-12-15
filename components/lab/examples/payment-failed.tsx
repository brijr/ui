"use client"

import * as React from "react"
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function PaymentFailed() {
  const [paid, setPaid] = React.useState(false)
  const heading = React.useRef<HTMLHeadingElement>(null)

  // Retry hides once the payment goes through, so focus moves to the heading.
  React.useEffect(() => {
    if (paid) heading.current?.focus()
  }, [paid])

  return (
    // It is on the page from the start and changes in place, so it drops the
    // alert role. The paid line announces the result once.
    <Alert variant={paid ? "success" : "destructive"} role={undefined}>
      {paid ? <CircleCheckIcon /> : <CircleAlertIcon />}
      <AlertTitle render={<h3 ref={heading} tabIndex={-1} />}>
        {paid ? "Payment complete" : "Payment failed"}
      </AlertTitle>
      <AlertDescription>
        {/* Both states share one cell, so the alert keeps its height. */}
        <div className="grid">
          <div className="col-start-1 row-start-1">
            <p aria-live="polite">
              {paid ? "Paid $24.00 on Nov\u00a02." : null}
            </p>
            {paid ? (
              <div className="mt-2 flex">
                <Button size="sm" variant="outline">
                  View receipt
                </Button>
              </div>
            ) : null}
          </div>
          <div
            inert={paid}
            className={
              paid
                ? "invisible col-start-1 row-start-1"
                : "col-start-1 row-start-1"
            }
          >
            <p>
              Your card ending 4242 was declined on Nov&nbsp;1. We’ll try again
              on Nov&nbsp;4.
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm">Update card</Button>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  await wait(900)
                  setPaid(true)
                }}
              >
                <span data-show="idle">Retry now</span>
                <span data-show="pending">Retrying…</span>
              </Button>
            </div>
          </div>
        </div>
      </AlertDescription>
    </Alert>
  )
}
