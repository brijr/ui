"use client"

import * as React from "react"
import { FileTextIcon, InboxIcon, InfoIcon } from "lucide-react"

import ApiKeys from "@/components/lab/examples/api-keys"
import Invoices from "@/components/lab/examples/invoices"
import OrderSummary from "@/components/lab/examples/order-summary"
import SetupChecklist from "@/components/lab/examples/setup-checklist"
import TeamMembers from "@/components/lab/examples/team-members"
import Usage from "@/components/lab/examples/usage"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Ledger,
  LedgerItem,
  LedgerLabel,
  LedgerList,
  LedgerTitle,
  LedgerValue,
} from "@/components/ui/ledger"
import { Meter, MeterLabel, MeterValue } from "@/components/ui/meter"
import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationEllipsis,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Rating } from "@/components/ui/rating"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
  type TimelineStatus,
} from "@/components/ui/timeline"
import { Tree } from "@/components/ui/tree"

import type { Dataset, StressFixture } from "./types"

/* -------------------------------------------------------------------------- */
/* People                                                                      */
/* -------------------------------------------------------------------------- */

type Member = { name: string; email: string; role: string }

const worstPeople: Member[] = [
  {
    name: "Aleksandra Wiśniewska-Kowalczyk",
    email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    role: "Owner",
  },
  {
    name: "Christopher Alexander Montgomery III",
    email: "first.last+billing-notifications@example.com",
    role: "Billing administrator",
  },
  { name: "Jo", email: "a@b.test", role: "Member" },
  { name: "🦊 Fox", email: "fox@example.com", role: "Admin" },
  { name: "王秀英", email: "wang.xiuying@example.com", role: "Member" },
  { name: "Đặng Thị Ngọc Hân", email: "han.dang@example.com", role: "Member" },
  { name: "  Sam   Lee ", email: "sam.lee@example.com", role: "Member" },
  { name: "dana", email: "dana@example.com", role: "Member" },
  {
    name: "",
    email: "ops@sub.department.region.example.test",
    role: "Member",
  },
  {
    name: "María José de la Cruz y Fernández",
    email: "mjcruz@example.com",
    role: "Admin",
  },
  {
    name: "نور الهدى عبد الرحمن",
    email: "nour.abdelrahman@example.com",
    role: "Member",
  },
  { name: "👩🏽‍💻 Priya", email: "priya@example.com", role: "Member" },
]

const firstNames = ["Hollis", "Ines", "Theo", "Mara", "Kofi", "Yuki", "Lena"]
const lastNames = [
  "Grant",
  "Duarte",
  "Park",
  "Okafor",
  "Sato",
  "Novak",
  "Reyes",
]

function manyPeople(count: number): Member[] {
  return Array.from({ length: count }, (_, i) => {
    const first = firstNames[i % firstNames.length]
    const last = lastNames[Math.floor(i / firstNames.length) % lastNames.length]
    return {
      name: `${first} ${last}`,
      email: `${first}.${last}.${i}@example.com`.toLowerCase(),
      role: i === 0 ? "Owner" : i % 9 === 0 ? "Admin" : "Member",
    }
  })
}

function people(data: Dataset): Member[] | undefined {
  if (data === "worst") return worstPeople
  if (data === "empty") return []
  if (data === "one")
    return [
      { name: "Hollis Grant", email: "hollis@example.com", role: "Owner" },
    ]
  if (data === "huge") return manyPeople(1284)
  return undefined
}

/** Two widths: the example's lab column and a narrow sidebar. */
function Widths({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="w-full max-w-lg min-w-0">{children}</div>
      <div className="w-full max-w-72 min-w-0">{children}</div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Examples                                                                    */
/* -------------------------------------------------------------------------- */

type InvoiceList = NonNullable<
  React.ComponentProps<typeof Invoices>["invoices"]
>

// Two invoices on the same day: a prorated upgrade and its refund.
const worstInvoices: InvoiceList = [
  {
    number: "INV-2026-000128",
    date: "Oct 1, 2026",
    amount: "$12,345,678.90",
    status: "Due",
    variant: "warning",
  },
  {
    number: "INV-2026-000127",
    date: "Oct 1, 2026",
    amount: "−$42.50",
    status: "Partially refunded",
    variant: "info",
  },
  {
    number: "INV-2026-000101",
    date: "September 30, 2026",
    amount: "$0.00",
    status: "Paid",
    variant: "success",
  },
  {
    number: "INV-2026-000094",
    date: "Aug 1, 2026",
    amount: "$1,284.00",
    status: "Failed",
    variant: "destructive",
  },
]

function invoices(data: Dataset): InvoiceList | undefined {
  if (data === "worst") return worstInvoices
  if (data === "empty") return []
  if (data === "one") return worstInvoices.slice(3)
  if (data === "huge")
    return Array.from({ length: 1000 }, (_, i) => ({
      number: `INV-${String(1000 - i).padStart(4, "0")}`,
      date: new Date(Date.UTC(2026, 9 - i, 1)).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
      amount: "$24.00",
      status: "Paid",
      variant: "success",
    }))
  return undefined
}

type Limits = React.ComponentProps<typeof Usage>["limits"]

function limits(data: Dataset): Limits {
  if (data === "worst" || data === "huge")
    return [
      {
        label: "Monthly active contacts across all workspaces",
        used: 1_284_000,
        of: 1_000_000,
        unit: "",
      },
      { label: "Storage", used: 52.5, of: 50, unit: " GB" },
      { label: "Seats", used: 1, of: 1, unit: "" },
      { label: "Projects", used: 0, of: 10, unit: "" },
      { label: "Bandwidth", used: 0.1 + 0.2, of: 100, unit: " GB" },
      { label: "Custom domains", used: 0, of: 0, unit: "" },
    ]
  // A plan with nothing metered.
  if (data === "empty") return []
  if (data === "one") return [{ label: "Seats", used: 1, of: 1, unit: "" }]
  return undefined
}

type Cart = React.ComponentProps<typeof OrderSummary>["start"]

function cart(data: Dataset): Cart {
  if (data === "worst" || data === "huge")
    return [
      {
        name: "Ergonomic mesh office chair with adjustable lumbar support",
        detail: "Graphite, fully assembled, ships in 3–5 business days",
        price: 1299.99,
        quantity: 9,
      },
      { name: "Notebook", detail: "A5, dotted", price: 14, quantity: 3 },
      { name: "Notebook", detail: "A5, lined", price: 14, quantity: 1 },
      { name: "Gel pen", detail: "", price: 0.1, quantity: 3 },
    ]
  if (data === "empty") return []
  if (data === "one")
    return [{ name: "Desk lamp", detail: "Black", price: 68, quantity: 1 }]
  return undefined
}

type Keys = React.ComponentProps<typeof ApiKeys>["start"]

function keys(data: Dataset): Keys {
  if (data === "worst" || data === "huge")
    return [
      {
        name: "Production — EU West webhook signer (do not delete)",
        prefix: "northwind_live_9f8e7d6c5b4a",
        used: "Used 11 months ago",
      },
      { name: "Production", prefix: "acme_live_4f9a", used: "Used today" },
      { name: "Production", prefix: "acme_live_77b0", used: "Never used" },
      { name: "CI", prefix: "acme_test_81c2", used: "Used Oct 13" },
    ]
  if (data === "empty") return []
  if (data === "one")
    return [
      { name: "Production", prefix: "acme_live_4f9a", used: "Used today" },
    ]
  return undefined
}

type Steps = React.ComponentProps<typeof SetupChecklist>["steps"]

const worstSteps: NonNullable<Steps> = [
  {
    value: "company",
    title: "Add your company’s legal name, registered address and VAT number",
    text: "It goes on every invoice: Northwind Industries Holdings GmbH & Co. KG, https://example.com/legal/imprint?lang=de&section=registered-office",
    action: "Add company details",
  },
  {
    value: "bank",
    title: "Benachrichtigungseinstellungen",
    text: "Payments arrive within 2 business days.",
    action: "Paramètres de confidentialité et de sécurité",
  },
  {
    value: "invoice",
    title: "Send an invoice",
    text: "",
    action: "Create invoice",
  },
  {
    value: "team",
    title: "Invite your team",
    text: "Add the people who send invoices.",
    action: "Invite",
  },
]

function checklist(data: Dataset): React.ComponentProps<typeof SetupChecklist> {
  if (data === "worst" || data === "huge")
    return { steps: worstSteps, defaultDone: [] }
  if (data === "empty")
    return {
      steps: worstSteps,
      defaultDone: worstSteps.map((step) => step.value),
    }
  if (data === "one") return { steps: worstSteps.slice(3), defaultDone: [] }
  return {}
}

/* -------------------------------------------------------------------------- */
/* Components                                                                  */
/* -------------------------------------------------------------------------- */

// Fallbacks as apps pass them: one or two letters, CJK, accents, Arabic,
// lowercase from a careless helper, and none at all for a nameless user.
const fallbacks = {
  demo: ["HG", "ID", "TP"],
  worst: ["AW", "CM", "J", "王", "ĐH", "ÓÓ", "نا", "d", "WW"],
}

function AvatarFixture({ data }: { data: Dataset }) {
  const list = data === "demo" ? fallbacks.demo : fallbacks.worst
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {list.map((text) => (
          <Avatar key={text}>
            <AvatarFallback>{text}</AvatarFallback>
          </Avatar>
        ))}
        <Avatar>
          <AvatarFallback />
        </Avatar>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Avatar>
          <AvatarImage src="/lab/missing-avatar.png" alt="Jo" />
          <AvatarFallback>J</AvatarFallback>
        </Avatar>
        <Avatar className="size-6">
          <AvatarFallback>WW</AvatarFallback>
        </Avatar>
        <Avatar className="size-6">
          <AvatarFallback />
        </Avatar>
        <Avatar className="size-16">
          <AvatarFallback>ÓÓ</AvatarFallback>
        </Avatar>
        <Avatar className="size-6">
          <AvatarFallback>王</AvatarFallback>
        </Avatar>
      </div>
      {data === "demo" ? null : (
        // Uploads at any shape: a panorama, a tall phone shot, and a company
        // logo drawn in black on a transparent background.
        <div className="flex flex-wrap items-center gap-3">
          <Avatar>
            <AvatarImage src={panorama} alt="Panorama" />
            <AvatarFallback>P</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={tall} alt="Tall" />
            <AvatarFallback>T</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={logo} alt="Northwind" />
            <AvatarFallback>N</AvatarFallback>
          </Avatar>
          <Avatar className="size-16">
            <AvatarImage src={logo} alt="Northwind" />
            <AvatarFallback>N</AvatarFallback>
          </Avatar>
        </div>
      )}
      <div className="flex w-48 items-center gap-2 rounded-md border p-2">
        <Avatar>
          <AvatarFallback>AW</AvatarFallback>
        </Avatar>
        <span className="min-w-0 wrap-anywhere">
          bartholomew.fitzgerald@northwind-industries-holdings.example.com
        </span>
      </div>
    </div>
  )
}

const badgeLabels = {
  demo: ["Active", "12", "New"],
  worst: [
    "Invitation expired 12 days ago",
    "1,284",
    "Benachrichtigungseinstellungen",
    "customer-feedback-from-enterprise-onboarding",
    "1",
    "",
  ],
}

function BadgeFixture({ data }: { data: Dataset }) {
  const labels = data === "demo" ? badgeLabels.demo : badgeLabels.worst
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {labels.map((label, i) => (
          <Badge key={i} variant={i % 2 ? "outline" : "warning"}>
            {label}
          </Badge>
        ))}
      </div>
      <div className="flex w-56 items-center gap-2 rounded-md border p-2">
        <span className="min-w-0 flex-1 truncate">Aleksandra Wiśniewska</span>
        <Badge variant="destructive">{labels[0]}</Badge>
      </div>
      <div className="w-40 rounded-md border p-2">
        <Badge variant="secondary">{labels[0]}</Badge>
      </div>
      {data === "demo" ? null : (
        <>
          <div className="flex w-64 flex-wrap gap-1.5 rounded-md border p-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="w-40 rounded-md border p-2">
            <Badge variant="info">
              <InfoIcon />
              {labels[3]}
            </Badge>
          </div>
        </>
      )}
    </div>
  )
}

// A wall of user tags: long, short, numeric, emoji and other scripts.
const tags = [
  "design",
  "Benachrichtigungseinstellungen",
  "Q3",
  "customer-feedback-from-enterprise-onboarding",
  "🦊",
  "王秀英",
  "v2.10.0-rc.1",
  "needs review",
  "a",
  "1,284",
  "نور الهدى",
  "ops",
]

function CardFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <Widths>
      <Card>
        <CardHeader>
          <CardTitle render={<h3 />}>
            {worst
              ? "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf"
              : "Q3 board deck"}
          </CardTitle>
          <CardDescription>
            {worst
              ? "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved"
              : "Shared with the board."}
          </CardDescription>
          <CardAction>
            <Button size="sm" variant="outline">
              {worst ? "Paramètres de partage" : "Share"}
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          {worst
            ? "Konstantin Oberhauser-Wettstein left 1,284 comments on IMG_20250914_183022_HDR_portrait_edited_edited.HEIC."
            : "3 comments."}
        </CardContent>
        <CardFooter className="justify-between gap-2">
          <span className="text-muted-foreground">
            {worst ? "Edited 11 months ago" : "Edited today"}
          </span>
          <Button size="sm">Open</Button>
        </CardFooter>
      </Card>
    </Widths>
  )
}

type Row = { name: string; email?: string; role?: string; seats: number }

function tableRows(data: Dataset): Row[] {
  if (data === "empty") return []
  if (data === "one") return [{ name: "Jo", email: "a@b.test", seats: 1 }]
  if (data === "huge")
    return manyPeople(1000).map((p, i) => ({ ...p, seats: i }))
  if (data === "worst")
    return [
      {
        name: "Aleksandra Wiśniewska-Kowalczyk",
        email:
          "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
        role: "Senior Product Design Engineer, Platform Infrastructure",
        seats: 1_284_000,
      },
      { name: "Jo", seats: 0 },
      { name: "王秀英", email: "wang@example.com", role: "Member", seats: -3 },
    ]
  return [
    {
      name: "Hollis Grant",
      email: "hollis@example.com",
      role: "Owner",
      seats: 4,
    },
    { name: "Ines Duarte", email: "ines@example.com", role: "Admin", seats: 2 },
  ]
}

function TableFixture({ data }: { data: Dataset }) {
  const rows = tableRows(data)
  return (
    <Widths>
      <Table aria-label="Members">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead className="text-end">Seats</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.role}</TableCell>
              <TableCell className="text-end">
                {row.seats.toLocaleString("en-US")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Widths>
  )
}

type Event = {
  title: string
  time?: string
  description?: string
  status?: TimelineStatus
}

function events(data: Dataset): Event[] {
  if (data === "demo")
    return [
      { title: "Order placed", time: "Oct 1", status: "complete" },
      { title: "Shipped", time: "Oct 2", status: "current" },
      { title: "Delivered", status: "upcoming" },
    ]
  if (data === "empty") return []
  if (data === "one") return [{ title: "Order placed", time: "Just now" }]
  const worst: Event[] = [
    {
      title:
        "Aleksandra Wiśniewska-Kowalczyk merged “Cache search results across every regional replica” into main",
      time: "Dec 31, 2025, 11:30 PM PST",
      description:
        "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
      status: "complete",
    },
    {
      title: "Uploaded IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
      status: "complete",
    },
    { title: "Jo", status: "complete" },
    {
      title: "Benachrichtigungseinstellungen",
      time: "1,284 hours ago",
      description: "",
      status: "current",
    },
    { title: "Đặng Thị Ngọc Hân", time: "Tomorrow", status: "upcoming" },
  ]
  if (data === "huge") {
    const ago = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" })
    return Array.from({ length: 200 }, (_, i) => ({
      title: `Deployed version 2.${i}.0`,
      time: ago.format(-(i + 1), "day"),
    }))
  }
  return worst
}

function TimelineFixture({ data }: { data: Dataset }) {
  const list = events(data)
  const horizontal = data === "huge" ? list.slice(0, 12) : list
  return (
    <div className="flex flex-col gap-8">
      <div className="max-w-md">
        <Timeline aria-label="Activity">
          {list.map((event, i) => (
            <TimelineItem key={i} status={event.status}>
              <TimelineMarker />
              <TimelineConnector />
              <TimelineTitle>{event.title}</TimelineTitle>
              {event.time ? <TimelineTime>{event.time}</TimelineTime> : null}
              {event.description ? (
                <TimelineDescription>{event.description}</TimelineDescription>
              ) : null}
            </TimelineItem>
          ))}
        </Timeline>
      </div>
      <Timeline aria-label="Progress" orientation="horizontal">
        {horizontal.map((event, i) => (
          <TimelineItem key={i} status={event.status}>
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>{event.title}</TimelineTitle>
            {event.time ? <TimelineTime>{event.time}</TimelineTime> : null}
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

const worstPaths = [
  "apps/web/src/features/billing/invoices/components/table/cells/InvoiceStatusCell.test.tsx",
  "apps/web/public/IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
  "apps/web/public/Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
  "docs/Benachrichtigungseinstellungen.md",
  "docs/用户指南.md",
  "a",
  "empty-folder/",
]

function treePaths(data: Dataset): string[] {
  if (data === "demo")
    return ["src/index.ts", "src/app.tsx", "README.md", "package.json"]
  if (data === "empty") return []
  if (data === "one") return ["README.md"]
  if (data === "huge")
    return Array.from(
      { length: 1000 },
      (_, i) => `src/modules/module-${Math.floor(i / 50)}/file-${i}.ts`
    )
  return worstPaths
}

const worstExpanded = [
  "apps",
  "apps/web",
  "apps/web/src",
  "apps/web/src/features",
  "apps/web/src/features/billing",
  "apps/web/src/features/billing/invoices",
  "apps/web/src/features/billing/invoices/components",
  "apps/web/src/features/billing/invoices/components/table",
  "apps/web/src/features/billing/invoices/components/table/cells",
  "apps/web/public",
  "docs",
  "src",
  "src/modules",
  "src/modules/module-0",
]

function TreeFixture({ data }: { data: Dataset }) {
  const paths = treePaths(data)
  return (
    <Widths>
      <Tree
        aria-label="Files"
        paths={paths}
        defaultExpanded={worstExpanded}
        checkable={data === "worst"}
        mode={data === "worst" ? "none" : "single"}
      />
    </Widths>
  )
}

function crumbs(data: Dataset): string[] {
  if (data === "demo") return ["Home", "Projects", "Q3 launch"]
  if (data === "one" || data === "empty") return ["Home"]
  const worst = [
    "Northwind Industries Holdings",
    "Paramètres de confidentialité et de sécurité",
    "Benachrichtigungseinstellungen",
    "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
    "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
  ]
  if (data === "huge")
    return Array.from({ length: 12 }, (_, i) => `Folder ${i + 1}`)
  return worst
}

// Collapsed, as apps show a deep path: the root, an ellipsis, then the last
// two levels. The full trail renders too, to test wrapping.
function Trail({ list, collapse }: { list: string[]; collapse?: boolean }) {
  const last = list.length - 1
  const shown =
    collapse && list.length > 4 ? [0, last - 1, last] : list.map((_, i) => i)
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {shown.map((i, n) => (
          <React.Fragment key={i}>
            {n === 1 && i !== 1 ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            ) : null}
            <BreadcrumbItem>
              {i === last ? (
                <BreadcrumbPage>{list[i]}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href="#">{list[i]}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {i === last ? null : <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function BreadcrumbFixture({ data }: { data: Dataset }) {
  const list = crumbs(data)
  return (
    <Widths>
      <div className="flex flex-col gap-4">
        {list.length > 4 ? <Trail list={list} collapse /> : null}
        <Trail list={list} />
      </div>
    </Widths>
  )
}

function PaginationFixture({ data }: { data: Dataset }) {
  const count =
    data === "demo"
      ? 10
      : data === "one" || data === "empty"
        ? 1
        : data === "huge"
          ? 1_284_000
          : 128_400
  const pages = data === "demo" ? [1, 5, 10] : [1, Math.ceil(count / 2), count]
  return (
    <div className="flex flex-col gap-6">
      {pages.map((page, i) => (
        <Pagination key={i} pageCount={count} defaultPage={page}>
          <PaginationContent />
        </Pagination>
      ))}
      <Pagination pageCount={count} defaultPage={Math.ceil(count / 2) + 1}>
        <PaginationContent>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationFirst />
              </PaginationItem>
              <PaginationItem>
                <PaginationPrevious />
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
                <PaginationNext />
              </PaginationItem>
              <PaginationItem>
                <PaginationLast />
              </PaginationItem>
            </>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  )
}

function EmptyFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <Widths>
      <Empty variant="outline">
        <EmptyHeader>
          <EmptyMedia>
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>
            {worst
              ? "No results for “bartholomew.fitzgerald@northwind-industries-holdings.example.com”"
              : "No messages"}
          </EmptyTitle>
          <EmptyDescription>
            {worst
              ? "Paramètres de confidentialité et de sécurité: vérifiez l’orthographe ou essayez un autre filtre."
              : "New messages show up here."}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">
            {worst ? "Benachrichtigungseinstellungen öffnen" : "Compose"}
          </Button>
          <Button size="sm" variant="outline">
            {worst ? "Clear filters" : "Import"}
          </Button>
        </EmptyContent>
      </Empty>
    </Widths>
  )
}

function AlertFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <Widths>
      <div className="flex flex-col gap-3">
        <Alert variant="destructive">
          <InfoIcon />
          <AlertTitle>
            {worst
              ? "Payment to bartholomew.fitzgerald@northwind-industries-holdings.example.com failed"
              : "Payment failed"}
          </AlertTitle>
          <AlertDescription>
            {worst
              ? "TypeError: Cannot read properties of undefined (reading 'card'). Reference 9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f."
              : "Update your card."}
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertTitle>{worst ? "" : "Heads up"}</AlertTitle>
          <AlertDescription>
            {worst ? "Benachrichtigungseinstellungen" : "Something changed."}
          </AlertDescription>
        </Alert>
      </div>
    </Widths>
  )
}

function KbdFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <div className="flex flex-col gap-3">
      <KbdGroup>
        {(worst ? ["Strg", "Umschalt", "Entf"] : ["⌘", "K"]).map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </KbdGroup>
      <div className="flex w-40 items-center justify-between gap-2 rounded-md border p-2">
        <span className="min-w-0 truncate">
          {worst ? "Benachrichtigungseinstellungen" : "Search"}
        </span>
        <KbdGroup>
          <Kbd>{worst ? "Strg" : "⌘"}</Kbd>
          <Kbd>{worst ? "Bild ↓" : "K"}</Kbd>
        </KbdGroup>
      </div>
    </div>
  )
}

type Gauge = {
  label: string
  value: number
  min?: number
  max?: number
  format?: Intl.NumberFormatOptions
  locale?: string
}

function gauges(data: Dataset): Gauge[] {
  if (data === "demo")
    return [
      { label: "Storage", value: 46 },
      { label: "CPU", value: 12 },
    ]
  if (data === "empty") return [{ label: "Files uploaded", value: 0, max: 0 }]
  if (data === "one") return [{ label: "Seats", value: 1, max: 1 }]
  return [
    { label: "Over quota", value: 142 },
    { label: "Below the range", value: -3 },
    { label: "Empty", value: 0 },
    {
      label: "Monthly active contacts across all workspaces in this account",
      value: 1_284_000,
      max: 1_000_000,
      format: { style: "decimal" },
    },
    {
      label: "Floating point",
      value: 0.1 + 0.2,
      max: 1,
      format: { style: "decimal" },
    },
    { label: "Speicher", value: 46.25, locale: "de-DE" },
    { label: "Nothing to count", value: 0, max: 0 },
  ]
}

function MeterFixture({ data }: { data: Dataset }) {
  return (
    <Widths>
      <div className="flex flex-col gap-4">
        {gauges(data).map((g, i) => (
          <Meter
            key={i}
            value={g.value}
            min={g.min}
            max={g.max}
            format={g.format}
            locale={g.locale}
          >
            <MeterLabel>{g.label}</MeterLabel>
            <MeterValue />
          </Meter>
        ))}
      </div>
    </Widths>
  )
}

function ProgressFixture({ data }: { data: Dataset }) {
  return (
    <Widths>
      <div className="flex flex-col gap-4">
        {gauges(data).map((g, i) => (
          <Progress
            key={i}
            value={g.value}
            min={g.min}
            max={g.max}
            format={g.format}
            locale={g.locale}
          >
            <ProgressLabel>{g.label}</ProgressLabel>
            <ProgressValue />
          </Progress>
        ))}
        {data === "worst" ? (
          <Progress value={null}>
            <ProgressLabel>Connecting to server</ProgressLabel>
            <ProgressValue />
          </Progress>
        ) : null}
      </div>
    </Widths>
  )
}

function RatingFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Rating readOnly value={worst ? 4.2 : 4} aria-label="Average rating" />
        <span className="text-muted-foreground tabular-nums">
          {worst ? "4.2 (1,284 reviews)" : "4.0 (12 reviews)"}
        </span>
      </div>
      <Rating readOnly value={worst ? 0 : 3} aria-label="No rating yet" />
      {worst ? (
        <Rating defaultValue={7} max={10} aria-label="Score out of ten" />
      ) : null}
    </div>
  )
}

function SkeletonFixture() {
  return (
    <div className="flex max-w-sm items-center gap-3">
      <div className="size-9 shrink-0 overflow-hidden rounded-full">
        <Skeleton className="size-full" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}

// A 4000×200 panorama, cropped into a 16:9 box.
const panorama =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='4000' height='200'><rect width='4000' height='200' fill='%2393c5fd'/><circle cx='2000' cy='100' r='90' fill='%231e3a8a'/></svg>"
// A 200×4000 phone screenshot.
const tall =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='4000'><rect width='200' height='4000' fill='%23fde68a'/><circle cx='100' cy='2000' r='90' fill='%2378350f'/></svg>"
// A black mark on a transparent background, as logos often come.
const logo =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><path d='M12 52 32 12l20 40z' fill='%23000'/></svg>"
const landscape =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'><rect width='1600' height='900' fill='%2393c5fd'/></svg>"

function AspectRatioFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <div className="flex flex-wrap gap-4">
      <div className="w-60 overflow-hidden rounded-md">
        <AspectRatio ratio={16 / 9}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a data URI fixture */}
          <img
            src={worst ? panorama : landscape}
            alt=""
            className="size-full object-cover"
          />
        </AspectRatio>
      </div>
      <div className="w-60 rounded-md bg-muted text-muted-foreground">
        <AspectRatio ratio={1}>
          <div className="flex size-full items-center justify-center gap-1 p-2">
            <FileTextIcon className="size-5 shrink-0" />
            {worst ? (
              <span className="min-w-0 wrap-anywhere">
                IMG_20250914_183022_HDR_portrait_edited_edited.HEIC
              </span>
            ) : null}
          </div>
        </AspectRatio>
      </div>
    </div>
  )
}

const worstFaq = [
  {
    q: "Can I change the billing email to bartholomew.fitzgerald@northwind-industries-holdings.example.com?",
    a: "Yes. See https://example.com/workspaces/acme/settings/billing/contacts?tab=email&highlight=primary-billing-contact",
  },
  { q: "Benachrichtigungseinstellungen", a: "" },
  { q: "Jo?", a: "Đặng Thị Ngọc Hân handles it." },
]

function AccordionFixture({ data }: { data: Dataset }) {
  const list =
    data === "demo"
      ? [{ q: "Can I cancel?", a: "Yes, any time." }]
      : data === "empty"
        ? []
        : data === "one"
          ? worstFaq.slice(2)
          : worstFaq
  return (
    <Widths>
      <Accordion defaultValue={list.map((_, i) => String(i))}>
        {list.map((item, i) => (
          <AccordionItem key={i} value={String(i)}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Widths>
  )
}

function CollapsibleFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <Widths>
      <Collapsible defaultOpen>
        <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
          {worst ? "Paramètres de confidentialité" : "Details"}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="pt-2">
            {worst
              ? "Webhook: https://example.com/workspaces/acme/projects/q3-launch/hooks/9f8e7d6c5b4a?secret=redacted&retry=exponential"
              : "Webhooks retry for 24 hours."}
          </p>
        </CollapsibleContent>
      </Collapsible>
    </Widths>
  )
}

function SeparatorFixture({ data }: { data: Dataset }) {
  const worst = data !== "demo"
  return (
    <Widths>
      <div className="flex items-center gap-3 text-sm">
        <span className="min-w-0 wrap-anywhere">
          {worst ? "Aleksandra Wiśniewska-Kowalczyk" : "Hollis"}
        </span>
        <Separator orientation="vertical" />
        <span className="min-w-0 wrap-anywhere">
          {worst
            ? "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
            : "hollis@example.com"}
        </span>
      </div>
    </Widths>
  )
}

/* -------------------------------------------------------------------------- */
/* Ledger                                                                      */
/* -------------------------------------------------------------------------- */

type Line = { label: string; value: React.ReactNode }

const money = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" })

function ledgerLines(data: Dataset): Line[] {
  if (data === "empty") return []
  if (data === "one") return [{ label: "Paid", value: "Nov 12, 2026" }]
  if (data === "demo")
    return [
      { label: "Paid", value: "Nov 12, 2026" },
      { label: "Method", value: "Visa ending 4242" },
      { label: "Pro plan", value: "$20.00" },
    ]
  if (data === "huge")
    return Array.from({ length: 200 }, (_, i) => ({
      label: `Extra seat ${i + 1}`,
      value: money(8 + i * 0.25),
    }))
  return [
    {
      label: "Email",
      value: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    },
    {
      label: "Billing address",
      value:
        "Northwind Industries Holdings GmbH & Co. KG, Friedrichstraße 123, 10117 Berlin, Deutschland",
    },
    { label: "Benachrichtigungseinstellungen", value: "Aus" },
    {
      label: "Average time to first response across all regional queues",
      value: "2h",
    },
    { label: "Request ID", value: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f" },
    { label: "Refund", value: "−$1,284.50" },
    { label: "Seats", value: "0" },
    {
      label: "Status",
      value: <Badge variant="warning">Invitation expired 12 days ago</Badge>,
    },
    {
      label: "Docs",
      value: (
        <a href="#" className="underline decoration-brand underline-offset-4">
          https://example.com/workspaces/acme/settings/billing/contacts?tab=email
        </a>
      ),
    },
    { label: "نور الهدى عبد الرحمن", value: "Owner" },
    { label: "Note", value: "" },
  ]
}

function LedgerFixture({ data }: { data: Dataset }) {
  const lines = ledgerLines(data)
  const worst = data === "worst" || data === "huge"
  return (
    <Widths>
      <div className="flex flex-col gap-6">
        <Ledger>
          <LedgerTitle render={<h4 />}>
            {worst
              ? "Payment details for Northwind Industries Holdings GmbH & Co. KG"
              : "Payment"}
          </LedgerTitle>
          <LedgerList>
            {lines.map((line, i) => (
              <LedgerItem key={i}>
                <LedgerLabel>{line.label}</LedgerLabel>
                <LedgerValue>{line.value}</LedgerValue>
              </LedgerItem>
            ))}
            {lines.length > 0 ? (
              <LedgerItem variant="total">
                <LedgerLabel>
                  {worst ? "Total due today, including VAT" : "Total"}
                </LedgerLabel>
                <LedgerValue>
                  {worst ? money(1_284_000_000) : money(20)}
                </LedgerValue>
              </LedgerItem>
            ) : null}
          </LedgerList>
        </Ledger>
        {worst ? (
          <Ledger>
            <LedgerList>
              <LedgerItem>
                <LedgerLabel>Plan</LedgerLabel>
                <LedgerValue>
                  Enterprise (annual, invoiced, net 60), 1,284 seats
                </LedgerValue>
              </LedgerItem>
            </LedgerList>
          </Ledger>
        ) : null}
      </div>
    </Widths>
  )
}

/* -------------------------------------------------------------------------- */
/* Table container                                                             */
/* -------------------------------------------------------------------------- */

const regions = [
  "North America",
  "Latin America",
  "Western Europe",
  "Central & Eastern Europe",
  "Middle East & Africa",
  "South Asia",
  "Southeast Asia",
  "East Asia",
  "Oceania",
  "Nordics",
  "DACH",
  "Benelux",
]

function RevenueTable({ data }: { data: Dataset }) {
  const id = React.useId()
  const columns =
    data === "demo" || data === "empty"
      ? regions.slice(0, 3)
      : data === "one"
        ? regions.slice(0, 1)
        : data === "huge"
          ? Array.from({ length: 40 }, (_, i) => `${regions[i % 12]} ${i + 1}`)
          : regions
  const rows =
    data === "empty"
      ? []
      : data === "one"
        ? ["Q1"]
        : data === "huge"
          ? Array.from({ length: 200 }, (_, i) => `Week ${i + 1}`)
          : ["Q1", "Q2", "Q3", "Q4"]
  return (
    <div className="flex flex-col gap-2">
      <h4 id={id} className="text-sm">
        Revenue by region
      </h4>
      <Table aria-labelledby={id}>
        <TableHeader>
          <TableRow>
            <TableHead>Period</TableHead>
            {columns.map((column) => (
              <TableHead key={column} className="text-end">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + 1}>
                <span className="text-muted-foreground">No revenue yet.</span>
              </TableCell>
            </TableRow>
          ) : null}
          {rows.map((row, r) => (
            <TableRow key={row}>
              <TableCell>{row}</TableCell>
              {columns.map((column, c) => (
                <TableCell key={column} className="text-end">
                  {money(((r + 1) * (c + 3) * 7919) % 1_284_000)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function TableContainerFixture({ data }: { data: Dataset }) {
  return (
    <Widths>
      <RevenueTable data={data} />
    </Widths>
  )
}

export const fixtures: StressFixture[] = [
  {
    name: "team-members",
    title: "examples/team-members",
    Render: ({ data }) => (
      <Widths>
        <TeamMembers key={data} people={people(data)} />
      </Widths>
    ),
  },
  {
    name: "invoices",
    title: "examples/invoices",
    Render: ({ data }) => (
      <Widths>
        <Invoices invoices={invoices(data)} />
      </Widths>
    ),
  },
  {
    name: "usage",
    title: "examples/usage",
    Render: ({ data }) => (
      <Widths>
        <Usage limits={limits(data)} />
      </Widths>
    ),
  },
  {
    name: "order-summary",
    title: "examples/order-summary",
    Render: ({ data }) => (
      <Widths>
        <OrderSummary key={data} start={cart(data)} />
      </Widths>
    ),
  },
  {
    name: "api-keys",
    title: "examples/api-keys",
    Render: ({ data }) => (
      <Widths>
        <ApiKeys key={data} start={keys(data)} />
      </Widths>
    ),
  },
  {
    name: "setup-checklist",
    title: "examples/setup-checklist",
    Render: ({ data }) => (
      <Widths>
        <SetupChecklist key={data} {...checklist(data)} />
      </Widths>
    ),
  },
  { name: "avatar", title: "ui/avatar", Render: AvatarFixture },
  { name: "badge", title: "ui/badge", Render: BadgeFixture },
  { name: "card", title: "ui/card", Render: CardFixture },
  { name: "table", title: "ui/table", Render: TableFixture },
  {
    name: "table-container",
    title: "ui/table-container",
    Render: TableContainerFixture,
  },
  { name: "ledger", title: "ui/ledger", Render: LedgerFixture },
  { name: "timeline", title: "ui/timeline", Render: TimelineFixture },
  { name: "tree", title: "ui/tree", Render: TreeFixture },
  { name: "breadcrumb", title: "ui/breadcrumb", Render: BreadcrumbFixture },
  { name: "pagination", title: "ui/pagination", Render: PaginationFixture },
  { name: "empty", title: "ui/empty", Render: EmptyFixture },
  { name: "alert", title: "ui/alert", Render: AlertFixture },
  { name: "kbd", title: "ui/kbd", Render: KbdFixture },
  { name: "meter", title: "ui/meter", Render: MeterFixture },
  { name: "progress", title: "ui/progress", Render: ProgressFixture },
  { name: "rating", title: "ui/rating", Render: RatingFixture },
  { name: "skeleton", title: "ui/skeleton", Render: SkeletonFixture },
  {
    name: "aspect-ratio",
    title: "ui/aspect-ratio",
    Render: AspectRatioFixture,
  },
  { name: "accordion", title: "ui/accordion", Render: AccordionFixture },
  { name: "collapsible", title: "ui/collapsible", Render: CollapsibleFixture },
  { name: "separator", title: "ui/separator", Render: SeparatorFixture },
]
