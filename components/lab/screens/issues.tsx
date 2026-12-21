"use client"

import * as React from "react"
import {
  ArrowDownToLineIcon,
  BotIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleFadingArrowUpIcon,
  CircleIcon,
  CommandIcon,
  CopyPlusIcon,
  EllipsisIcon,
  Layers3Icon,
  ListFilterIcon,
  PencilIcon,
  PlusIcon,
  SendIcon,
  SignalHighIcon,
  SignalLowIcon,
  SignalMediumIcon,
  Trash2Icon,
} from "lucide-react"
import { ThemedImage } from "@/components/ui/themed-image"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { ToastRegion, createToaster } from "@/components/ui/toast"

const states = ["Backlog", "Ready", "In progress", "In review", "Done"]
const agents = ["Codex", "Claude", "Cursor", "Unassigned"]
const priorities = ["High", "Medium", "Low"]
const glyphs = [
  CircleDashedIcon,
  CircleIcon,
  CircleFadingArrowUpIcon,
  CircleDotIcon,
  CircleCheckIcon,
]
const ink = [
  "text-muted-foreground",
  "text-muted-foreground",
  "text-warning",
  "text-info",
  "text-success",
]

function seed(
  id: number,
  title: string,
  agent: number,
  status: number,
  priority: number,
  body: string,
  ...checks: string[]
) {
  return {
    id: "BR-" + id,
    title,
    agent: agents[agent],
    status: states[status],
    priority: priorities[priority],
    body,
    checks: checks.map((text, i) => ({
      text,
      done: status === 4 || (status >= 2 && i === 0),
    })),
    log: ["Created issue", "Moved to " + states[status]],
    note: "",
  }
}
const initial = [
  seed(
    218,
    "Preserve drafts across retries",
    0,
    2,
    0,
    "Keep each draft attached to its conversation. A late response from an earlier request must never replace newer input.",
    "Reproduce a delayed failure",
    "Restore only the latest draft",
    "Cover switching threads mid-send"
  ),
  seed(
    217,
    "Trace tool calls in the inspector",
    1,
    3,
    0,
    "Connect each tool response to its original request in the run timeline.",
    "Show the call ID",
    "Open the matching result"
  ),
  seed(
    216,
    "Cache the registry index",
    2,
    1,
    1,
    "Reuse a fresh index across component lookups.",
    "Invalidate on a registry change",
    "Test a cold start"
  ),
  seed(
    215,
    "Reconcile duplicate events",
    0,
    2,
    1,
    "Deduplicate events received after a reconnect without reordering the log.",
    "Replay a recorded run",
    "Assert one row per unique ID"
  ),
  seed(
    214,
    "Keyboard shortcuts for the queue",
    3,
    1,
    2,
    "Give keyboard users a direct path to the active issue.",
    "Check focus return",
    "Document the shortcut"
  ),
  seed(
    213,
    "Limit retries per run",
    1,
    3,
    0,
    "Stop retrying when the current task has exhausted its budget.",
    "Keep the original error",
    "Test the final attempt"
  ),
  seed(
    212,
    "Pin a trace to an issue",
    3,
    0,
    2,
    "Attach a trace link to a handoff so another agent can reproduce the work.",
    "Validate the URL",
    "Verify it survives export"
  ),
  seed(
    211,
    "Improve the empty history view",
    2,
    0,
    2,
    "Explain where runs will appear before the first tool call.",
    "Add a short example"
  ),
  seed(
    210,
    "Mask private fields in exports",
    0,
    4,
    0,
    "Omit private fields before writing the JSON snapshot.",
    "Inspect a fixture",
    "Run the export test"
  ),
  seed(
    209,
    "Document local fixtures",
    1,
    4,
    1,
    "Show how to run the test pipeline without network access.",
    "Add an offline example"
  ),
]
type Issue = (typeof initial)[number]

function Choice({
  name,
  value,
  options,
  change,
}: {
  name: string
  value: string
  options: string[]
  change: (v: string) => void
}) {
  return (
    <Select
      value={value}
      onValueChange={(v) => {
        if (v) change(v)
      }}
      items={options.map((value) => ({ value, label: value }))}
    >
      <SelectTrigger size="sm" aria-label={name} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((item) => (
          <SelectItem key={item} value={item}>
            {item}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function IssueForm({
  issue,
  save,
  open,
  setOpen,
}: {
  issue?: Issue
  open: boolean
  setOpen: (open: boolean) => void
  save: (patch: Pick<Issue, "title" | "body" | "checks">) => void
}) {
  const title = issue ? "Edit issue" : "New issue"
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          issue ? (
            <Button variant="ghost" size="icon-sm" aria-label={title} />
          ) : (
            <Button size="sm" />
          )
        }
      >
        {issue ? (
          <PencilIcon />
        ) : (
          <>
            <PlusIcon data-icon="inline-start" />
            New issue
          </>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form
            id="issue-form"
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              const read = (name: string) => String(data.get(name) ?? "").trim()
              if (!read("summary")) return
              const checks = read("checks")
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
                .map((text) => ({
                  text,
                  done:
                    issue?.checks.some((c) => c.text === text && c.done) ??
                    false,
                }))
              save({ title: read("summary"), body: read("body"), checks })
              setOpen(false)
            }}
          >
            <label className="grid gap-2 text-sm">
              Title
              <Input
                name="summary"
                defaultValue={issue?.title}
                placeholder="Describe the change"
                required
                pattern=".*\S.*"
              />
            </label>
            <label className="grid gap-2 text-sm">
              Agent brief
              <Textarea
                name="body"
                defaultValue={issue?.body}
                placeholder="Context, constraints and files to inspect"
              />
            </label>
            <label className="grid gap-2 text-sm">
              Acceptance criteria
              <Textarea
                name="checks"
                defaultValue={issue?.checks.map((c) => c.text).join("\n")}
                placeholder="One check per line"
              />
            </label>
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button type="submit" form="issue-form">
            {issue ? "Save changes" : "Create issue"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** The rows and panel while issues load, at the size of the real ones. */
function Loading() {
  return (
    <div aria-hidden className="divide-y">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="flex min-h-14 items-center gap-3 px-4 py-2">
          <Skeleton className="size-4" />
          <div className="grid flex-1 gap-2">
            <Skeleton className={i % 2 ? "h-3 w-1/2" : "h-3 w-2/3"} />
            <Skeleton className="h-2.5 w-24" />
          </div>
          <Skeleton className="hidden h-3 w-20 sm:block" />
        </div>
      ))}
    </div>
  )
}

function handoff(issue: Issue) {
  return [
    "# " + issue.id + " · " + issue.title,
    issue.status + " / " + issue.priority + " / " + issue.agent,
    issue.body,
    ...issue.checks.map((c) => (c.done ? "[x] " : "[ ] ") + c.text),
    ...issue.log,
  ].join("\n")
}

function AgentIcon({ name }: { name: string }) {
  const art = ["tower", "sun", "bird"][agents.indexOf(name)]
  if (!art)
    return <BotIcon className="size-4 text-muted-foreground" aria-hidden />
  const path = "/lab/art/avatar-" + art + ".jpg"
  return (
    // Not a span: the collapsed sidebar fades those out as labels.
    <i className="block size-4 shrink-0 overflow-hidden rounded-full">
      <ThemedImage
        light={path}
        dark={path}
        width={16}
        height={16}
        alt=""
        outline={false}
        className="size-full object-cover"
      />
    </i>
  )
}

function Glyph({ value }: { value: string }) {
  const i = states.indexOf(value)
  const Icon = glyphs[i]
  return <Icon className={"size-4 shrink-0 " + ink[i]} aria-hidden />
}

function Status({ value }: { value: string }) {
  return (
    <span title={value}>
      <Glyph value={value} />
      <span className="sr-only">{value}</span>
    </span>
  )
}

/** Pass your own `data`, and `status` while it loads or when it fails. */
export default function Issues({
  data: source = initial,
  status: load = "ready",
  onRetry,
}: {
  data?: Issue[]
  status?: "ready" | "loading" | "error"
  onRetry?: () => void
}) {
  const [query, search] = React.useState("")
  const [issues, setIssues] = React.useState(source)
  const [creating, create] = React.useState(false)
  const [editing, edit] = React.useState(false)
  const [commands, setCommands] = React.useState(false)
  const commandInput = React.useRef<HTMLInputElement>(null)
  // A queue of its own, so leaving the screen takes its messages along.
  const [toast] = React.useState(() => createToaster())
  React.useEffect(() => () => toast.dismiss(), [toast])
  const handoffInput = React.useRef<HTMLInputElement>(null)
  const searchBox = React.useRef<HTMLInputElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = searchBox.current
    if (field?.value) search(field.value)
    const note = handoffInput.current?.value
    if (note) setIssues((list) => list.map((i, n) => (n ? i : { ...i, note })))
  }, [])
  const [inspecting, inspect] = React.useState(false)
  const [id, pick] = React.useState(source[0]?.id)
  const [status, filter] = React.useState("All issues")
  const [owner, assign] = React.useState("All agents")
  const [order, sort] = React.useState("Newest")
  const selected = issues.find((i) => i.id === id)
  const rows = issues.filter(
    (i) =>
      (owner === "All agents" || owner === i.agent) &&
      (status === "All issues" || status === i.status) &&
      [i.id, i.title, i.body, i.agent]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  if (order === "Priority")
    rows.sort(
      (a, b) => priorities.indexOf(a.priority) - priorities.indexOf(b.priority)
    )
  const current = inspecting
    ? selected
    : (rows.find((i) => i === selected) ?? rows[0])
  const queue = React.useRef<HTMLDivElement>(null)
  const panel = React.useRef<HTMLElement>(null)
  const offsets = React.useRef(new Map<string, number>())
  const activeId = current?.id
  function returnTarget() {
    return document.getElementById("row-" + id) ?? searchBox.current
  }
  React.useEffect(() => {
    if (!inspecting) return
    const desktop = matchMedia("(min-width: 48rem)")
    function showInspector() {
      if (desktop.matches) inspect(false)
    }
    showInspector()
    desktop.addEventListener("change", showInspector)
    return () => desktop.removeEventListener("change", showInspector)
  }, [inspecting])
  React.useLayoutEffect(() => {
    if (!activeId || !panel.current?.clientHeight) return
    panel.current.scrollTop = offsets.current.get(activeId) ?? 0
  }, [activeId])
  const previousOrder = React.useRef(order)
  React.useLayoutEffect(() => {
    if (previousOrder.current === order) return
    previousOrder.current = order
    document.getElementById("row-" + id)?.scrollIntoView({ block: "nearest" })
  }, [id, order])
  function reset() {
    filter("All issues")
    assign("All agents")
    search("")
  }
  function update(patch: Partial<Issue>, event?: string) {
    setIssues((data) =>
      data.map((i) =>
        i.id === activeId
          ? { ...i, ...patch, log: event ? [...i.log, event] : i.log }
          : i
      )
    )
  }
  function patch(id: string, next: Partial<Issue>, event: string) {
    setIssues((list) =>
      list.map((i) =>
        i.id === id ? { ...i, ...next, log: [...i.log, event] } : i
      )
    )
  }
  // From a menu the change can happen out of sight, so say it and offer Undo.
  function move(issue: Issue, key: "status" | "agent", value: string) {
    if (issue[key] === value) return
    const event = (key === "status" ? "moved to " : "assigned to ") + value
    const line = event[0].toUpperCase() + event.slice(1)
    patch(issue.id, { [key]: value }, line)
    toast(issue.id + " " + event, {
      action: {
        label: "Undo",
        onAction: () =>
          patch(issue.id, { [key]: issue[key] }, "Undid “" + line + "”"),
      },
    })
  }
  function remove(issue: Issue) {
    const at = issues.indexOf(issue)
    const row = rows.indexOf(issue)
    const next = rows[row + 1] ?? rows[row - 1]
    setIssues((list) => list.filter((i) => i.id !== issue.id))
    if (issue === current) pick(next?.id)
    inspect(false)
    toast("Deleted " + issue.id, {
      action: {
        label: "Undo",
        onAction: () => {
          setIssues((list) => [...list.slice(0, at), issue, ...list.slice(at)])
          pick(issue.id)
        },
      },
    })
    // The row the menu opened from is gone, so focus takes its neighbour.
    setTimeout(() =>
      (next
        ? document.getElementById("row-" + next.id)
        : searchBox.current
      )?.focus()
    )
  }
  function add(issue: Issue) {
    if (queue.current) queue.current.scrollTop = 0
    setIssues([issue, ...issues])
    reset()
    sort("Newest")
    open(issue)
  }
  const nextId = Math.max(208, ...issues.map((i) => Number(i.id.slice(3)))) + 1
  function run(command: string) {
    setCommands(false)
    const [kind, value] = command.split(":")
    if (kind === "new") create(true)
    else if (kind === "clear") reset()
    else if (kind === "issue") {
      const issue = issues.find((i) => i.id === value)
      if (!issue) return
      if (!rows.includes(issue)) reset()
      open(issue)
    } else if (current) move(current, kind as "status" | "agent", value)
  }
  function open(issue: Issue) {
    pick(issue.id)
    if (!matchMedia("(min-width: 48rem)").matches) inspect(true)
  }
  const completed = current?.checks.filter((c) => c.done).length
  const data = rows.map(
    ({ id, title, body, status, agent, priority, checks, log }) => ({
      id,
      title,
      body,
      status,
      agent,
      priority,
      checks,
      log,
    })
  )
  const details = (
    <AutoHeight key={activeId}>
      {current && (
        <div className="grid min-w-0 gap-5 p-5">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {current.id}
              </span>
              <div className="flex items-center gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="More actions"
                      />
                    }
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() =>
                        add({
                          ...current,
                          id: "BR-" + nextId,
                          log: ["Duplicated from " + current.id],
                          note: "",
                        })
                      }
                    >
                      <CopyPlusIcon />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => remove(current)}
                    >
                      <Trash2Icon />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <IssueForm
                  key={current.id}
                  issue={current}
                  open={editing}
                  setOpen={edit}
                  save={(patch) => update(patch, "Updated brief")}
                />
                <CopyButton
                  variant="outline"
                  showStatus
                  value={handoff(current)}
                >
                  Copy brief
                </CopyButton>
              </div>
            </div>
            <h2 className="text-lg tracking-tight text-balance wrap-anywhere">
              {current.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-muted-foreground">
              {current.body}
            </p>
          </div>
          <div className="grid gap-3 border-y py-4">
            {(["status", "agent", "priority"] as const).map((key, i) => (
              <div
                key={key}
                className="flex items-center justify-between gap-3"
              >
                <span className="capitalize">{key}</span>
                <div className="w-36">
                  <Choice
                    name={"Issue " + key}
                    value={current[key]}
                    options={[states, agents, priorities][i]}
                    change={(value) =>
                      update(
                        { [key]: value },
                        ["Moved to ", "Assigned to ", "Priority changed to "][
                          i
                        ] + value
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          {current.checks.length > 0 && (
            <div>
              <h3 className="flex items-center justify-between">
                Acceptance criteria
                <span className="text-xs text-muted-foreground tabular-nums">
                  {completed} / {current.checks.length}
                </span>
              </h3>
              <div aria-hidden="true" className="mt-2 flex gap-1">
                {current.checks.map((check, i) => (
                  <span
                    key={i}
                    className={
                      check.done
                        ? "h-1 flex-1 rounded-full bg-brand transition-colors duration-(--duration-state)"
                        : "h-1 flex-1 rounded-full bg-accent transition-colors duration-(--duration-state)"
                    }
                  />
                ))}
              </div>
              <div className="mt-2">
                {current.checks.map((check, i) => (
                  <label
                    key={current.id + i}
                    className="flex min-h-8 cursor-pointer items-center gap-3 py-1 pointer-coarse:min-h-11"
                  >
                    <Checkbox
                      checked={check.done}
                      onCheckedChange={(done) =>
                        update(
                          {
                            checks: current.checks.map((c) =>
                              c === check ? { ...c, done: done === true } : c
                            ),
                          },
                          (done ? "Checked “" : "Reopened “") + check.text + "”"
                        )
                      }
                    />
                    <span
                      className={
                        check.done
                          ? "min-w-0 wrap-anywhere text-muted-foreground line-through"
                          : "min-w-0 wrap-anywhere"
                      }
                    >
                      {check.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <div className="border-t pt-4">
            <h3>Activity</h3>
            <ol
              aria-label="Issue activity"
              aria-live="polite"
              aria-relevant="additions"
              className="my-3 grid gap-2 text-xs text-muted-foreground"
            >
              {current.log.map((line, i) => (
                <li className="flex items-baseline gap-3" key={i}>
                  <span className="font-mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="wrap-anywhere">{line}</span>
                </li>
              ))}
            </ol>
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                if (!current.note.trim()) return
                update({ note: "" }, current.note.trim())
                e.currentTarget.querySelector("input")?.focus()
              }}
            >
              <Input
                ref={handoffInput}
                value={current.note}
                aria-label="Handoff note"
                placeholder="Leave a handoff note…"
                enterKeyHint="send"
                onValueChange={(note) => update({ note })}
              />
              <Button
                size="icon"
                type="submit"
                aria-label="Add note"
                disabled={!current.note.trim()}
              >
                <SendIcon />
              </Button>
            </form>
          </div>
        </div>
      )}
    </AutoHeight>
  )
  const blank = load === "error" || (load === "ready" && !issues.length)
  return (
    // Below lg the two menus above the queue filter it, so there is no sheet.
    <SidebarProvider mobile={false} className="min-h-0 flex-1">
      <ToastRegion toaster={toast} side="top" align="center" />
      <Sidebar
        collapsible="icon"
        className="max-lg:hidden"
        render={<nav aria-label="Filter issues" />}
      >
        <SidebarHeader className="h-14 justify-center">
          <span className="flex items-center gap-2 overflow-hidden px-2 text-sm">
            <Layers3Icon className="size-4 shrink-0" />
            Relay
          </span>
        </SidebarHeader>
        <SidebarContent>
          {[
            ["Queue", ["All issues", ...states]],
            ["Agents", ["All agents", ...agents]],
          ].map(([group, options], i) => (
            <SidebarGroup key={String(group)}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarMenu>
                {(options as string[]).map((value, n) => {
                  const active = value === (i ? owner : status)
                  return (
                    <SidebarMenuItem key={value}>
                      <SidebarMenuButton
                        title={value}
                        isActive={active}
                        aria-current={active ? "true" : undefined}
                        onClick={() => (i ? assign(value) : filter(value))}
                      >
                        {i ? (
                          <AgentIcon name={value} />
                        ) : n ? (
                          <Glyph value={value} />
                        ) : (
                          <ListFilterIcon />
                        )}
                        <span>{value}</span>
                        {load === "ready" && (
                          <span className="ms-auto text-xs text-muted-foreground tabular-nums">
                            {
                              issues.filter(
                                (row) =>
                                  !n || value === (i ? row.agent : row.status)
                              ).length
                            }
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset render={<div className="text-sm" />} className="min-h-0">
        <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 [@media(height<42rem)]:py-2">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ms-2 max-lg:hidden" />
            <Layers3Icon className="size-5 lg:hidden" />
            <h1 className="text-base tracking-tight">Issues</h1>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={commands} onOpenChange={setCommands}>
              <DialogTrigger
                shortcut="mod+k"
                disabled={load !== "ready"}
                render={
                  <Button
                    size="icon-sm"
                    variant="outline"
                    aria-label="Commands"
                  />
                }
              >
                <CommandIcon />
              </DialogTrigger>
              <CommandDialogContent
                title="Commands"
                initialFocus={() => commandInput.current}
              >
                <Command filter="contains" onAction={run}>
                  <CommandInput
                    ref={commandInput}
                    aria-label="Search commands"
                    placeholder="Move, assign or find an issue"
                  />
                  <CommandEmpty>No matching commands.</CommandEmpty>
                  <CommandList>
                    {current && (
                      <CommandGroup>
                        <CommandGroupLabel>{current.id}</CommandGroupLabel>
                        {states
                          .filter((value) => value !== current.status)
                          .map((value) => (
                            <CommandItem
                              key={value}
                              value={"status:" + value}
                              label={"Move to " + value}
                            >
                              <Glyph value={value} />
                              <CommandItemText>Move to {value}</CommandItemText>
                            </CommandItem>
                          ))}
                        {agents
                          .filter((value) => value !== current.agent)
                          .map((value) => (
                            <CommandItem
                              key={value}
                              value={"agent:" + value}
                              label={"Assign to " + value}
                            >
                              <AgentIcon name={value} />
                              <CommandItemText>
                                Assign to {value}
                              </CommandItemText>
                            </CommandItem>
                          ))}
                      </CommandGroup>
                    )}
                    <CommandGroup>
                      <CommandGroupLabel>Queue</CommandGroupLabel>
                      <CommandItem value="new" label="New issue">
                        <PlusIcon />
                        <CommandItemText>New issue</CommandItemText>
                      </CommandItem>
                      <CommandItem value="clear" label="Show all issues">
                        <ListFilterIcon />
                        <CommandItemText>Show all issues</CommandItemText>
                      </CommandItem>
                    </CommandGroup>
                    <CommandGroup>
                      <CommandGroupLabel>Go to issue</CommandGroupLabel>
                      {issues.map((issue) => (
                        <CommandItem
                          key={issue.id}
                          value={"issue:" + issue.id}
                          label={issue.id + " " + issue.title}
                        >
                          <Glyph value={issue.status} />
                          <CommandItemText>{issue.title}</CommandItemText>
                          <CommandShortcut>{issue.id}</CommandShortcut>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </CommandDialogContent>
            </Dialog>
            <Button
              size="icon-sm"
              variant="outline"
              aria-label="Download filtered issues"
              disabled={load !== "ready" || !rows.length}
              render={
                <a
                  download="issues.json"
                  href={
                    "data:application/json;charset=utf-8," +
                    encodeURIComponent(JSON.stringify(data, null, 2))
                  }
                />
              }
            >
              <ArrowDownToLineIcon />
            </Button>
            <IssueForm
              open={creating}
              setOpen={create}
              save={(patch) =>
                add({
                  ...seed(nextId, patch.title, 3, 0, 1, patch.body),
                  ...patch,
                })
              }
            />
          </div>
        </header>
        <p role="status" className="sr-only">
          {load === "loading" ? "Loading issues" : ""}
        </p>
        {blank ? (
          <div className="p-4 sm:p-6">
            <Empty>
              <EmptyHeader>
                <EmptyTitle render={<h2 />}>
                  {load === "error" ? "Couldn’t load issues" : "No issues yet"}
                </EmptyTitle>
                <EmptyDescription>
                  {load === "error"
                    ? "Check your connection. Nothing you wrote was lost."
                    : "Write the first brief and hand it to an agent."}
                </EmptyDescription>
              </EmptyHeader>
              {load === "error" ? (
                onRetry && (
                  <EmptyContent>
                    <Button variant="outline" onClick={onRetry}>
                      Try again
                    </Button>
                  </EmptyContent>
                )
              ) : (
                <EmptyContent>
                  <Button onClick={() => create(true)}>
                    <PlusIcon data-icon="inline-start" />
                    Write an issue
                  </Button>
                </EmptyContent>
              )}
            </Empty>
          </div>
        ) : (
          <div className="grid min-h-0 min-w-0 flex-1 grid-rows-1 md:grid-cols-12">
            <div className="relative flex min-w-0 flex-col overflow-y-auto overscroll-contain md:col-span-7 md:border-e">
              <div className="grid shrink-0 grid-cols-2 items-center gap-3 border-b p-3 min-[400px]:grid-cols-3 sm:p-4 lg:flex">
                <Input
                  ref={searchBox}
                  type="search"
                  aria-label="Search issues"
                  value={query}
                  onValueChange={search}
                  placeholder="Search issues…"
                  className="col-span-full lg:flex-1"
                />
                <div className="lg:hidden">
                  <Choice
                    name="Filter status"
                    value={status}
                    options={["All issues", ...states]}
                    change={filter}
                  />
                </div>
                <div className="lg:hidden">
                  <Choice
                    name="Filter agent"
                    value={owner}
                    options={["All agents", ...agents]}
                    change={assign}
                  />
                </div>
                <div className="lg:w-32">
                  <Choice
                    name="Sort issues"
                    value={order}
                    options={["Newest", "Priority"]}
                    change={sort}
                  />
                </div>
                <span className="self-center text-end text-xs text-muted-foreground tabular-nums min-[400px]:hidden">
                  {rows.length} issues
                </span>
              </div>
              <div
                ref={queue}
                className="relative overscroll-contain [@media(height>=28rem)]:overflow-y-auto"
              >
                {load === "loading" ? (
                  <Loading />
                ) : (
                  <AutoHeight>
                    <div className="divide-y">
                      {rows.map((issue) => {
                        const Priority = [
                          SignalHighIcon,
                          SignalMediumIcon,
                          SignalLowIcon,
                        ][priorities.indexOf(issue.priority)]
                        return (
                          <ContextMenu key={issue.id}>
                            <ContextMenuTrigger
                              render={
                                <button
                                  type="button"
                                  id={"row-" + issue.id}
                                  aria-pressed={issue === current}
                                  onKeyDown={(event) => {
                                    if (
                                      event.altKey ||
                                      event.ctrlKey ||
                                      event.metaKey ||
                                      event.shiftKey
                                    )
                                      return
                                    const index = rows.indexOf(issue)
                                    const next =
                                      event.key === "ArrowDown"
                                        ? rows[index + 1]
                                        : event.key === "ArrowUp"
                                          ? rows[index - 1]
                                          : event.key === "Home"
                                            ? rows[0]
                                            : event.key === "End"
                                              ? rows.at(-1)
                                              : undefined
                                    if (!next) return
                                    event.preventDefault()
                                    document
                                      .getElementById("row-" + next.id)
                                      ?.focus()
                                    if (
                                      matchMedia("(min-width: 48rem)").matches
                                    )
                                      pick(next.id)
                                  }}
                                  onClick={() => open(issue)}
                                  className="flex min-h-14 w-full items-center gap-3 px-4 py-2 text-start transition-colors outline-none hover:bg-muted focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50 aria-pressed:bg-accent aria-pressed:inset-ring-1 aria-pressed:inset-ring-border"
                                />
                              }
                            >
                              <Status value={issue.status} />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate">
                                  {issue.title}
                                </span>
                                <span className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground">
                                  <span className="font-mono">{issue.id}</span>
                                  {issue.status}
                                  <span className="sm:hidden">
                                    {issue.agent}
                                  </span>
                                </span>
                              </span>
                              <span className="hidden w-26 items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                                <AgentIcon name={issue.agent} />
                                {issue.agent}
                              </span>
                              <Priority
                                className="size-4 shrink-0"
                                aria-label={issue.priority + " priority"}
                              />
                            </ContextMenuTrigger>
                            <ContextMenuContent>
                              {(
                                [
                                  ["status", "Move to", states],
                                  ["agent", "Assign to", agents],
                                ] as const
                              ).map(([key, label, options]) => (
                                <ContextMenuSub key={key}>
                                  <ContextMenuSubTrigger>
                                    {label}
                                  </ContextMenuSubTrigger>
                                  <ContextMenuSubContent>
                                    <ContextMenuRadioGroup
                                      value={issue[key]}
                                      onValueChange={(value) => {
                                        if (value) move(issue, key, value)
                                      }}
                                    >
                                      {options.map((value) => (
                                        <ContextMenuRadioItem
                                          key={value}
                                          value={value}
                                          closeOnSelect
                                        >
                                          {value}
                                        </ContextMenuRadioItem>
                                      ))}
                                    </ContextMenuRadioGroup>
                                  </ContextMenuSubContent>
                                </ContextMenuSub>
                              ))}
                              <ContextMenuSeparator />
                              <ContextMenuItem
                                variant="destructive"
                                onClick={() => remove(issue)}
                              >
                                Delete
                              </ContextMenuItem>
                            </ContextMenuContent>
                          </ContextMenu>
                        )
                      })}
                    </div>
                    {!current && (
                      <div className="flex flex-col items-center gap-3 p-8">
                        <p role="status">No issues match these filters.</p>
                        <Button
                          variant="outline"
                          onClick={() => {
                            reset()
                            searchBox.current?.focus()
                          }}
                        >
                          Clear filters
                        </Button>
                      </div>
                    )}
                  </AutoHeight>
                )}
                <p className="border-t px-4 py-3 text-xs text-muted-foreground">
                  Changes stay in this tab. Download the filtered queue as JSON.
                </p>
              </div>
            </div>
            <aside
              ref={panel}
              onScroll={(event) => {
                if (activeId && event.currentTarget.clientHeight)
                  offsets.current.set(activeId, event.currentTarget.scrollTop)
              }}
              aria-label="Issue details"
              className="relative hidden min-w-0 overflow-y-auto overscroll-contain md:col-span-5 md:block"
            >
              {load === "loading" ? (
                <div aria-hidden className="grid gap-4 p-5">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-16" />
                  <Skeleton className="h-32" />
                </div>
              ) : (
                details
              )}
            </aside>
            <Drawer
              driver="pointer"
              open={inspecting}
              onOpenChange={inspect}
              onOpenChangeComplete={(open) => {
                // Return after the inspector has released the inert queue.
                if (!open && matchMedia("(min-width: 48rem)").matches)
                  queueMicrotask(() =>
                    returnTarget()?.focus({ preventScroll: true })
                  )
              }}
            >
              <DrawerContent
                className="h-dvh"
                initialFocus="content"
                finalFocus={returnTarget}
                showCloseButton
              >
                <DrawerHeader>
                  <DrawerTitle>Issue details</DrawerTitle>
                </DrawerHeader>
                <DrawerBody>
                  <div className="-mx-4">{details}</div>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}
