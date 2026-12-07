import { DownloadIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Ledger,
  LedgerItem,
  LedgerLabel,
  LedgerList,
  LedgerTitle,
  LedgerValue,
} from "@/components/ui/ledger"

type Line = { label: string; amount: number }

const lines: Line[] = [
  { label: "Pro plan, monthly", amount: 20 },
  { label: "Extra seats × 2", amount: 16 },
]

const dollars = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" })

export default function Receipt() {
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0)
  const tax = Math.round(subtotal * 0.0825 * 100) / 100

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Receipt</CardTitle>
        <CardDescription>Invoice 2026-0112</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            <DownloadIcon />
            PDF
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <Ledger>
            <LedgerTitle render={<h4 />}>Payment</LedgerTitle>
            <LedgerList>
              <LedgerItem>
                <LedgerLabel>Paid</LedgerLabel>
                <LedgerValue>November 12, 2026</LedgerValue>
              </LedgerItem>
              <LedgerItem>
                <LedgerLabel>Method</LedgerLabel>
                <LedgerValue>Visa ending 4242</LedgerValue>
              </LedgerItem>
              <LedgerItem>
                <LedgerLabel>Billed to</LedgerLabel>
                <LedgerValue>Acme Inc.</LedgerValue>
              </LedgerItem>
            </LedgerList>
          </Ledger>
          <Ledger>
            <LedgerTitle render={<h4 />}>Summary</LedgerTitle>
            <LedgerList>
              {lines.map((line) => (
                <LedgerItem key={line.label}>
                  <LedgerLabel>{line.label}</LedgerLabel>
                  <LedgerValue>{dollars(line.amount)}</LedgerValue>
                </LedgerItem>
              ))}
              <LedgerItem>
                <LedgerLabel>Tax</LedgerLabel>
                <LedgerValue>{dollars(tax)}</LedgerValue>
              </LedgerItem>
              <LedgerItem variant="total">
                <LedgerLabel>Total</LedgerLabel>
                <LedgerValue>{dollars(subtotal + tax)}</LedgerValue>
              </LedgerItem>
            </LedgerList>
          </Ledger>
        </div>
      </CardContent>
    </Card>
  )
}
