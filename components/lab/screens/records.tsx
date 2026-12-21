"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpDownIcon,
  DownloadIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerInput,
  DatePickerTrigger,
  createDatePickerController,
} from "@/components/ui/date-picker"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Ledger,
  LedgerItem,
  LedgerLabel,
  LedgerList,
  LedgerValue,
} from "@/components/ui/ledger"
import { Pagination, PaginationContent } from "@/components/ui/pagination"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToastRegion, createToaster } from "@/components/ui/toast"

type Invoice = {
  id: number
  client: string
  /** An ISO date, so a range can compare it as text. */
  due: string
  paid: boolean
  items: [name: string, amount: number][]
}

function invoice(
  id: number,
  client: string,
  due: string,
  paid: boolean,
  ...items: Invoice["items"]
): Invoice {
  return { id, client, due, paid, items }
}

const invoices = [
  invoice(
    1048,
    "Juniper Press",
    "2026-12-22",
    false,
    ["Risograph edition of 200", 1850],
    ["Trimming and folding", 600]
  ),
  invoice(1047, "Fieldwork", "2026-12-20", true, [
    "Postcards, set of 500",
    825,
  ]),
  invoice(
    1046,
    "Pacific Editions",
    "2026-12-18",
    false,
    ["Letterpress covers", 2900],
    ["Proofs", 700]
  ),
  invoice(
    1045,
    "Atlas Books",
    "2026-12-12",
    true,
    ["Bookmarks, set of 1,000", 410],
    ["Delivery", 60.5]
  ),
  invoice(1044, "Meridian", "2026-12-11", false, ["Exhibition posters", 1250]),
  invoice(
    1043,
    "Halcyon Studio",
    "2026-12-08",
    true,
    ["Foil prints", 1400],
    ["Backing board", 240]
  ),
  invoice(1042, "Northwind", "2026-12-06", true, ["Calendars", 960]),
  invoice(1041, "Copperline", "2026-12-04", true, ["Greeting cards", 720]),
  invoice(1040, "Fieldwork", "2026-11-27", true, ["Seed packets", 540]),
  invoice(1039, "Juniper Press", "2026-11-24", true, ["Sample books", 1320]),
  invoice(1038, "Salt & Co.", "2026-11-19", false, ["Menus", 385]),
  invoice(
    1037,
    "Pacific Editions",
    "2026-11-16",
    true,
    ["Art book signatures", 4100],
    ["Rush fee", 350]
  ),
  invoice(1036, "Meridian", "2026-11-12", true, ["Wayfinding panels", 2080]),
  invoice(1035, "Atlas Books", "2026-11-09", true, ["Dust jackets", 1175]),
  invoice(1034, "Northwind", "2026-11-03", true, ["Notebooks", 890]),
  invoice(1033, "Halcyon Studio", "2026-10-29", true, ["Invitations", 640]),
  invoice(1032, "Copperline", "2026-10-22", true, ["Labels", 295]),
  invoice(1031, "Salt & Co.", "2026-10-15", true, ["Coasters", 460]),
  invoice(1030, "Fieldwork", "2026-10-08", true, ["Zine, second run", 1510]),
  invoice(1029, "Juniper Press", "2026-10-02", true, ["Endpapers", 730]),
]

const pageSize = 8
const amount = (row: Invoice) =>
  row.items.reduce((sum, [, price]) => sum + price, 0)
const label = (row: Invoice) => (row.paid ? "Paid" : "Open")
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})
const days = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})
const day = (iso: string) => days.format(new Date(iso))

function PaidBadge({ row }: { row: Invoice }) {
  return <Badge variant={row.paid ? "success" : "outline"}>{label(row)}</Badge>
}

/** Pass your own `data`, and `status` while it loads or when it fails. */
export default function Records({
  data = invoices,
  status: load = "ready",
  onRetry,
}: {
  data?: Invoice[]
  status?: "ready" | "loading" | "error"
  onRetry?: () => void
}) {
  const [records, setRecords] = React.useState(data)
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState("All")
  const [range, setRange] = React.useState<[string, string] | null>(null)
  const [dates] = React.useState(() => createDatePickerController())
  const [page, setPage] = React.useState(1)
  const [selected, setSelected] = React.useState<number[]>([])
  const [viewing, view] = React.useState<number>()
  const [open, setOpen] = React.useState(false)
  const [sort, setSort] = React.useState<"ascending" | "descending" | "none">(
    "none"
  )
  // A queue of its own, so leaving the screen takes its messages along.
  const [toast] = React.useState(() => createToaster())
  React.useEffect(() => () => toast.dismiss(), [toast])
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
  const rows = records.filter(
    (row) =>
      (status === "All" || label(row) === status) &&
      (!range || (row.due >= range[0] && row.due <= range[1])) &&
      `${row.client} #${row.id}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  if (sort !== "none")
    rows.sort((a, b) =>
      sort === "ascending" ? amount(a) - amount(b) : amount(b) - amount(a)
    )
  // Marking the last page's rows paid can leave fewer pages than before.
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const at = Math.min(page, pageCount)
  const shown = rows.slice((at - 1) * pageSize, at * pageSize)
  const picked = shown.filter((row) => selected.includes(row.id)).length
  const batch = selected.length
    ? rows.filter((row) => selected.includes(row.id))
    : rows
  const unpaid = batch.filter((row) => !row.paid)
  const csv = [
    "Invoice,Client,Due,Status,USD",
    ...batch.map((row) =>
      [row.id, row.client, row.due, label(row), amount(row).toFixed(2)].join(
        ","
      )
    ),
  ].join("\r\n")
  const total = batch.reduce((sum, row) => sum + amount(row), 0)
  const current = records.find((row) => row.id === viewing)
  const blank = load === "error" || (load === "ready" && !records.length)

  // A new set of rows starts on its first page with nothing selected.
  function scope() {
    setSelected([])
    setPage(1)
  }
  function settle(ids: number[], paid: boolean) {
    const apply = (value: boolean) =>
      setRecords((list) =>
        list.map((row) =>
          ids.includes(row.id) ? { ...row, paid: value } : row
        )
      )
    apply(paid)
    toast(
      (ids.length === 1 ? `#${ids[0]}` : `${ids.length} invoices`) +
        (paid ? " marked as paid" : " reopened"),
      { action: { label: "Undo", onAction: () => apply(!paid) } }
    )
  }

  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 scroll-pb-16 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-8 text-sm sm:px-6 sm:pt-12 [@media(height<50rem)]:gap-4 [@media(height<50rem)]:pt-4">
      <ToastRegion toaster={toast} side="top" align="center" />
      <header className="grid grid-cols-2 items-center gap-x-3 gap-y-1">
        <h1 className="text-lg tracking-tight">Invoices</h1>
        <p className="col-span-full row-start-2 text-muted-foreground sm:col-span-1">
          Horizon Press · USD
        </p>
        <Button
          className="col-start-2 row-start-1 min-w-30 justify-self-end sm:row-span-2"
          disabled={load !== "ready" || !batch.length}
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
      {blank ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle render={<h2 />}>
              {load === "error" ? "Couldn’t load invoices" : "No invoices yet"}
            </EmptyTitle>
            <EmptyDescription>
              {load === "error"
                ? "Check your connection and try again."
                : "Send your first one and it shows up here with its due date."}
            </EmptyDescription>
          </EmptyHeader>
          {load === "error" && onRetry && (
            <EmptyContent>
              <Button variant="outline" onClick={onRetry}>
                Try again
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <InputGroup className="sm:max-w-60">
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
                  scope()
                }}
              />
            </InputGroup>
            <Field className="sm:w-72">
              <FieldLabel className="sr-only">Due between</FieldLabel>
              <DatePicker
                mode="range"
                locale="en-US"
                today="2026-12-21"
                controller={dates}
                onValueChange={(value) => {
                  setRange(value)
                  scope()
                }}
              >
                <DatePickerGroup>
                  <DatePickerInput
                    aria-label="Due from"
                    placeholder="Due from"
                  />
                  <span aria-hidden className="text-muted-foreground">
                    –
                  </span>
                  <DatePickerInput
                    end
                    aria-label="Due to"
                    placeholder="Due to"
                  />
                  <DatePickerClear aria-label="Clear dates" />
                  <DatePickerTrigger />
                </DatePickerGroup>
                <DatePickerContent />
              </DatePicker>
            </Field>
            <SegmentedControl
              className="sm:ms-auto"
              aria-label="Payment status"
              value={status}
              onValueChange={(value) => {
                if (value) {
                  setStatus(value)
                  scope()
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
            <Table
              aria-label="Invoices"
              aria-busy={load === "loading" || undefined}
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <div className="flex min-h-11 w-8 items-center justify-center">
                      <Checkbox
                        aria-label="Select all visible invoices"
                        disabled={load === "loading" || !shown.length}
                        checked={
                          !picked
                            ? false
                            : picked === shown.length
                              ? true
                              : "indeterminate"
                        }
                        onCheckedChange={() => {
                          const ids = shown.map((row) => row.id)
                          const rest = selected.filter(
                            (id) => !ids.includes(id)
                          )
                          setSelected(
                            picked === shown.length ? rest : [...rest, ...ids]
                          )
                        }}
                      />
                    </div>
                  </TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Invoice
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">Due</TableHead>
                  <TableHead className="hidden @sm:table-cell">
                    Status
                  </TableHead>
                  <TableHead aria-sort={sort}>
                    {/* Offset the padding only. Moving the border too would make the table scroll. */}
                    <div className="-me-2.5 flex justify-end">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => {
                          setPage(1)
                          setSort(
                            sort === "ascending"
                              ? "descending"
                              : sort === "descending"
                                ? "none"
                                : "ascending"
                          )
                        }}
                      >
                        <SortIcon data-icon="inline-start" strokeWidth={1.5} />{" "}
                        Amount
                      </Button>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {load === "loading"
                  ? Array.from({ length: pageSize }, (_, i) => (
                      <TableRow key={i} aria-hidden>
                        <TableCell>
                          <div className="flex min-h-7 w-8 items-center justify-center">
                            <Skeleton className="size-4" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Skeleton
                            className={i % 2 ? "h-3 w-24" : "h-3 w-32"}
                          />
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Skeleton className="h-3 w-12" />
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Skeleton className="h-3 w-12" />
                        </TableCell>
                        <TableCell className="hidden @sm:table-cell">
                          <Skeleton className="h-3 w-10" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="ms-auto h-3 w-16" />
                        </TableCell>
                      </TableRow>
                    ))
                  : shown.map((row) => {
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
                            <button
                              type="button"
                              aria-label={`${row.client}, invoice ${row.id}`}
                              className="relative rounded-sm text-start wrap-anywhere whitespace-normal underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-3"
                              onClick={() => {
                                view(row.id)
                                setOpen(true)
                              }}
                            >
                              {row.client}
                            </button>
                            <p className="mt-1 text-xs text-muted-foreground sm:hidden">
                              #{row.id} · {day(row.due)}
                            </p>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <code className="font-mono text-xs text-muted-foreground">
                              #{row.id}
                            </code>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {day(row.due)}
                          </TableCell>
                          <TableCell className="hidden @sm:table-cell">
                            <PaidBadge row={row} />
                          </TableCell>
                          <TableCell>
                            <div className="text-end">
                              {dollars.format(amount(row))}
                              <p className="mt-1 text-xs text-muted-foreground @sm:hidden">
                                {label(row)}
                              </p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                {load === "ready" && !rows.length && (
                  <TableRow>
                    <TableCell colSpan={6} className="whitespace-normal">
                      <div className="flex flex-col items-start gap-3 py-3.5">
                        <p>No invoices match these filters.</p>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setQuery("")
                            setStatus("All")
                            dates.setValue(null)
                            scope()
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
              className="bottom-0 flex min-h-12 items-center justify-between gap-2 border-t bg-background px-2.5 whitespace-nowrap tabular-nums data-[active]:sticky"
            >
              {load === "loading" ? (
                <span className="text-muted-foreground">Loading invoices…</span>
              ) : (
                <>
                  <span className="text-muted-foreground">
                    {batch.length}{" "}
                    {selected.length
                      ? "selected"
                      : batch.length === 1
                        ? "invoice"
                        : "invoices"}
                  </span>
                  {selected.length > 0 && (
                    <div className="me-auto flex pointer-coarse:gap-2">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Clear selection"
                        onClick={() => {
                          setSelected([])
                          input.current?.focus()
                        }}
                      >
                        <XIcon />
                      </Button>
                      {unpaid.length > 0 && (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => {
                            settle(
                              unpaid.map((row) => row.id),
                              true
                            )
                            setSelected([])
                            input.current?.focus()
                          }}
                        >
                          Mark paid
                        </Button>
                      )}
                    </div>
                  )}
                  <span>{dollars.format(total)}</span>
                </>
              )}
            </div>
            {load === "ready" && pageCount > 1 && (
              <div className="py-3">
                <Pagination
                  page={at}
                  pageCount={pageCount}
                  onPageChange={setPage}
                >
                  <PaginationContent />
                </Pagination>
              </div>
            )}
          </div>
        </>
      )}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          {current && (
            <>
              <SheetHeader>
                <SheetTitle>{current.client}</SheetTitle>
                <SheetDescription>
                  Invoice #{current.id}, due {day(current.due)}
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <div className="flex flex-col items-start gap-4">
                  <PaidBadge row={current} />
                  <Ledger className="w-full">
                    <LedgerList>
                      {current.items.map(([name, price]) => (
                        <LedgerItem key={name}>
                          <LedgerLabel>{name}</LedgerLabel>
                          <LedgerValue>{dollars.format(price)}</LedgerValue>
                        </LedgerItem>
                      ))}
                      <LedgerItem variant="total">
                        <LedgerLabel>Total</LedgerLabel>
                        <LedgerValue>
                          {dollars.format(amount(current))}
                        </LedgerValue>
                      </LedgerItem>
                    </LedgerList>
                  </Ledger>
                </div>
              </SheetBody>
              <SheetFooter>
                <Button
                  variant={current.paid ? "outline" : "default"}
                  onClick={() => settle([current.id], !current.paid)}
                >
                  {current.paid ? "Reopen" : "Mark as paid"}
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
