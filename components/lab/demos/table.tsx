"use client"

import * as React from "react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Case, Demo, Pattern } from "../demo"

const invoices = [
  { id: "INV-001", status: "Paid", method: "Credit card", total: "$250.00" },
  { id: "INV-002", status: "Pending", method: "PayPal", total: "$1,150.00" },
  { id: "INV-003", status: "Unpaid", method: "Bank transfer", total: "$35.50" },
  { id: "INV-004", status: "Paid", method: "Credit card", total: "$12,450.00" },
]

const statusVariant = {
  Paid: "secondary",
  Pending: "outline",
  Unpaid: "destructive",
} as const

const regions = [
  "us-east-1",
  "us-west-2",
  "eu-west-1",
  "eu-central-1",
  "ap-southeast-1",
  "ap-northeast-1",
  "sa-east-1",
]

const members = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Admin" },
  { name: "Linus Torvalds", email: "linus@example.com", role: "Member" },
]
export default function TableDemo() {
  const [selected, setSelected] = React.useState(() =>
    members.slice(0, 2).map((m) => m.email)
  )
  return (
    <>
      <Demo
        title="Example"
        anchor="selection"
        note="Select individual members or use the header to select everyone."
        preview="paper"
      >
        <div className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Checkbox
                    aria-label="Select all"
                    checked={
                      selected.length === members.length
                        ? true
                        : selected.length === 0
                          ? false
                          : "indeterminate"
                    }
                    onCheckedChange={(all) =>
                      setSelected(all ? members.map((m) => m.email) : [])
                    }
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="max-sm:hidden">Email</TableHead>
                <TableHead>Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map(({ name, email, role }) => {
                const checked = selected.includes(email)
                return (
                  <TableRow
                    key={email}
                    data-state={checked ? "selected" : undefined}
                  >
                    <TableCell>
                      <Checkbox
                        aria-label={`Select ${name}`}
                        checked={checked}
                        onCheckedChange={(next) =>
                          setSelected((current) =>
                            next
                              ? [...current, email]
                              : current.filter((id) => id !== email)
                          )
                        }
                      />
                    </TableCell>
                    <TableCell
                      render={<th scope="row" />}
                      className="text-start"
                    >
                      {name}
                    </TableCell>
                    <TableCell className="max-sm:hidden">{email}</TableCell>
                    <TableCell>{role}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="All parts"
          note="Headers use the same weight as values, with quieter ink. Hover a row. INV-002 is selected."
          layout="stack"
        >
          <Case label="TableCaption · TableFooter" className="w-full">
            <Table>
              <TableCaption>Invoices for March 2026.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-end">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow
                    key={invoice.id}
                    data-state={
                      invoice.id === "INV-002" ? "selected" : undefined
                    }
                  >
                    <TableCell>
                      <span>{invoice.id}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          statusVariant[
                            invoice.status as keyof typeof statusVariant
                          ]
                        }
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{invoice.method}</TableCell>
                    <TableCell className="text-end">
                      <span className="tabular-nums">{invoice.total}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3}>Total</TableCell>
                  <TableCell className="text-end">
                    <span className="tabular-nums">$13,885.50</span>
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </Case>
        </Pattern>
        <Pattern
          title="Numeric"
          note="End-aligned numeric columns with tabular-nums."
          layout="stack"
        >
          <Case label="text-end · tabular-nums" className="w-full max-w-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Region</TableHead>
                  <TableHead className="text-end">Requests</TableHead>
                  <TableHead className="text-end">p95 (ms)</TableHead>
                  <TableHead className="text-end">Errors</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["us-east-1", "1,204,881", "112", "0.02%"],
                  ["eu-west-1", "88,410", "97", "0.10%"],
                  ["ap-south-1", "7,002", "1,480", "4.31%"],
                ].map(([region, requests, p95, errors]) => (
                  <TableRow key={region}>
                    <TableCell>{region}</TableCell>
                    <TableCell className="text-end">
                      <span className="tabular-nums">{requests}</span>
                    </TableCell>
                    <TableCell className="text-end">
                      <span className="tabular-nums">{p95}</span>
                    </TableCell>
                    <TableCell className="text-end">
                      <span className="tabular-nums">{errors}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Case>
        </Pattern>
        <Pattern
          title="Overflow"
          note="A wide table in a max-w-lg container scrolls horizontally inside the table container. The side that hides columns fades out, and keyboard focus swaps the fade for the ring."
          layout="stack"
        >
          <Case label="wide · overflow-x-auto" className="w-full max-w-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  {regions.map((region) => (
                    <TableHead key={region} className="text-end">
                      {region}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {["api", "web", "worker"].map((service, row) => (
                  <TableRow key={service}>
                    <TableCell>
                      <span>{service}</span>
                    </TableCell>
                    {regions.map((region, col) => (
                      <TableCell key={region} className="text-end">
                        <span className="tabular-nums">
                          {((row + 1) * (col + 3) * 37) % 1000}
                        </span>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Case>
          <Case
            label="long cell text · whitespace-nowrap"
            className="w-full max-w-lg"
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead className="text-end">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    Deployment of commit 4f9a2c1 to production failed health
                    checks and was rolled back automatically
                  </TableCell>
                  <TableCell className="text-end">
                    <span className="tabular-nums">09:41</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Case>
        </Pattern>
        <Pattern
          title="Empty"
          layout="stack"
          note={
            <>
              Filter by payment status in{" "}
              <Link
                href="/screens/records"
                className="underline underline-offset-4"
              >
                Records
              </Link>{" "}
              to see the table adjust to fewer rows.
            </>
          }
        >
          <Case label="no rows" className="w-full max-w-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-end">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    <span className="text-muted-foreground">
                      No invoices yet.
                    </span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Case>
          <Case label="header only" className="w-full max-w-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-end">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody />
            </Table>
          </Case>
        </Pattern>
        <Pattern
          title="Render"
          layout="stack"
          note="The first cell uses a semantic row header. It keeps the weight and start edge of a normal cell."
        >
          <Case
            label='TableCell render={<th scope="row" />}'
            className="w-full max-w-lg"
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-end">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.slice(0, 3).map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell
                      render={<th scope="row" />}
                      className="text-start"
                    >
                      {invoice.id}
                    </TableCell>
                    <TableCell>{invoice.status}</TableCell>
                    <TableCell className="text-end">{invoice.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
