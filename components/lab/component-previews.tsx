import * as React from "react"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  ArchiveIcon,
  ArrowUpIcon,
  BoldIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CircleCheckIcon,
  ClockIcon,
  CopyIcon,
  EyeIcon,
  FileIcon,
  FolderIcon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  Loader2Icon,
  MenuIcon,
  MinusIcon,
  MonitorIcon,
  MoonIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  ShareIcon,
  StarIcon,
  SunIcon,
  UnderlineIcon,
  XIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Meter } from "@/components/ui/meter"
import { Progress } from "@/components/ui/progress"
import { PromptInput } from "@/components/ui/prompt-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import s from "./component-tiles.module.css"

type Part = { className?: string; children?: React.ReactNode }

/** A field's box, for the inputs whose own parts would load a whole picker. */
function Box({ className, children }: Part) {
  return (
    <div
      className={cn(
        "flex h-9 w-44 items-center gap-2 rounded-lg border border-input px-3 text-sm",
        className
      )}
    >
      {children}
    </div>
  )
}

/** A raised face: a card, or a small window that crops what it holds. */
function Face({ className, children }: Part) {
  return (
    <div
      className={cn(
        "rounded-lg bg-card text-card-foreground shadow-(--elevation-card)",
        className
      )}
    >
      {children}
    </div>
  )
}

/** A page behind an overlay. */
function Window({ className, children }: Part) {
  return (
    <Face className={cn("relative h-32 w-48 overflow-hidden", className)}>
      {children}
    </Face>
  )
}

/** An open popup, held still. */
function Popup({ className, children }: Part) {
  return (
    <div
      className={cn(
        "w-40 rounded-xl bg-popover p-1 text-sm text-popover-foreground shadow-(--elevation-popup)",
        className
      )}
    >
      {children}
    </div>
  )
}

/** A row of a menu, list or nav. `end` sits at the far edge. */
function Row({
  className,
  active,
  end,
  children,
}: Part & { active?: boolean; end?: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex h-7 items-center gap-2 rounded-lg px-2 [&_svg]:size-4 [&_svg]:shrink-0",
        active && "bg-accent text-accent-foreground",
        className
      )}
    >
      {children}
      {end ? (
        <span className="ms-auto text-xs text-muted-foreground">{end}</span>
      ) : null}
    </div>
  )
}

/** Lines of text, too small to read. */
function Lines({
  widths,
  className,
}: {
  widths: string[]
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {widths.map((width, index) => (
        <span
          key={index}
          className={cn("h-1.5 rounded-full bg-muted-foreground/25", width)}
        />
      ))}
    </div>
  )
}

function Photo({ name, className }: { name: string; className?: string }) {
  return (
    // The tiles are decoration, and a plain image loads no script.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={"/lab/art/" + name}
      alt=""
      width={540}
      height={360}
      loading="lazy"
      className={cn("size-full object-cover", className)}
    />
  )
}

function Slot({ children }: { children: string }) {
  return (
    <span className="flex size-10 items-center justify-center rounded-lg border border-input text-base">
      {children}
    </span>
  )
}

function MonthGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-7 text-center text-xs tabular-nums [&>span]:flex [&>span]:size-6 [&>span]:items-center [&>span]:justify-center",
        className
      )}
    >
      {Array.from({ length: 21 }, (_, index) => (
        <span
          key={index}
          className={cn(
            index === 10 && "rounded-md bg-primary text-primary-foreground"
          )}
        >
          {index + 1}
        </span>
      ))}
    </div>
  )
}

const devices = [{ value: "laptop", label: "Laptop" }]

const people = [
  ["Ada", "Owner"],
  ["Grace", "Editor"],
]

/**
 * Every component at rest, for its tile on the overview. Light parts are the
 * kit's own. Popups, pickers and players are drawn from the same tokens, so
 * the page can show all of them without loading their code.
 */
export const componentPreviews: Record<string, React.ReactNode> = {
  // Actions
  button: (
    <div className="flex gap-2">
      <Button size="sm">Save</Button>
      <Button size="sm" variant="outline">
        Cancel
      </Button>
    </div>
  ),
  "copy-button": (
    <Button variant="outline">
      <CopyIcon data-icon="inline-start" />
      Copy
    </Button>
  ),
  toggle: (
    <Toggle variant="outline" defaultPressed>
      <StarIcon className="size-4" />
      Starred
    </Toggle>
  ),
  "toggle-group": (
    <div className="flex gap-1">
      <Toggle defaultPressed aria-label="Bold">
        <BoldIcon className="size-4" />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon className="size-4" />
      </Toggle>
      <Toggle aria-label="Underline">
        <UnderlineIcon className="size-4" />
      </Toggle>
    </div>
  ),
  toolbar: (
    <Face className="flex h-10 items-center gap-3 px-3 [&_svg]:size-4">
      <BoldIcon />
      <ItalicIcon />
      <span className="h-5 border-s" />
      <AlignLeftIcon />
      <AlignCenterIcon className="text-muted-foreground" />
      <AlignRightIcon className="text-muted-foreground" />
    </Face>
  ),

  // Forms
  autocomplete: (
    <div className="flex flex-col gap-1">
      <Box className="w-40">Lis</Box>
      <Popup>
        <Row active>Lisbon</Row>
        <Row>Lisburn</Row>
      </Popup>
    </div>
  ),
  calendar: (
    <Face className="p-2">
      <div className="flex items-center justify-between px-1 pb-1.5 text-xs">
        <ChevronLeftIcon className="size-3.5 rtl:rotate-180" />
        December
        <ChevronRightIcon className="size-3.5 rtl:rotate-180" />
      </div>
      <MonthGrid />
    </Face>
  ),
  checkbox: (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-2">
        <Checkbox defaultChecked aria-label="Email" />
        Email
      </div>
      <div className="flex items-center gap-2">
        <Checkbox aria-label="Messages" />
        Messages
      </div>
    </div>
  ),
  "color-picker": (
    <div className="flex w-40 flex-col gap-3">
      <div className={cn(s.area, "relative h-20 rounded-lg")}>
        <span
          className={cn(
            s.picked,
            "absolute top-4 right-8 size-4 rounded-full border-2 border-card ring-1 ring-foreground/60"
          )}
        />
      </div>
      <div className={cn(s.hue, "relative h-3 rounded-full")}>
        <span
          className={cn(
            s.pure,
            "absolute -top-0.5 left-1/2 size-4 rounded-full border-2 border-card ring-1 ring-foreground/60"
          )}
        />
      </div>
    </div>
  ),
  combobox: (
    <Box className="h-auto min-h-9 w-48 px-1.5 py-1">
      {["Design", "Code"].map((tag) => (
        <span
          key={tag}
          className="flex h-6 items-center gap-1 rounded-md bg-card px-2 text-xs shadow-(--elevation-control)"
        >
          {tag}
          <XIcon className="size-3 text-muted-foreground" />
        </span>
      ))}
      <ChevronDownIcon className="ms-auto size-4 text-muted-foreground" />
    </Box>
  ),
  "date-input": (
    <Box className="w-36 gap-1 tabular-nums">
      <span className="rounded-sm bg-foreground/10 px-0.5">12</span>
      <span className="text-muted-foreground">/</span>
      21
      <span className="text-muted-foreground">/</span>
      2026
    </Box>
  ),
  "date-picker": (
    <div className="flex flex-col gap-1">
      <Box className="w-46 justify-between">
        Dec 11, 2026
        <CalendarIcon className="size-4 text-muted-foreground" />
      </Box>
      <Popup className="w-46 p-2">
        <MonthGrid />
      </Popup>
    </div>
  ),
  field: (
    <div className="flex w-44 flex-col gap-1.5 text-sm">
      Name
      <Input defaultValue="Ada Lovelace" aria-label="Name" />
      <span className="text-muted-foreground">Shown on invoices.</span>
    </div>
  ),
  "file-input": (
    <div className="w-52">
      <FileInput />
    </div>
  ),
  "image-cropper": (
    <div className="relative h-32 w-48 overflow-hidden rounded-lg">
      <Photo name="ice-small.webp" className="brightness-50" />
      <div className="absolute inset-x-9 inset-y-5 overflow-hidden outline-1 outline-white">
        <Photo name="ice-small.webp" />
      </div>
      {[
        "start-8 top-4",
        "end-8 top-4",
        "start-8 bottom-4",
        "end-8 bottom-4",
      ].map((corner) => (
        <span
          key={corner}
          className={cn("absolute size-2.5 rounded-full bg-white", corner)}
        />
      ))}
    </div>
  ),
  input: <Input placeholder="Your email" aria-label="Email" className="w-40" />,
  "input-group": (
    <Box>
      <SearchIcon className="size-4 text-muted-foreground" />
      <span className="text-muted-foreground">Search</span>
      <Kbd className="ms-auto">⌘K</Kbd>
    </Box>
  ),
  "input-otp": (
    <div className="flex gap-1.5">
      <Slot>4</Slot>
      <Slot>8</Slot>
      <Slot>2</Slot>
      <Slot>{""}</Slot>
    </div>
  ),
  label: <span className="text-sm">Email address</span>,
  listbox: (
    <Face className="w-40 p-1 text-sm">
      <Row active end={<CheckIcon className="text-foreground" />}>
        Weekly
      </Row>
      <Row>Monthly</Row>
      <Row>Yearly</Row>
    </Face>
  ),
  "number-input": (
    <Box className="w-32 justify-between px-2.5 tabular-nums [&_svg]:size-4 [&_svg]:text-muted-foreground">
      <MinusIcon />
      12
      <PlusIcon />
    </Box>
  ),
  "password-input": (
    <Box className="justify-between">
      <span className="tracking-widest">••••••••</span>
      <EyeIcon className="size-4 text-muted-foreground" />
    </Box>
  ),
  "radio-group": (
    <RadioGroup defaultValue="card" aria-label="Pay by">
      <div className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="card" aria-label="Card" />
        Card
      </div>
      <div className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="transfer" aria-label="Transfer" />
        Transfer
      </div>
    </RadioGroup>
  ),
  rating: (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon
          key={star}
          className={cn(
            "size-5",
            star < 5 ? "fill-foreground text-foreground" : "text-control"
          )}
        />
      ))}
    </div>
  ),
  "segmented-control": (
    <div className="flex rounded-lg bg-foreground/5 p-0.5 text-sm">
      <span className="rounded-md bg-card px-3 py-1 shadow-(--elevation-control)">
        Day
      </span>
      <span className="px-3 py-1 text-muted-foreground">Week</span>
      <span className="px-3 py-1 text-muted-foreground">Month</span>
    </div>
  ),
  select: (
    <Select items={devices} defaultValue="laptop">
      <SelectTrigger className="w-36" aria-label="Device">
        <SelectValue />
      </SelectTrigger>
    </Select>
  ),
  slider: (
    <div className="relative h-1.5 w-40 rounded-full bg-foreground/10">
      <span className="absolute inset-y-0 start-0 w-3/5 rounded-full bg-primary" />
      <span className="absolute start-3/5 -top-1.25 -ms-2 size-4 rounded-full bg-card shadow-(--elevation-thumb)" />
    </div>
  ),
  switch: (
    <div className="flex items-center gap-3">
      <Switch aria-label="Off" />
      <Switch defaultChecked aria-label="On" />
    </div>
  ),
  textarea: (
    <Box className="h-20 items-start py-2 text-muted-foreground">
      Add a note…
    </Box>
  ),
  "time-input": (
    <Box className="w-32 gap-1 tabular-nums">
      <span className="rounded-sm bg-foreground/10 px-0.5">09</span>
      <span className="text-muted-foreground">:</span>
      30
      <span>AM</span>
      <ClockIcon className="ms-auto size-4 text-muted-foreground" />
    </Box>
  ),
  "token-input": (
    <Box className="w-48 gap-1.5">
      Ask
      <span className="rounded-md bg-foreground/10 px-1.5 py-0.5 text-xs">
        Inès Moreau
      </span>
      to join
    </Box>
  ),

  // Overlays
  "alert-dialog": (
    <Popup className="w-44 bg-overlay p-3 text-xs shadow-(--elevation-overlay)">
      <p className="text-sm">Discard draft?</p>
      <p className="mt-1 text-muted-foreground">Your edits will be lost.</p>
      <div className="mt-3 flex justify-end gap-1.5">
        <Button size="xs" variant="ghost">
          Keep
        </Button>
        <Button size="xs" variant="destructive">
          Discard
        </Button>
      </div>
    </Popup>
  ),
  dialog: (
    <Popup className="w-44 bg-overlay p-3 text-xs shadow-(--elevation-overlay)">
      <div className="flex items-center justify-between text-sm">
        Edit profile
        <XIcon className="size-3.5 text-muted-foreground" />
      </div>
      <Box className="mt-2 h-7 w-full px-2 text-xs">Ada Lovelace</Box>
      <div className="mt-3 flex justify-end">
        <Button size="xs">Save</Button>
      </div>
    </Popup>
  ),
  drawer: (
    <Window>
      <Lines widths={["w-1/2", "w-3/4"]} className="p-4" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-x-2 bottom-0 h-20 rounded-t-xl bg-overlay p-3 shadow-(--elevation-overlay)">
        <span className="mx-auto mb-3 block h-1 w-8 rounded-full bg-control" />
        <Lines widths={["w-1/3", "w-full", "w-2/3"]} />
      </div>
    </Window>
  ),
  "hover-card": (
    <div className="flex flex-col items-center gap-2 text-sm">
      <span className="underline underline-offset-4">@ada</span>
      <Popup className="flex w-44 items-center gap-2.5 p-3">
        <span className="size-8 shrink-0 overflow-hidden rounded-full">
          <Photo name="avatar-sun.jpg" />
        </span>
        <div className="text-xs">
          <p className="text-sm">Ada Lovelace</p>
          <p className="text-muted-foreground">Joined 2024</p>
        </div>
      </Popup>
    </div>
  ),
  "overlay-host": (
    <div className="relative h-28 w-48">
      <Popup className="absolute start-0 top-0 w-36 p-3 shadow-(--elevation-overlay)">
        <Lines widths={["w-1/2", "w-full", "w-3/4"]} className="pb-6" />
      </Popup>
      <Popup className="absolute end-0 bottom-0 w-36 bg-overlay p-3 text-xs shadow-(--elevation-overlay)">
        <p className="text-sm">Leave page?</p>
        <div className="mt-3 flex justify-end">
          <Button size="xs">Leave</Button>
        </div>
      </Popup>
    </div>
  ),
  popover: (
    <div className="flex flex-col items-center gap-1.5">
      <Button size="sm" variant="outline">
        Share
      </Button>
      <Popup className="p-3 text-xs">
        <p className="text-sm">Share link</p>
        <p className="mt-1 text-muted-foreground">Anyone with it can view.</p>
      </Popup>
    </div>
  ),
  sheet: (
    <Window>
      <Lines widths={["w-1/3", "w-1/2", "w-1/2"]} className="p-4" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-y-0 end-0 w-24 bg-overlay p-3 shadow-(--elevation-overlay)">
        <Lines widths={["w-1/2", "w-full", "w-full", "w-2/3"]} />
      </div>
    </Window>
  ),
  tooltip: (
    <div className="flex flex-col items-center gap-1.5">
      <span className="flex items-center gap-2 rounded-md bg-primary px-2.5 py-1 text-xs text-primary-foreground">
        Archive
        <span className="opacity-60">E</span>
      </span>
      <Button size="icon" variant="outline" aria-label="Archive">
        <ArchiveIcon />
      </Button>
    </div>
  ),

  // Menus
  command: (
    <Popup className="w-48">
      <Row className="text-muted-foreground">
        <SearchIcon />
        Search
      </Row>
      <div className="-mx-1 my-1 border-t" />
      <Row active end="⌘N">
        New file
      </Row>
      <Row end="⌘,">Settings</Row>
    </Popup>
  ),
  "context-menu": (
    <div className="relative h-32 w-48 rounded-lg border border-dashed border-control">
      <Popup className="absolute start-8 top-5 w-36">
        <Row active>Copy</Row>
        <Row>Rename</Row>
        <Row className="text-destructive">Delete</Row>
      </Popup>
    </div>
  ),
  "dropdown-menu": (
    <div className="flex flex-col items-start gap-1">
      <Button size="sm" variant="outline">
        Options
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Popup>
        <Row active>Profile</Row>
        <Row end="⌘,">Settings</Row>
      </Popup>
    </div>
  ),
  menubar: (
    <div className="flex flex-col gap-1 text-sm">
      <Face className="flex w-48 gap-1 p-1">
        <span className="rounded-md bg-accent px-2.5 py-1">File</span>
        <span className="px-2.5 py-1">Edit</span>
        <span className="px-2.5 py-1">View</span>
      </Face>
      <Popup className="w-36">
        <Row end="⌘T">New tab</Row>
        <Row end="⌘P">Print</Row>
      </Popup>
    </div>
  ),

  // Navigation
  breadcrumb: (
    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
      Home
      <ChevronRightIcon className="size-3.5 rtl:rotate-180" />
      Files
      <ChevronRightIcon className="size-3.5 rtl:rotate-180" />
      <span className="text-foreground">Report</span>
    </div>
  ),
  "navigation-menu": (
    <div className="flex flex-col gap-1.5 text-sm">
      <div className="flex items-center gap-1">
        <span className="flex items-center gap-1 rounded-lg bg-foreground/5 px-2.5 py-1.5">
          Product
          <ChevronDownIcon className="size-3.5 rotate-180" />
        </span>
        <span className="px-2.5 py-1.5">Pricing</span>
      </div>
      <Popup className="grid w-48 grid-cols-2 gap-x-2 p-3">
        <Lines widths={["w-2/3", "w-full"]} />
        <Lines widths={["w-1/2", "w-full"]} />
      </Popup>
    </div>
  ),
  pagination: (
    <div className="flex items-center gap-1 text-sm tabular-nums [&>span]:flex [&>span]:size-8 [&>span]:items-center [&>span]:justify-center">
      <ChevronLeftIcon className="size-4 rtl:rotate-180" />
      <span>1</span>
      <span className="rounded-lg bg-card shadow-(--elevation-card)">2</span>
      <span>3</span>
      <ChevronRightIcon className="size-4 rtl:rotate-180" />
    </div>
  ),
  sidebar: (
    <Window className="flex text-xs">
      <div className="flex w-22 flex-col gap-0.5 border-e bg-background p-1.5">
        <Row className="h-6 px-1.5" active>
          Inbox
        </Row>
        <Row className="h-6 px-1.5">Drafts</Row>
        <Row className="h-6 px-1.5">Sent</Row>
      </div>
      <Lines widths={["w-1/2", "w-full", "w-3/4"]} className="flex-1 p-3" />
    </Window>
  ),
  tabs: (
    <div className="flex w-44 flex-col gap-3">
      <div className="flex w-fit rounded-lg bg-foreground/5 p-0.5 text-sm">
        <span className="rounded-md bg-card px-3 py-1 shadow-(--elevation-control)">
          General
        </span>
        <span className="px-3 py-1 text-muted-foreground">Billing</span>
      </div>
      <Lines widths={["w-full", "w-2/3"]} />
    </div>
  ),
  tree: (
    <div className="w-40 text-sm">
      <Row className="gap-1.5">
        <ChevronDownIcon className="text-muted-foreground" />
        <FolderIcon />
        app
      </Row>
      <Row className="gap-1.5 bg-foreground/5 ps-8">
        <FileIcon />
        page.tsx
      </Row>
      <Row className="gap-1.5">
        <ChevronRightIcon className="text-muted-foreground rtl:rotate-180" />
        <FolderIcon />
        lib
      </Row>
    </div>
  ),

  // Feedback
  alert: (
    <Alert role="presentation" className="w-52">
      <InfoIcon />
      <AlertTitle>Update ready</AlertTitle>
      <AlertDescription>Restart to install it.</AlertDescription>
    </Alert>
  ),
  empty: (
    <div className="flex w-44 flex-col items-start gap-1 text-sm">
      <InboxIcon className="mb-1 size-5 text-muted-foreground" />
      No messages
      <span className="text-muted-foreground">New mail shows up here.</span>
    </div>
  ),
  meter: (
    <div className="flex w-44 flex-col gap-2 text-sm">
      <div className="flex justify-between tabular-nums">
        Storage
        <span className="text-muted-foreground">72%</span>
      </div>
      <Meter value={72} aria-label="Storage" />
    </div>
  ),
  progress: (
    <div className="w-44">
      <Progress value={45} aria-label="Uploading" />
    </div>
  ),
  skeleton: (
    <Face className="flex w-44 flex-col gap-2 p-3">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
    </Face>
  ),
  // Still, so the index has nothing turning in the corner of your eye.
  spinner: <Loader2Icon className="size-6" />,
  toast: (
    <Popup className="flex w-48 items-center gap-2 px-3 py-2.5">
      <CircleCheckIcon className="size-4 shrink-0 text-success" />
      Changes saved
    </Popup>
  ),

  // Data display
  avatar: (
    <div className="flex -space-x-2 rtl:space-x-reverse">
      {["sun", "bird", "tower"].map((name) => (
        <span
          key={name}
          className="size-10 overflow-hidden rounded-full ring-2 ring-muted"
        >
          <Photo name={`avatar-${name}.jpg`} />
        </span>
      ))}
    </div>
  ),
  badge: (
    <div className="flex gap-2">
      <Badge>New</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  ),
  carousel: (
    <div className="flex w-48 flex-col items-center gap-2.5">
      <div className="h-24 w-full overflow-hidden rounded-lg">
        <Photo name="lake-small.webp" />
      </div>
      <div className="flex gap-1.5">
        <span className="h-1.5 w-4 rounded-full bg-primary" />
        <span className="size-1.5 rounded-full bg-control" />
        <span className="size-1.5 rounded-full bg-control" />
      </div>
    </div>
  ),
  chart: (
    <div className="flex h-24 w-44 items-end gap-2 border-b">
      {["h-2/5", "h-3/5", "h-1/2", "h-4/5", "h-3/5", "h-full"].map(
        (height, index) => (
          <span
            key={index}
            className={cn("flex-1 rounded-t-sm bg-chart-1", height)}
          />
        )
      )}
    </div>
  ),
  kbd: (
    <Face className="px-3 py-2.5">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </Face>
  ),
  ledger: (
    <div className="flex w-44 flex-col gap-1 text-sm tabular-nums">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Subtotal</span>$48.00
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Tax</span>$3.84
      </div>
      <div className="mt-1 flex justify-between border-t pt-2">
        <span>Total</span>$51.84
      </div>
    </div>
  ),
  table: (
    <Face className="w-52 px-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map(([name, role]) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>{role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Face>
  ),
  timeline: (
    <div className="flex flex-col text-sm">
      {["Ordered", "Shipped", "Delivered"].map((step, index) => (
        <div
          key={step}
          className="relative flex items-center gap-3 pb-3 last:pb-0"
        >
          {index < 2 ? (
            <span className="absolute start-1.75 top-4 bottom-0 border-s" />
          ) : null}
          <span
            className={cn(
              "flex size-4 items-center justify-center rounded-full",
              index < 2
                ? "bg-foreground text-background"
                : "border border-control"
            )}
          >
            {index < 2 ? <CheckIcon className="size-2.5" /> : null}
          </span>
          <span className={cn(index === 2 && "text-muted-foreground")}>
            {step}
          </span>
        </div>
      ))}
    </div>
  ),

  // Layout
  accordion: (
    <div className="w-48 divide-y text-sm [&_svg]:size-4 [&_svg]:text-muted-foreground">
      <div className="pb-3">
        <div className="flex items-center justify-between pb-2.5">
          Shipping
          <ChevronDownIcon className="rotate-180" />
        </div>
        <Lines widths={["w-full", "w-2/3"]} />
      </div>
      <div className="flex items-center justify-between py-2.5">
        Returns
        <ChevronDownIcon />
      </div>
    </div>
  ),
  "aspect-ratio": (
    <div className="relative aspect-video w-48 overflow-hidden rounded-lg">
      <Photo name="dolomite-small.webp" />
      <span className="absolute start-2 bottom-2 rounded-md bg-black/60 px-1.5 py-0.5 text-xs text-white">
        16:9
      </span>
    </div>
  ),
  "auto-height": (
    <Face className="flex w-40 flex-col p-3">
      <Lines widths={["w-3/4", "w-full", "w-1/2"]} />
      <span className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground">
        Show more
        <ChevronDownIcon className="size-3" />
      </span>
    </Face>
  ),
  card: (
    <Face className="w-48 rounded-xl p-4 text-sm">
      <p>Team plan</p>
      <p className="text-muted-foreground">Up to ten people.</p>
      <Button size="xs" className="mt-4">
        Upgrade
      </Button>
    </Face>
  ),
  collapsible: (
    <div className="flex w-44 flex-col gap-2 text-sm">
      <div className="flex items-center justify-between">
        3 repositories
        <ChevronsUpDownIcon className="size-4 text-muted-foreground" />
      </div>
      <div className="rounded-lg border px-3 py-1.5">ui</div>
      <div className="rounded-lg border px-3 py-1.5">docs</div>
    </div>
  ),
  resizable: (
    <Window className="flex text-xs text-muted-foreground">
      <span className="flex flex-1 items-center justify-center">Files</span>
      <span className="relative border-s">
        <span className="absolute -start-1 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-full bg-control" />
      </span>
      <span className="flex flex-2 items-center justify-center">Editor</span>
    </Window>
  ),
  "scroll-area": (
    <Window className="h-28 w-40 text-sm">
      <div className="p-1">
        {["Lisbon", "Porto", "Madrid", "Seville", "Paris"].map((city) => (
          <Row key={city}>{city}</Row>
        ))}
      </div>
      <span className="absolute end-1 top-2 h-12 w-1.5 rounded-full bg-control" />
    </Window>
  ),
  separator: (
    <div className="flex w-44 flex-col gap-3 text-sm">
      Account
      <Separator />
      <div className="flex h-4 items-center gap-3 text-muted-foreground">
        Profile
        <Separator orientation="vertical" />
        Billing
      </div>
    </div>
  ),

  // Website
  lightbox: (
    <div className="relative flex h-32 w-52 items-center justify-center rounded-lg bg-black/85">
      <div className="h-20 w-32 overflow-hidden rounded-sm">
        <Photo name="hudson-small.webp" />
      </div>
      <XIcon className="absolute end-2.5 top-2.5 size-4 text-white" />
    </div>
  ),
  link: (
    <span className="text-sm underline decoration-brand underline-offset-4">
      Read the guide
    </span>
  ),
  marquee: (
    <div
      className={cn(
        s.fade,
        "flex w-52 justify-center gap-5 overflow-hidden text-sm text-muted-foreground"
      )}
    >
      <span>Northwind</span>
      <span>Halcyon</span>
      <span>Juniper</span>
    </div>
  ),
  "mobile-nav": (
    <Window className="h-32 w-30 text-xs">
      <div className="flex items-center justify-between border-b px-3 py-2">
        Acme
        <XIcon className="size-3.5" />
      </div>
      <div className="flex flex-col gap-2 p-3 text-sm">
        <span>Product</span>
        <span>Pricing</span>
        <span>Docs</span>
      </div>
    </Window>
  ),
  prose: (
    <div className="flex w-48 flex-col gap-2 text-sm">
      <p className="text-lg leading-6">Morning light</p>
      <p className="leading-relaxed text-muted-foreground">
        The first wash sets the sky. Everything else follows it.
      </p>
    </div>
  ),
  "share-button": (
    <Button variant="outline">
      <ShareIcon data-icon="inline-start" />
      Share
    </Button>
  ),
  "site-header": (
    <Window className="text-xs">
      <div className="flex h-9 items-center gap-3 border-b px-3">
        Acme
        <span className="text-muted-foreground">Docs</span>
        <span className="text-muted-foreground">Blog</span>
        <MenuIcon className="ms-auto size-3.5" />
      </div>
      <Lines widths={["w-1/2", "w-full", "w-3/4"]} className="p-3" />
    </Window>
  ),
  "skip-link": (
    <Window>
      <span className="absolute start-2 top-2 rounded-md bg-popover px-2.5 py-1.5 text-xs shadow-(--elevation-popup) ring-3 ring-ring/50">
        Skip to content
      </span>
      <Lines widths={["w-1/2", "w-full", "w-3/4"]} className="p-3 pt-14" />
    </Window>
  ),
  "theme-toggle": (
    <div className="flex rounded-lg bg-foreground/5 p-0.5 [&_svg]:size-4">
      <span className="rounded-md bg-card px-2.5 py-1.5 shadow-(--elevation-control)">
        <SunIcon />
      </span>
      <span className="px-2.5 py-1.5 text-muted-foreground">
        <MoonIcon />
      </span>
      <span className="px-2.5 py-1.5 text-muted-foreground">
        <MonitorIcon />
      </span>
    </div>
  ),
  "themed-image": (
    <div className="flex h-28 w-48 overflow-hidden rounded-lg">
      <div className="w-1/2">
        <Photo name="sky-light-small.webp" />
      </div>
      <div className="w-1/2">
        <Photo name="valley-dark-small.webp" />
      </div>
    </div>
  ),
  video: (
    <div className="relative h-28 w-48 overflow-hidden rounded-lg">
      <Photo name="clouds-poster.jpg" />
      <span className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-white/90 text-black">
        <PlayIcon className="size-4 fill-current" />
      </span>
    </div>
  ),

  // AI
  "code-block": (
    <Face className="w-52 font-mono text-xs">
      <div className="flex items-center justify-between border-b px-3 py-2 text-muted-foreground">
        app.tsx
        <CopyIcon className="size-3.5" />
      </div>
      <pre className="p-3 font-mono leading-relaxed">
        {'import { Button }\n  from "./ui"'}
      </pre>
    </Face>
  ),
  conversation: (
    <Window className="p-3">
      <div className="flex justify-end">
        <Lines widths={["w-16"]} className="rounded-xl bg-muted p-2.5" />
      </div>
      <Lines widths={["w-3/4", "w-full", "w-1/2"]} className="mt-3" />
      <span className="absolute inset-x-0 bottom-2 mx-auto flex size-6 items-center justify-center rounded-full bg-popover shadow-(--elevation-popup)">
        <ArrowUpIcon className="size-3.5 rotate-180" />
      </span>
    </Window>
  ),
  markdown: (
    <div className="flex w-48 flex-col gap-1.5 text-sm">
      <p className="text-base">Next steps</p>
      <ul className="list-disc ps-5 text-muted-foreground marker:text-muted-foreground">
        <li>Read the brief</li>
        <li>
          Run <code className="font-mono text-xs text-foreground">build</code>
        </li>
      </ul>
    </div>
  ),
  message: (
    <div className="flex w-52 flex-col gap-3 text-sm">
      <span className="ms-auto rounded-xl bg-card px-3 py-1.5 shadow-(--elevation-control)">
        What do I owe?
      </span>
      <span>Two invoices, $96 in all.</span>
    </div>
  ),
  "prompt-input": (
    <div className="w-52">
      <PromptInput />
    </div>
  ),
}
