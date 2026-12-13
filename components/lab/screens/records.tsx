"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpDownIcon,
  DownloadIcon,
  SearchIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const invoices = [
  {
    id: 1048,
    client: "Juniper Press",
    due: "Dec 22",
    status: "Open",
    amount: 2450,
  },
  { id: 1047, client: "Fieldwork", due: "Dec 20", status: "Paid", amount: 825 },
  {
    id: 1046,
    client: "Pacific Editions",
    due: "Dec 18",
    status: "Open",
    amount: 3600,
  },
  {
    id: 1045,
    client: "Atlas Books",
    due: "Dec 12",
    status: "Paid",
    amount: 470.5,
  },
  { id: 1044, client: "Meridian", due: "Dec 11", status: "Open", amount: 1250 },
  {
    id: 1043,
    client: "Halcyon Studio",
    due: "Dec 8",
    status: "Paid",
    amount: 1640,
  },
  { id: 1042, client: "Northwind", due: "Dec 6", status: "Paid", amount: 960 },
  { id: 1041, client: "Copperline", due: "Dec 4", status: "Paid", amount: 720 },
]
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export default function Records() {
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState("All")
  const [selected, setSelected] = React.useState<number[]>([])
  const [sort, setSort] = React.useState<"ascending" | "descending" | "none">(
    "none"
  )
  const SortIcon =
    sort === "ascending"
      ? ArrowUpIcon
      : sort === "descending"
        ? ArrowDownIcon
        : ArrowUpDownIcon
  const input = React.useRef<HTMLInputElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = input.current
    if (field?.value) setQuery(field.value)
  }, [])
  const rows = invoices.filter(
    (row) =>
      (status === "All" || row.status === status) &&
      `${row.client} #${row.id}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  if (sort !== "none")
    rows.sort((a, b) =>
      sort === "ascending" ? a.amount - b.amount : b.amount - a.amount
    )
  const batch = selected.length
    ? rows.filter((row) => selected.includes(row.id))
    : rows
  const csv = [
    "Invoice,Client,Due,Status,USD",
    ...batch.map((row) =>
      [row.id, row.client, row.due, row.status, row.amount.toFixed(2)].join(",")
    ),
  ].join("\r\n")
  const total = batch.reduce((sum, row) => sum + row.amount, 0)
  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 scroll-pb-16 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-8 text-sm sm:px-6 sm:pt-12 [@media(height<50rem)]:gap-4 [@media(height<50rem)]:pt-4">
      <header className="grid grid-cols-2 items-center gap-x-3 gap-y-1">
        <h1 className="text-lg tracking-tight">Invoices</h1>
        <p className="col-span-full row-start-2 text-muted-foreground sm:col-span-1">
          Horizon Press · December 2026 · USD
        </p>
        <Button
          className="col-start-2 row-start-1 min-w-30 justify-self-end sm:row-span-2"
          disabled={!batch.length}
          render={
            <a
              download="invoices.csv"
              href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
            />
          }
        >
          <DownloadIcon data-icon="inline-start" />
          <span className="tabular-nums">
            {selected.length ? `Export ${selected.length}` : "Export CSV"}
          </span>
        </Button>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <InputGroup className="sm:max-w-72">
          <InputGroupAddon>
            <SearchIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            ref={input}
            aria-label="Search invoices"
            placeholder="Client or invoice number"
            type="search"
            value={query}
            onValueChange={(value) => {
              setQuery(value)
              setSelected([])
            }}
          />
        </InputGroup>
        <SegmentedControl
          aria-label="Payment status"
          value={status}
          onValueChange={(value) => {
            if (value) {
              setStatus(value)
              setSelected([])
            }
          }}
        >
          {["All", "Open", "Paid"].map((label) => (
            <SegmentedControlItem key={label} value={label}>
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="@container min-w-0 shrink-0">
        <Table aria-label="December invoices">
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <div className="flex min-h-11 w-8 items-center justify-center">
                  <Checkbox
                    aria-label="Select all visible invoices"
                    disabled={!rows.length}
                    checked={
                      !selected.length
                        ? false
                        : selected.length === rows.length
                          ? true
                          : "indeterminate"
                    }
                    onCheckedChange={() =>
                      setSelected(
                        selected.length === rows.length
                          ? []
                          : rows.map((row) => row.id)
                      )
                    }
                  />
                </div>
              </TableHead>
              <TableHead>Client</TableHead>
              <TableHead className="hidden sm:table-cell">Invoice</TableHead>
              <TableHead className="hidden sm:table-cell">Due</TableHead>
              <TableHead className="hidden @sm:table-cell">Status</TableHead>
              <TableHead aria-sort={sort}>
                {/* Offset the padding only. Moving the border too would make the table scroll. */}
                <div className="-me-2.5 flex justify-end">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() =>
                      setSort(
                        sort === "ascending"
                          ? "descending"
                          : sort === "descending"
                            ? "none"
                            : "ascending"
                      )
                    }
                  >
                    <SortIcon data-icon="inline-start" strokeWidth={1.5} />{" "}
                    Amount
                  </Button>
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const checked = selected.includes(row.id)
              return (
                <TableRow
                  key={row.id}
                  data-state={checked ? "selected" : undefined}
                >
                  <TableCell>
                    <div className="flex min-h-7 w-8 items-center justify-center">
                      <Checkbox
                        aria-label={`Select invoice ${row.id} for ${row.client}`}
                        checked={checked}
                        onCheckedChange={() =>
                          setSelected(
                            checked
                              ? selected.filter((id) => id !== row.id)
                              : [...selected, row.id]
                          )
                        }
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="wrap-anywhere whitespace-normal">
                      {row.client}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground sm:hidden">
                      #{row.id} · {row.due}
                    </p>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <code className="font-mono text-xs text-muted-foreground">
                      #{row.id}
                    </code>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {row.due}
                  </TableCell>
                  <TableCell className="hidden @sm:table-cell">
                    <Badge
                      variant={row.status === "Paid" ? "success" : "outline"}
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-end">
                      {dollars.format(row.amount)}
                      <p className="mt-1 text-xs text-muted-foreground @sm:hidden">
                        {row.status}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
            {!rows.length && (
              <TableRow>
                <TableCell colSpan={6} className="whitespace-normal">
                  <div className="flex flex-col items-start gap-3 py-3.5">
                    <p>No invoices match these filters.</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setQuery("")
                        setStatus("All")
                        input.current?.focus()
                      }}
                    >
                      Clear filters
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div
          role="status"
          data-active={selected.length > 0 || undefined}
          className="bottom-0 flex min-h-12 items-center justify-between gap-2 border-t bg-background px-2.5 tabular-nums data-[active]:sticky"
        >
          <span className="text-muted-foreground">
            {batch.length}{" "}
            {selected.length
              ? "selected"
              : batch.length === 1
                ? "invoice"
                : "invoices"}
          </span>
          {selected.length > 0 && (
            <Button
              variant="ghost"
              size="xs"
              aria-label="Clear selection"
              className="me-auto"
              onClick={() => {
                setSelected([])
                input.current?.focus()
              }}
            >
              Clear
            </Button>
          )}
          <span>{dollars.format(total)}</span>
        </div>
      </div>
    </div>
  )
}
