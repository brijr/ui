"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, RefreshCwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Status = "Paid" | "Pending" | "Refunded" | "Failed"

type Order = {
  id: number
  date: string
  customer: string
  status: Status
  total: number
}

const variants = {
  Paid: "success",
  Pending: "warning",
  Refunded: "secondary",
  Failed: "destructive",
} as const

// Number, date, customer, status and total in dollars.
const rows: [number, string, string, Status, number][] = [
  [1062, "Nov 14", "Ines Duarte", "Pending", 240],
  [1061, "Nov 13", "Theo Park", "Paid", 86.5],
  [1060, "Nov 13", "Marta Silva", "Paid", 1120],
  [1059, "Nov 12", "Lena Ortiz", "Failed", 54],
  [1058, "Nov 11", "Ines Duarte", "Paid", 312.75],
  [1057, "Nov 9", "Theo Park", "Refunded", 48],
  [1056, "Nov 8", "Lena Ortiz", "Paid", 196],
  [1055, "Nov 6", "Marta Silva", "Paid", 72.4],
  [1054, "Nov 5", "Ines Duarte", "Pending", 128],
  [1053, "Nov 3", "Theo Park", "Paid", 89.99],
  [1052, "Nov 1", "Lena Ortiz", "Paid", 215],
  [1051, "Oct 30", "Marta Silva", "Refunded", 36],
  [1050, "Oct 28", "Ines Duarte", "Paid", 410],
  [1049, "Oct 25", "Theo Park", "Paid", 158.25],
  [1048, "Oct 22", "Lena Ortiz", "Paid", 64],
]

const recent: Order[] = rows.map(([id, date, customer, status, total]) => ({
  id,
  date,
  customer,
  status,
  total,
}))

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

const pageSize = 5

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * While loading, a value keeps its size under a skeleton, so nothing moves.
 * Text gets a bar shorter than its line; `fit` covers the whole value.
 */
function Hold({
  loading,
  fit,
  children,
}: {
  loading: boolean
  fit?: boolean
  children: React.ReactNode
}) {
  if (!loading) return children
  return (
    <Skeleton
      render={<span />}
      className={fit ? "inline-flex" : "inline-flex h-3 items-center"}
    >
      <span className="invisible">{children}</span>
    </Skeleton>
  )
}

export default function Orders({ orders = recent }: { orders?: Order[] }) {
  const [page, setPage] = React.useState(1)
  const [loading, setLoading] = React.useState(false)
  const [updated, setUpdated] = React.useState("Updated 5 minutes ago")
  const title = React.useId()

  const first = (page - 1) * pageSize
  const shown = orders.slice(first, first + pageSize)

  return (
    <Card className="@container">
      <CardHeader>
        <CardTitle render={<h3 id={title} />}>Orders</CardTitle>
        <CardDescription aria-live="polite">{updated}</CardDescription>
        <CardAction>
          <Button
            size="sm"
            variant="outline"
            onClick={async () => {
              setLoading(true)
              await wait(600)
              setLoading(false)
              setUpdated("Updated just now")
            }}
          >
            <RefreshCwIcon data-show="idle" data-icon="inline-start" />
            <Spinner data-show="pending" data-icon="inline-start" aria-hidden />
            Refresh
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <p className="text-muted-foreground">
            No orders yet. New ones show up here as they come in.
          </p>
        ) : (
          <Table aria-labelledby={title} aria-busy={loading || undefined}>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead className="hidden @md:table-cell">Date</TableHead>
                <TableHead className="hidden @sm:table-cell">
                  Customer
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((order) => (
                <TableRow key={order.id}>
                  <TableCell render={<th scope="row" />} className="text-start">
                    <Hold loading={loading}>#{order.id}</Hold>
                    {/* Narrow, the customer moves under the order number. */}
                    <span className="block text-muted-foreground @sm:hidden">
                      <Hold loading={loading}>{order.customer}</Hold>
                    </span>
                  </TableCell>
                  <TableCell className="hidden @md:table-cell">
                    <Hold loading={loading}>{order.date}</Hold>
                  </TableCell>
                  <TableCell className="hidden @sm:table-cell">
                    <Hold loading={loading}>{order.customer}</Hold>
                  </TableCell>
                  <TableCell>
                    <Hold loading={loading} fit>
                      <Badge variant={variants[order.status]}>
                        {order.status}
                      </Badge>
                    </Hold>
                  </TableCell>
                  <TableCell className="text-end">
                    <Hold loading={loading}>{usd.format(order.total)}</Hold>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
      {orders.length > 0 ? (
        <CardFooter className="justify-end gap-2">
          {/* In a narrow card the page links need the room, so only screen
            readers get the range. */}
          <p
            aria-live="polite"
            className="sr-only text-muted-foreground tabular-nums @xs:not-sr-only @xs:me-auto"
          >
            {first + 1}–{first + shown.length} of {orders.length}
          </p>
          <Pagination
            aria-label="Order pages"
            total={orders.length}
            pageSize={pageSize}
            page={page}
            onPageChange={setPage}
            disabled={loading}
            className="mx-0 w-auto"
          >
            <PaginationContent>
              {({ items }) => (
                <>
                  <PaginationItem>
                    <PaginationPrevious aria-label="Previous page">
                      <ChevronLeftIcon className="rtl:rotate-180" />
                    </PaginationPrevious>
                  </PaginationItem>
                  {items.map((item) => (
                    <PaginationItem key={item}>
                      {typeof item === "number" ? (
                        <PaginationLink page={item} />
                      ) : (
                        <PaginationEllipsis />
                      )}
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext aria-label="Next page">
                      <ChevronRightIcon className="rtl:rotate-180" />
                    </PaginationNext>
                  </PaginationItem>
                </>
              )}
            </PaginationContent>
          </Pagination>
        </CardFooter>
      ) : null}
    </Card>
  )
}
