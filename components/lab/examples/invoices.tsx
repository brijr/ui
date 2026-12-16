"use client"

import * as React from "react"
import { DownloadIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Invoice = {
  number: string
  date: string
  amount: string
  status: string
  variant: React.ComponentProps<typeof Badge>["variant"]
}

// Two invoices can share a date, so rows are keyed and named by number.
const history: Invoice[] = [
  {
    number: "INV-0042",
    date: "Oct 1, 2026",
    amount: "$24.00",
    status: "Due",
    variant: "warning",
  },
  {
    number: "INV-0037",
    date: "Sep 1, 2026",
    amount: "$24.00",
    status: "Paid",
    variant: "success",
  },
  {
    number: "INV-0031",
    date: "Aug 1, 2026",
    amount: "$24.00",
    status: "Failed",
    variant: "destructive",
  },
  {
    number: "INV-0026",
    date: "Jul 1, 2026",
    amount: "$16.00",
    status: "Paid",
    variant: "success",
  },
]

export default function Invoices({
  invoices = history,
}: {
  invoices?: Invoice[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        {invoices.length === 0 ? (
          <p className="text-muted-foreground">No invoices yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end">Amount</TableHead>
                <TableHead>
                  <span className="sr-only">Download</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.number}>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>
                    <Badge variant={invoice.variant}>{invoice.status}</Badge>
                  </TableCell>
                  <TableCell className="text-end">
                    {/* Keeps a refund's minus before the amount on a
                      right-to-left page. */}
                    <span dir="auto" className="tabular-nums">
                      {invoice.amount}
                    </span>
                  </TableCell>
                  <TableCell className="text-end">
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Download invoice ${invoice.number}, ${invoice.date}`}
                    >
                      <DownloadIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
