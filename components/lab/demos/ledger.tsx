import { ArrowUpRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Ledger,
  LedgerItem,
  LedgerLabel,
  LedgerList,
  LedgerTitle,
  LedgerValue,
} from "@/components/ui/ledger"

import { Case, Demo, Pattern } from "../demo"

const services = [
  ["Product design", "Zero to one, interfaces, design systems"],
  ["Engineering", "Web apps, native apps, frontend"],
  ["AI engineering", "Agents, LLM apps, MCP"],
  ["Brand and web", "Identity, websites, landing pages"],
]

export default function LedgerDemo() {
  return (
    <>
      <Demo title="Example" anchor="in-a-card" preview="plain">
        <div className="w-full max-w-md">
          <Card className="w-full">
            <CardHeader>
              <CardTitle render={<h3 />}>Receipt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                <Ledger>
                  <LedgerTitle render={<h4 />}>Payment</LedgerTitle>
                  <LedgerList>
                    <LedgerItem>
                      <LedgerLabel>Paid</LedgerLabel>
                      <LedgerValue>Nov 12, 2026</LedgerValue>
                    </LedgerItem>
                    <LedgerItem>
                      <LedgerLabel>Method</LedgerLabel>
                      <LedgerValue>Visa ending 4242</LedgerValue>
                    </LedgerItem>
                  </LedgerList>
                </Ledger>
                <Ledger>
                  <LedgerTitle render={<h4 />}>Summary</LedgerTitle>
                  <LedgerList>
                    <LedgerItem>
                      <LedgerLabel>Pro plan</LedgerLabel>
                      <LedgerValue>$20.00</LedgerValue>
                    </LedgerItem>
                    <LedgerItem>
                      <LedgerLabel>Extra seats × 2</LedgerLabel>
                      <LedgerValue>$16.00</LedgerValue>
                    </LedgerItem>
                    <LedgerItem variant="total">
                      <LedgerLabel>Total</LedgerLabel>
                      <LedgerValue>$36.00</LedgerValue>
                    </LedgerItem>
                  </LedgerList>
                </Ledger>
              </div>
            </CardContent>
          </Card>
        </div>
      </Demo>
      <Demo title="Section" layout="compare">
        <Case
          label="LedgerTitle + LedgerList"
          className="max-w-md items-stretch"
        >
          <Ledger>
            <LedgerTitle render={<h3 />}>Service</LedgerTitle>
            <LedgerList>
              {services.map(([label, value]) => (
                <LedgerItem key={label}>
                  <LedgerLabel>{label}</LedgerLabel>
                  <LedgerValue>{value}</LedgerValue>
                </LedgerItem>
              ))}
            </LedgerList>
          </Ledger>
        </Case>
        <Case label="no title" className="max-w-md items-stretch">
          <Ledger>
            <LedgerList>
              <LedgerItem>
                <LedgerLabel>Plan</LedgerLabel>
                <LedgerValue>Pro, billed yearly</LedgerValue>
              </LedgerItem>
              <LedgerItem>
                <LedgerLabel>Renews</LedgerLabel>
                <LedgerValue>March 4, 2027</LedgerValue>
              </LedgerItem>
            </LedgerList>
          </Ledger>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Values"
          note="Numbers line up in columns. Anything inline can be a value. Text keeps its own direction, so a refund keeps its minus in front on a right-to-left page."
          layout="stack"
        >
          <Case label="numbers" className="max-w-md items-stretch">
            <Ledger>
              <LedgerTitle>Summary</LedgerTitle>
              <LedgerList>
                <LedgerItem>
                  <LedgerLabel>Subtotal</LedgerLabel>
                  <LedgerValue>$110.00</LedgerValue>
                </LedgerItem>
                <LedgerItem>
                  <LedgerLabel>Tax</LedgerLabel>
                  <LedgerValue>$9.08</LedgerValue>
                </LedgerItem>
                <LedgerItem variant="total">
                  <LedgerLabel>Total</LedgerLabel>
                  <LedgerValue>$119.08</LedgerValue>
                </LedgerItem>
              </LedgerList>
            </Ledger>
          </Case>
          <Case label="badge, link" className="max-w-md items-stretch">
            <Ledger>
              <LedgerTitle>Project</LedgerTitle>
              <LedgerList>
                <LedgerItem>
                  <LedgerLabel>Status</LedgerLabel>
                  <LedgerValue>
                    <Badge variant="success">Live</Badge>
                  </LedgerValue>
                </LedgerItem>
                <LedgerItem>
                  <LedgerLabel>Domain</LedgerLabel>
                  <LedgerValue>
                    <a
                      href="https://ui.bridger.to"
                      className="inline-flex items-center gap-0.5 rounded-sm underline decoration-brand underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      ui.bridger.to
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-3.5 rtl:-scale-x-100"
                      />
                    </a>
                  </LedgerValue>
                </LedgerItem>
                <LedgerItem>
                  <LedgerLabel>Updated</LedgerLabel>
                  <LedgerValue>2 minutes ago</LedgerValue>
                </LedgerItem>
              </LedgerList>
            </Ledger>
          </Case>
          <Case label="dir=rtl" className="max-w-md items-stretch">
            <div dir="rtl" lang="ar" className="w-full">
              <Ledger>
                <LedgerTitle>الملخص</LedgerTitle>
                <LedgerList>
                  <LedgerItem>
                    <LedgerLabel>المجموع الفرعي</LedgerLabel>
                    <LedgerValue>$110.00</LedgerValue>
                  </LedgerItem>
                  <LedgerItem>
                    <LedgerLabel>استرداد</LedgerLabel>
                    <LedgerValue>−$20.00</LedgerValue>
                  </LedgerItem>
                  <LedgerItem variant="total">
                    <LedgerLabel>الإجمالي</LedgerLabel>
                    <LedgerValue>$90.00</LedgerValue>
                  </LedgerItem>
                </LedgerList>
              </Ledger>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Long content"
          note="A label keeps up to half the row; past that both sides wrap, and the value stays flush to the end."
          layout="stack"
        >
          <Case label="long value" className="max-w-xs items-stretch">
            <Ledger>
              <LedgerList>
                <LedgerItem>
                  <LedgerLabel>Email</LedgerLabel>
                  <LedgerValue>
                    maximilian.featherstonehaugh@example.com
                  </LedgerValue>
                </LedgerItem>
                <LedgerItem>
                  <LedgerLabel>Address</LedgerLabel>
                  <LedgerValue>
                    1600 Amphitheatre Parkway, Mountain View, CA 94043
                  </LedgerValue>
                </LedgerItem>
              </LedgerList>
            </Ledger>
          </Case>
          <Case label="long label" className="max-w-xs items-stretch">
            <Ledger>
              <LedgerList>
                <LedgerItem>
                  <LedgerLabel>Average time to first response</LedgerLabel>
                  <LedgerValue>2h</LedgerValue>
                </LedgerItem>
              </LedgerList>
            </Ledger>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
