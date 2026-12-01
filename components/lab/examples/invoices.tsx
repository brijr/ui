"use client"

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

const invoices = [
  { date: "Oct 1, 2026", amount: "$24.00", status: "Due", variant: "warning" },
  { date: "Sep 1, 2026", amount: "$24.00", status: "Paid", variant: "success" },
  {
    date: "Aug 1, 2026",
    amount: "$24.00",
    status: "Failed",
    variant: "destructive",
  },
  { date: "Jul 1, 2026", amount: "$16.00", status: "Paid", variant: "success" },
] as const

export default function Invoices() {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>
                <span className="sr-only">Download</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.date}>
                <TableCell>{invoice.date}</TableCell>
                <TableCell>
                  <Badge variant={invoice.variant}>{invoice.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <span className="tabular-nums">{invoice.amount}</span>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Download the ${invoice.date} invoice`}
                  >
                    <DownloadIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
