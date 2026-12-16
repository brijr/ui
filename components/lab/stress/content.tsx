"use client"

import * as React from "react"
import { PencilIcon, RotateCcwIcon } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { Conversation, ConversationContent } from "@/components/ui/conversation"
import { CopyButton } from "@/components/ui/copy-button"
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@/components/ui/image-cropper"
import { Markdown } from "@/components/ui/markdown"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAttachment,
  MessageAttachments,
  MessageBranches,
  MessageContent,
  MessageError,
  MessageHeader,
  MessagePending,
  type MessageStatus,
} from "@/components/ui/message"
import { PromptInput } from "@/components/ui/prompt-input"
import { Spinner } from "@/components/ui/spinner"

import { art } from "../example-image"
import Comments, { type Comment } from "../examples/comments"
import Feedback from "../examples/feedback"
import Rewrite from "../examples/rewrite"
import Tasks, { type Task } from "../examples/tasks"
import { LabMarkdown } from "../lab-markdown"
import type { Dataset, StressFixture } from "./types"

// ---------------------------------------------------------------------------
// Shared worst-case values

const longUrl =
  "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved&highlight=section-4-revenue-recognition"
const longEmail =
  "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
const longFile = "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf"
const cameraFile = "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC"
const rtl =
  "مرحبا، هل يمكنك مراجعة الفاتورة رقم 1042؟ العميل نور الهدى عبد الرحمن يقول إنه دفعها في 3 أكتوبر 🙏"
// English that quotes Arabic, so the line holds runs in both directions.
const mixed = `Please send نور الهدى عبد الرحمن the PDF (فاتورة رقم 1042) before Friday, and copy ${longEmail}.`
const emoji = "👩🏽‍💻👨‍👩‍👧‍👦🏳️‍🌈🇵🇱 🎉🎉🎉"
// What one person attaches to a single message or prompt.
const manyFiles = [
  longFile,
  cameraFile,
  "invoice-1042.pdf",
  "a.csv",
  "Benachrichtigungseinstellungen-Exportdatei-2025.xlsx",
  "نور الهدى - عقد الخدمة.docx",
  "🦊 fox.png",
  "Screenshot 2025-10-14 at 09.41.27 (2).png",
  "northwind-industries-holdings-q3-2025-revenue-recognition-workpapers.xlsx",
  "README",
  ".env.example",
  "王秀英的发票.pdf",
]

const wideTable = `| Invoice | Customer | Billing contact | Payment link | Due | Status | Amount (USD) | Notes |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| 1042 | Aleksandra Wiśniewska-Kowalczyk | ${longEmail} | ${longUrl} | Oct 20 | Invitation expired 12 days ago | 12,345,678.90 | Benachrichtigungseinstellungen |
| 1043 | Jo | a@b.test | https://example.com/p/1043 | Oct 24 | Paid | -42.50 | — |
| 1045 | 王秀英 | ops@sub.department.region.example.test | https://example.com/p/1045 | Nov 2 | Overdue | 0.00 | Refund counted twice; see thread |`

const worstReply = `Your teammate's link is fine, but the request uses \`useWorkspaceNotificationPreferencesSubscriptionQuery\`, which was renamed. Set \`--workspace-notification-preferences-subscription-timeout-ms\` in \`node_modules/@acme/billing-sdk/dist/esm/internal/workspace/notification-preferences.js\` or read ${longUrl}.

## Rechtsschutzversicherungsgesellschaften

${wideTable}

\`\`\`ts
const response = await fetch("${longUrl}&expand=customer,lineItems,lineItems.taxRates,lineItems.discounts,paymentIntent,paymentIntent.latestCharge", { headers: { Authorization: \`Bearer \${process.env.ACME_BILLING_API_KEY_PRODUCTION_EU_WEST_1}\` } })
\`\`\`

- [x] Ask ${longEmail} to confirm the amount
- [ ] Email [${longUrl}](${longUrl}) to the customer

> Forwarded from ${longEmail}: “Please resend ${cameraFile}.”`

const demoReply = `You have **3 open invoices**, worth $1,240.00 in all.

| Invoice | Customer | Due | Amount |
| --- | --- | --- | --- |
| 1042 | Noor Haddad | Oct 20 | $240.00 |
| 1043 | Acme | Oct 24 | $600.00 |
| 1045 | Northwind | Nov 2 | $400.00 |

Invoice 1042 is due first. I can write a reminder if you'd like one.`

function md(text: string, streaming = false) {
  return (
    <Markdown streaming={streaming}>
      <LabMarkdown>{text}</LabMarkdown>
    </Markdown>
  )
}

// ---------------------------------------------------------------------------
// Message

type Turn =
  | {
      from: "user"
      text: string
      files?: string[]
      author?: string
      time?: string
    }
  | {
      from: "assistant"
      text: string
      status?: MessageStatus
      branches?: number
      error?: string
    }

const demoTurns: Turn[] = [
  { from: "user", text: "How much am I owed?" },
  { from: "assistant", text: demoReply, branches: 2 },
]

const worstTurns: Turn[] = [
  {
    from: "user",
    author: "Aleksandra Wiśniewska-Kowalczyk",
    time: "Edited 11 months ago",
    text: `Can you check why this link 404s for ${longEmail}? ${longUrl}`,
    files: manyFiles,
  },
  { from: "assistant", text: worstReply, branches: 12 },
  // No name on file, only an email.
  { from: "user", author: longEmail, time: "3 years ago", text: rtl },
  { from: "user", text: mixed },
  {
    from: "user",
    text: "Rechtsschutzversicherungsgesellschaften Benachrichtigungseinstellungen 👩🏽‍💻🎉🎉\n\nSecond paragraph after a blank line.",
  },
  { from: "user", text: emoji },
  {
    from: "assistant",
    text: "Checking the invoice",
    status: "error",
    error: `Request failed: 413 Payload Too Large. ${cameraFile} is over the 20 MB limit for ${longEmail}.`,
  },
  {
    from: "assistant",
    text: `Reading ${cameraFile} and the 11 other files. The first, ${longFile}, starts with`,
    status: "streaming",
  },
  { from: "assistant", text: "", status: "pending" },
]

const emptyTurns: Turn[] = [
  { from: "user", text: "", files: ["a.csv"] },
  { from: "assistant", text: "" },
  { from: "assistant", text: "", status: "pending" },
]

const oneTurns: Turn[] = [
  { from: "user", text: "?" },
  { from: "assistant", text: "1", branches: 1 },
]

function turnsFor(data: Dataset) {
  if (data === "demo") return demoTurns
  if (data === "empty") return emptyTurns
  if (data === "one") return oneTurns
  return worstTurns
}

function TurnView({ turn, last }: { turn: Turn; last?: boolean }) {
  const [shown, setShown] = React.useState(0)

  if (turn.from === "user") {
    return (
      <Message from="user">
        {turn.author ? (
          <MessageHeader>
            {turn.author} <time>{turn.time ?? "3 years ago"}</time>
          </MessageHeader>
        ) : null}
        {turn.files?.length ? (
          <MessageAttachments>
            {turn.files.map((name, index) => (
              <MessageAttachment
                key={index}
                name={name}
                href={index === 0 ? "#" : undefined}
              />
            ))}
          </MessageAttachments>
        ) : null}
        {turn.text ? <MessageContent>{turn.text}</MessageContent> : null}
        {turn.text ? (
          <MessageActions showOnHover>
            <CopyButton value={turn.text} size="icon-xs" label="Copy message" />
            <MessageAction aria-label="Edit message">
              <PencilIcon />
            </MessageAction>
          </MessageActions>
        ) : null}
      </Message>
    )
  }

  const status = turn.status ?? "done"
  return (
    <Message from="assistant" status={status}>
      {status === "pending" ? (
        <MessagePending />
      ) : (
        <MessageContent>{md(turn.text, status === "streaming")}</MessageContent>
      )}
      {turn.error ? (
        <MessageError>
          <span className="flex-1">{turn.error}</span>
          <Button size="xs" variant="outline">
            Try again
          </Button>
        </MessageError>
      ) : null}
      {status === "done" ? (
        <MessageActions>
          <MessageBranches
            value={shown}
            count={turn.branches ?? 1}
            onValueChange={setShown}
          />
          <CopyButton value={turn.text} size="icon-xs" label="Copy reply" />
          {last ? (
            <MessageAction aria-label="Try again">
              <RotateCcwIcon />
            </MessageAction>
          ) : null}
        </MessageActions>
      ) : null}
    </Message>
  )
}

function MessageFixture({ data }: { data: Dataset }) {
  const turns = turnsFor(data)
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      {turns.map((turn, index) => (
        <TurnView key={index} turn={turn} last={index === 1} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Conversation

function huge(count: number): Turn[] {
  return Array.from({ length: count }, (_, index) =>
    index % 2 === 0
      ? { from: "user" as const, text: `Question ${index / 2 + 1}: ${longUrl}` }
      : {
          from: "assistant" as const,
          text: `Answer ${(index + 1) / 2}. Invoice 1042 is due on **Oct 20**, and \`status=open\`.`,
        }
  )
}

function ConversationFixture({ data }: { data: Dataset }) {
  const turns =
    data === "huge"
      ? huge(1000)
      : data === "empty"
        ? []
        : data === "one"
          ? oneTurns.slice(0, 1)
          : turnsFor(data)
  return (
    <div className="flex h-128 w-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground">
      <Conversation>
        <ConversationContent>
          {turns.map((turn, index) => (
            <TurnView key={index} turn={turn} />
          ))}
        </ConversationContent>
      </Conversation>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Prompt input

function file(name: string, size: number) {
  const value = new File(["x"], name)
  Object.defineProperty(value, "size", { value: size })
  return value
}

const pasted = `I'm getting this when I run the sync. Can you tell me what's wrong? It started after we upgraded the SDK last Tuesday.

TypeError: Cannot read properties of undefined (reading 'notificationPreferences')
    at useWorkspaceNotificationPreferencesSubscriptionQuery (webpack-internal:///(app-pages-browser)/./node_modules/@acme/billing-sdk/dist/esm/internal/workspace/notification-preferences.js:142:38)
    at renderWithHooks (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/compiled/react-dom/cjs/react-dom-client.development.js:15486:18)

The request was ${longUrl} and the contact is ${longEmail}.

${"Our finance team needs every open invoice for Northwind reconciled before the quarter closes, including the ones that were partially refunded, the ones disputed through the card network, and the ones where the customer paid by bank transfer without a reference number. ".repeat(6)}`

function PromptFixture({ data }: { data: Dataset }) {
  const [files] = React.useState(() =>
    data === "demo"
      ? [file("invoice-1042.pdf", 48_213)]
      : data === "empty"
        ? []
        : data === "one"
          ? [file("a", 1)]
          : // Twelve files, or forty dropped from a folder.
            Array.from({ length: data === "huge" ? 40 : 12 }, (_, index) =>
              file(
                manyFiles[index % manyFiles.length],
                [18_874_368, 4_812_331, 1_284, 1, 0, 92_100][index % 6]
              )
            )
  )
  const value =
    data === "demo"
      ? "Summarize the attached invoice"
      : data === "empty"
        ? ""
        : data === "one"
          ? "?"
          : data === "huge"
            ? pasted.repeat(8)
            : pasted

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PromptInput
        attachments
        defaultValue={value}
        files={files}
        onFilesChange={() => {}}
      />
      <PromptInput defaultValue={value} status="streaming" onStop={() => {}} />
      <PromptInput defaultValue={value} disabled />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Markdown

// A document rather than a chat reply: deep lists, numbers past 999,
// pictures of every shape, and a heading with no spaces.
const worstDocument = `${worstReply}

# src/features/billing/invoices/components/__tests__/InvoiceReminderScheduler.integration.test.tsx

${mixed} ${emoji}

998. Reconcile the refunds that were counted twice
999. Ask ${longEmail} to confirm
1000. Close the quarter

- Billing
  - Invoices
    - Overdue
      - ${longUrl}

![${art.alleyStrip.width}×${art.alleyStrip.height} alley](${art.alleyStrip.src})

![${art.marshStrip.width}×${art.marshStrip.height} marsh](${art.marshStrip.src})

![A photo that no longer exists](/lab/art/does-not-exist.jpg)

---

Last line.`

function MarkdownFixture({ data }: { data: Dataset }) {
  const text =
    data === "demo"
      ? demoReply
      : data === "empty"
        ? ""
        : data === "one"
          ? "1"
          : data === "huge"
            ? Array.from({ length: 40 }, () => worstReply).join("\n\n")
            : worstDocument
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      {md(text)}
      {md(text, true)}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Code block

const longLine = `export const invoiceReminderSchedule = await scheduleInvoiceReminders({ workspaceId: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f", customerEmail: "${longEmail}", paymentLink: "${longUrl}", channels: ["email", "sms"] })`

const demoCode = `const response = await fetch("/v2/invoices?status=open")
const { data } = await response.json()`

function codeFor(data: Dataset) {
  if (data === "demo") return demoCode
  if (data === "empty") return ""
  if (data === "one") return "1"
  if (data === "huge")
    return Array.from(
      { length: 5000 },
      (_, index) => `${index % 7 === 0 ? longLine : `  line(${index + 1})`}`
    ).join("\n")
  return [
    "// 400 characters on one line",
    longLine,
    "\tconst indented = true // a tab",
    "",
    "const rtl = 'مرحبا' // and emoji 👩🏽‍💻",
    "// A minified bundle, pasted whole",
    `!function(e){${"var t=e.invoiceReminderSchedule||{};".repeat(100)}}(window)`,
  ].join("\n")
}

const longFilename =
  "src/features/billing/invoices/components/__tests__/InvoiceReminderScheduler.integration.test.tsx"

function CodeBlockFixture({ data }: { data: Dataset }) {
  const code = codeFor(data)
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <CodeBlock
        code={code}
        filename={data === "demo" ? "invoices.ts" : longFilename}
        language="tsx"
      >
        <CodeBlockContentWithHeader lineNumbers />
      </CodeBlock>
      <CodeBlock code={code} language="ts">
        <CodeBlockContentWithHeader lineNumbers wrap />
      </CodeBlock>
      {/* Capped, as a chat reply would show it: the code scrolls inside. */}
      <CodeBlock code={code} className="max-h-96" />
    </div>
  )
}

function CodeBlockContentWithHeader(
  props: React.ComponentProps<typeof CodeBlockContent>
) {
  return (
    <>
      <CodeBlockHeader />
      <CodeBlockContent {...props} />
    </>
  )
}

// ---------------------------------------------------------------------------
// Chart

const chartConfig = {
  revenue: {
    label: "Recurring revenue, net of refunds and chargebacks (USD)",
  },
  refunds: { label: "Refunds" },
} satisfies ChartConfig

const demoRows = [
  { segment: "Jan", revenue: 186, refunds: 12 },
  { segment: "Feb", revenue: 305, refunds: 20 },
  { segment: "Mar", revenue: 237, refunds: 8 },
  { segment: "Apr", revenue: 173, refunds: 31 },
]

const worstRows = [
  {
    segment: "Enterprise onboarding (EMEA, annual contracts)",
    revenue: 12_345_678.9,
    refunds: -42_500,
  },
  {
    segment: "Self-serve",
    revenue: -42_500.5,
    refunds: -1_284,
  },
  {
    segment: "Benachrichtigungseinstellungen",
    revenue: 0,
    refunds: 0,
  },
  { segment: "王秀英", revenue: 1_000_000, refunds: -3 },
  // A month the API has no figures for.
  { segment: "Partner referrals", revenue: null, refunds: null },
]

// Seven plans stacked in one bar, two more than there are chart colors.
const plans = [
  "starter",
  "growth",
  "scale",
  "enterprise",
  "addons",
  "services",
  "marketplace",
] as const

const plansConfig = {
  starter: { label: "Starter" },
  growth: { label: "Growth" },
  scale: { label: "Scale" },
  enterprise: { label: "Enterprise" },
  addons: { label: "Add-ons" },
  services: { label: "Professional services" },
  marketplace: { label: "Marketplace apps and integrations" },
} satisfies ChartConfig

function rowsFor(data: Dataset) {
  if (data === "demo") return demoRows
  if (data === "empty") return []
  if (data === "one") return worstRows.slice(0, 1)
  if (data === "huge")
    return Array.from({ length: 1000 }, (_, index) => ({
      segment: `Day ${index + 1}`,
      revenue: Math.round(Math.sin(index / 30) * 50_000 + index * 900),
      refunds: -Math.round((index % 17) * 120),
    }))
  return worstRows
}

function ChartFixture({ data }: { data: Dataset }) {
  const rows = rowsFor(data)
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-8">
      <ChartContainer
        config={chartConfig}
        aria-label="Revenue by segment"
        className="h-72"
      >
        <BarChart data={rows}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="segment" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <ChartTooltip
            defaultIndex={rows.length ? 0 : undefined}
            content={<ChartTooltipContent />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
          <Bar dataKey="refunds" fill="var(--color-refunds)" radius={4} />
        </BarChart>
      </ChartContainer>
      <ChartContainer
        config={chartConfig}
        aria-label="Revenue over time"
        className="h-56"
      >
        <LineChart data={rows}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="segment" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width="auto" />
          <ChartTooltip
            defaultIndex={rows.length ? rows.length - 1 : undefined}
            content={<ChartTooltipContent indicator="line" />}
          />
          <Line
            dataKey="revenue"
            stroke="var(--color-revenue)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
      {data === "demo" ? null : (
        <ChartContainer
          config={plansConfig}
          aria-label="Revenue by plan"
          className="h-72"
        >
          <BarChart
            data={rows.map((row, index) => ({
              segment: row.segment,
              ...Object.fromEntries(
                plans.map((plan, step) => [
                  plan,
                  ((index + 3) * (step + 5) * 7_919) % 90_000,
                ])
              ),
            }))}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="segment" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width="auto" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {plans.map((plan) => (
              <Bar
                key={plan}
                dataKey={plan}
                stackId="plans"
                fill={`var(--color-${plan})`}
              />
            ))}
          </BarChart>
        </ChartContainer>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Carousel

const captions = [
  "Konstantin Oberhauser-Wettstein at the Q3 launch",
  "Rechtsschutzversicherungsgesellschaften",
  "王秀英",
  "J",
  cameraFile,
  "نور الهدى عبد الرحمن",
  "The whole team on the last night of the offsite in Lisbon, after the ferry ran two hours late and the restaurant gave our table away. From left: Ines, Theo, Hollis, Aleksandra and Jo.",
]

// Photos of every shape: wide, portrait, a 20:1 strip, a 1:20 strip, one
// that 404s, and a slide with no photo at all.
const photos: ({ src: string; width: number; height: number } | null)[] = [
  art.dusk,
  art.thistle,
  art.marshStrip,
  art.alleyStrip,
  { src: "/lab/art/does-not-exist.jpg", width: 1600, height: 900 },
  art.hudson,
  null,
]

function CarouselFixture({ data }: { data: Dataset }) {
  const count =
    data === "demo"
      ? 6
      : data === "empty"
        ? 0
        : data === "one"
          ? 1
          : data === "huge"
            ? 60
            : 30
  const slides = Array.from({ length: count }, (_, index) =>
    data === "demo"
      ? ["Dunes", "Forest", "Glacier", "Canyon", "Meadow", "Harbor"][index]
      : captions[index % captions.length]
  )

  return (
    <div className="mx-auto w-full max-w-xl">
      <Carousel aria-label="Photos">
        <CarouselViewport>
          <CarouselContent>
            {slides.map((name, index) => {
              const photo = photos[index % photos.length]
              return (
                <CarouselItem key={index}>
                  {data === "demo" ? (
                    <div className="flex h-40 flex-col justify-end rounded-lg border bg-muted p-4">
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-lg">{name}</span>
                    </div>
                  ) : (
                    <figure className="flex flex-col gap-2">
                      <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                        {photo ? (
                          // eslint-disable-next-line @next/next/no-img-element -- includes a URL that 404s
                          <img
                            src={photo.src}
                            alt=""
                            width={photo.width}
                            height={photo.height}
                            className="size-full object-cover"
                          />
                        ) : null}
                      </div>
                      <figcaption dir="auto" className="text-sm">
                        <span className="text-muted-foreground tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>{" "}
                        {name}
                      </figcaption>
                    </figure>
                  )}
                </CarouselItem>
              )
            })}
          </CarouselContent>
        </CarouselViewport>
        <div className="flex items-center justify-between gap-4">
          <CarouselIndicatorGroup aria-label="Choose a photo">
            {slides.map((name, index) => (
              <CarouselIndicator
                key={index}
                page={index + 1}
                aria-label={name}
              />
            ))}
          </CarouselIndicatorGroup>
          <div className="flex gap-2 pointer-coarse:gap-3">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Image cropper

function svg(width: number, height: number) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#3b2a4a"/><stop offset="1" stop-color="#f08a4b"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#g)"/></svg>`
  )}`
}

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

function Cropper({
  src,
  label,
  frame,
}: {
  src: string
  label: string
  /** An avatar editor: a round frame over an image that pans and zooms. */
  frame?: boolean
}) {
  return (
    <ImageCropper
      aria-label={label}
      src={src}
      minWidth={64}
      minHeight={64}
      {...(frame
        ? ({
            mode: "frame",
            aspectRatio: 1,
            shape: "circle",
            maxZoom: 4,
          } as const)
        : null)}
    >
      <ImageCropperViewport>
        <ImageCropperImage alt={label} />
        <ImageCropperSelection>
          <ImageCropperGrid />
        </ImageCropperSelection>
        {frame
          ? null
          : handles.map((position) => (
              <ImageCropperHandle key={position} position={position} />
            ))}
      </ImageCropperViewport>
      <div className="flex items-center gap-2">
        <ImageCropperZoom />
        <ImageCropperRotate />
        <ImageCropperFlip />
        <ImageCropperFlip direction="vertical" />
      </div>
    </ImageCropper>
  )
}

function ImageCropperFixture({ data }: { data: Dataset }) {
  if (data === "demo") {
    return (
      <div className="mx-auto w-full max-w-md">
        <Cropper src={svg(960, 640)} label="Photo" />
      </div>
    )
  }
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-8 sm:grid-cols-2">
      <Cropper src="/avatars/does-not-exist.jpg" label="Image that 404s" />
      <Cropper src={svg(4000, 200)} label="Panorama 4000×200" />
      <Cropper src={svg(200, 4000)} label="Tall 200×4000" />
      <Cropper src={svg(1, 1)} label="One pixel" />
      <Cropper src={art.marshStrip.src} label="Avatar from a panorama" frame />
      <Cropper
        src={art.alleyStrip.src}
        label="Avatar from a tall strip"
        frame
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Spinner

function SpinnerFixture({ data }: { data: Dataset }) {
  const label =
    data === "demo"
      ? "Saving"
      : "Paramètres de confidentialité et de sécurité en cours d’enregistrement"
  return (
    <div className="flex max-w-md flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
      </div>
      <Button disabled>
        <Spinner aria-hidden data-icon="inline-start" />
        {label}
      </Button>
      <MessagePending>
        {data === "demo"
          ? "Thinking…"
          : "Searching 1,284 invoices across 12 workspaces for Aleksandra Wiśniewska-Kowalczyk…"}
      </MessagePending>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Copy button

function CopyButtonFixture({ data }: { data: Dataset }) {
  const demo = data === "demo"
  const value =
    data === "demo"
      ? "https://ui.bridger.to"
      : data === "empty"
        ? ""
        : data === "one"
          ? "1"
          : data === "huge"
            ? codeFor("huge")
            : longUrl
  // A translation that came back empty leaves a text button with no text.
  const label =
    data === "demo"
      ? "Copy link"
      : data === "empty"
        ? ""
        : data === "one"
          ? "C"
          : "Copier le lien de paiement d’Aleksandra Wiśniewska-Kowalczyk"

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-4">
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <code className="min-w-0 font-mono text-xs wrap-anywhere text-muted-foreground">
          {demo ? "ui.bridger.to" : value.slice(0, 160)}
        </code>
        <CopyButton
          value={value}
          variant="outline"
          showStatus
          size="sm"
          copiedLabel={demo ? undefined : "Lien copié dans le presse-papiers"}
          failedLabel={
            demo
              ? undefined
              : "Impossible de copier : le navigateur a refusé l’accès au presse-papiers"
          }
        >
          {label}
        </CopyButton>
      </div>
      <CopyButton value={value} variant="outline">
        {demo
          ? "Copy key"
          : data === "empty"
            ? ""
            : "نسخ رابط الدفع للفاتورة 1042"}
      </CopyButton>
      <CopyButton
        value={value}
        size="icon-xs"
        label={
          demo
            ? "Copy"
            : "Copy the payment link for invoice 1042 to the clipboard"
        }
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Auto height

const demoPlaces = ["Salt flats", "Dolomites", "Oceanside"]

const worstPlaces = [
  `Shared by ${longEmail}`,
  "Rechtsschutzversicherungsgesellschaften",
  rtl,
  longUrl,
  "J",
  `${emoji} ${mixed}`,
]

function AutoHeightFixture({ data }: { data: Dataset }) {
  const rows =
    data === "demo"
      ? demoPlaces
      : Array.from(
          // Sixty rows run past the window; a thousand, far past it.
          { length: data === "huge" ? 1000 : 60 },
          (_, index) => worstPlaces[index % worstPlaces.length]
        )
  const story = data === "demo" ? demoReply : pasted
  const [count, setCount] = React.useState(
    data === "demo" ? 2 : data === "empty" ? 0 : data === "one" ? 1 : 6
  )
  const [shown, setShown] = React.useState(data === "demo" ? story.length : 0)
  const timers = React.useRef<number[]>([])

  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => clearTimeout(timer))
  }, [])

  function later(index: number, step: number, run: () => void) {
    timers.current.push(window.setTimeout(run, index * step))
  }

  // A filter typed fast: the list changes length nine times in a third of a second.
  function burst() {
    const half = Math.ceil(rows.length / 2)
    ;[rows.length, 3, rows.length, 0, half, 1, rows.length, 0, 2].forEach(
      (next, index) => later(index, 40, () => setCount(next))
    )
  }

  // A reply that streams in twelve characters at a time.
  function stream() {
    setShown(0)
    for (let index = 1; index <= Math.ceil(story.length / 12); index++) {
      later(index, 20, () => setShown(index * 12))
    }
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setCount(0)}>
          Clear
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCount((n) => Math.max(0, n - 1))}
        >
          Remove row
        </Button>
        <Button
          size="sm"
          onClick={() => setCount((n) => Math.min(rows.length, n + 1))}
        >
          Add row
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCount(rows.length)}
        >
          Show all {rows.length.toLocaleString("en-US")}
        </Button>
        <Button size="sm" variant="outline" onClick={burst}>
          Burst
        </Button>
        <Button size="sm" variant="outline" onClick={stream}>
          Stream
        </Button>
      </div>
      <AutoHeight data-stress-part="rows">
        <ul className="divide-y text-sm">
          {rows.slice(0, count).map((name, index) => (
            <li key={index} dir="auto" className="py-3 wrap-break-word">
              {name}
            </li>
          ))}
        </ul>
      </AutoHeight>
      <p className="border-t pt-3 text-sm tabular-nums">
        {count.toLocaleString("en-US")} {count === 1 ? "row" : "rows"}
      </p>
      <AutoHeight data-stress-part="text">
        <p className="text-sm wrap-break-word whitespace-pre-wrap">
          {story.slice(0, shown)}
        </p>
      </AutoHeight>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Examples

const demoComments: Comment[] = [
  {
    id: 1,
    name: "Ines Duarte",
    initials: "ID",
    time: "2 hours ago",
    text: "The totals on page 3 don’t match the spreadsheet.",
  },
]

const worstComments: Comment[] = [
  {
    id: 1,
    name: "Aleksandra Wiśniewska-Kowalczyk",
    initials: "AW",
    avatar: "/avatars/aleksandra-404.jpg",
    time: "11 months ago",
    text: `The link in the deck is broken: ${longUrl}`,
  },
  { id: 2, name: "J", initials: "J", time: "Just now", text: "👍" },
  {
    id: 3,
    name: "Christopher Alexander Montgomery III",
    initials: "CM",
    time: "3 days ago",
    text: `Forwarding to ${longEmail}.\n\nSecond paragraph: the refund was counted twice, once in September and once in October.`,
  },
  {
    id: 4,
    name: "نور الهدى عبد الرحمن",
    initials: "ن",
    time: "1 hour ago",
    text: rtl,
  },
  {
    id: 5,
    name: "Rechtsschutzversicherungsgesellschaften GmbH",
    initials: "R",
    time: "2 hours ago",
    text: "Rechtsschutzversicherungsgesellschaften",
  },
]

function commentsFor(data: Dataset): Comment[] {
  if (data === "demo") return demoComments
  if (data === "empty") return []
  if (data === "one") return worstComments.slice(1, 2)
  if (data === "huge")
    return Array.from({ length: 1284 }, (_, index) => ({
      ...worstComments[index % worstComments.length],
      id: index + 1,
    }))
  return worstComments
}

const worstTasks: Task[] = [
  {
    id: 1,
    title: `Reply to ${longEmail} about the renewal`,
    done: false,
  },
  {
    id: 2,
    title:
      "Reconcile every open invoice for Northwind before the quarter closes, including partial refunds, card disputes, and bank transfers that arrived without a reference number",
    done: true,
  },
  {
    id: 3,
    title: "Benachrichtigungseinstellungen überprüfen",
    done: false,
  },
  { id: 4, title: "مراجعة الفاتورة رقم 1042 🙏", done: false },
  { id: 5, title: "J", done: false },
]

function tasksFor(data: Dataset): Task[] {
  if (data === "demo")
    return [
      { id: 1, title: "Send the October invoice", done: true },
      { id: 2, title: "Book the venue", done: false },
    ]
  if (data === "empty") return []
  if (data === "one") return [{ id: 1, title: "J", done: false }]
  if (data === "huge")
    return Array.from({ length: 1284 }, (_, index) => ({
      ...worstTasks[index % worstTasks.length],
      id: index + 1,
      done: false,
    }))
  return worstTasks
}

const worstStyles = {
  Shorter: `Hi Aleksandra, invoice 1042 is past due: ${longUrl}`,
  "Más amable":
    "Hola Aleksandra, espero que estés teniendo una buena semana. Parece que nuestra factura del 1 de octubre se pasó por alto. ¿Podrías revisarla cuando tengas un minuto?",
  "Plus formel": "Madame, nous nous permettons de vous rappeler que…",
  Benachrichtigungseinstellungen: "Rechtsschutzversicherungsgesellschaften",
}

function ExampleFrame({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-md">{children}</div>
}

// ---------------------------------------------------------------------------

export const fixtures: StressFixture[] = [
  { name: "message", title: "Message", Render: MessageFixture },
  { name: "conversation", title: "Conversation", Render: ConversationFixture },
  { name: "prompt-input", title: "Prompt input", Render: PromptFixture },
  { name: "markdown", title: "Markdown", Render: MarkdownFixture },
  { name: "code-block", title: "Code block", Render: CodeBlockFixture },
  { name: "chart", title: "Chart", Render: ChartFixture },
  { name: "carousel", title: "Carousel", Render: CarouselFixture },
  {
    name: "image-cropper",
    title: "Image cropper",
    Render: ImageCropperFixture,
  },
  { name: "spinner", title: "Spinner", Render: SpinnerFixture },
  { name: "copy-button", title: "Copy button", Render: CopyButtonFixture },
  { name: "auto-height", title: "Auto height", Render: AutoHeightFixture },
  {
    name: "example-comments",
    title: "Example: comments",
    Render: ({ data }) => (
      <ExampleFrame>
        <Comments key={data} initialComments={commentsFor(data)} />
      </ExampleFrame>
    ),
  },
  {
    name: "example-tasks",
    title: "Example: tasks",
    Render: ({ data }) => (
      <ExampleFrame>
        <Tasks key={data} initialTasks={tasksFor(data)} />
      </ExampleFrame>
    ),
  },
  {
    name: "example-feedback",
    title: "Example: feedback (no data enters it)",
    Render: () => (
      <ExampleFrame>
        <Feedback />
      </ExampleFrame>
    ),
  },
  {
    name: "example-rewrite",
    title: "Example: rewrite",
    Render: ({ data }) => (
      <ExampleFrame>
        {data === "demo" ? (
          <Rewrite key={data} />
        ) : (
          <Rewrite
            key={data}
            initialDraft={
              data === "empty"
                ? ""
                : `Hi Aleksandra, the invoice for ${longEmail} is past due. Pay here: ${longUrl}`
            }
            styles={data === "empty" ? {} : worstStyles}
          />
        )}
      </ExampleFrame>
    ),
  },
]
