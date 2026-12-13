"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowDownToLineIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronRightIcon,
  CodeXmlIcon,
  PlayIcon,
  SquareIcon,
  TerminalIcon,
} from "lucide-react"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

const runtime = `type Tool = (text: string) => string
type Router = (text: string) => Tool

export function agent(route: Router) {
  return function run(input: string) {
    const text = input.trim()
    if (!text) throw new Error("Empty input")
    const tool = route(text)
    return { tool: tool.name, result: tool(text) }
  }
}`
const tools = `function page(text: string) {
  return "Escalated · " + text
}

function queue(text: string) {
  return "Queued · " + text
}`
const usage = String.raw`const triage = agent(text =>
  /\burgent\b/i.test(text) ? page : queue
)

console.log(triage("Urgent payment failure"))`
const source = [runtime, tools, usage].join("\n\n") + "\n"
const pages = [
  {
    id: "start",
    group: "Getting started",
    title: "Your first agent",
    description:
      "Route a support request to one of two tools. This agent runs locally, so you can inspect every decision without a model key.",
    heading: "Define the tools",
    body: "Each tool returns a string. Its function name tells you which tool ran.",
    code: tools,
    second: "Choose a route",
    detail:
      "The router sends requests with the word “urgent” to page and the rest to queue.",
    example: usage,
  },
  {
    id: "setup",
    group: "Getting started",
    title: "Installation",
    description:
      "Relay lives in one TypeScript file. Download the example and run it with Bun in the folder where you saved it.",
    heading: "Run locally",
    body: "The download includes the runtime, both tools and one request. No dependency install is necessary.",
    code: "bun relay.ts",
    second: "Inspect the return value",
    detail:
      "The example logs the selected tool and its result. Replace the final string with your own request and run it again.",
    example: `{ tool: "page",
  result: "Escalated · Urgent payment failure" }`,
  },
  {
    id: "agents",
    group: "Core concepts",
    title: "Agents",
    description:
      "An agent binds a routing decision to a set of tools. Calling it starts one independent run.",
    heading: "Create an agent",
    body: "Pass a function that returns a tool. The simplest agent uses the same tool every time.",
    code: `const archive = agent(() => queue)

archive("Update the release notes")`,
    second: "Separate inputs",
    detail:
      "Runs share the router, but each one receives its own trimmed input. The example keeps no message history.",
    example: `const first = archive("Ticket 1")
const next = archive("Ticket 2")`,
  },
  {
    id: "tools",
    group: "Core concepts",
    title: "Tools",
    description:
      "Give a tool one job. The local runtime accepts a synchronous function from text to text.",
    heading: "Write a tool",
    body: "Use the Tool type to check the function signature. A named function gives the result a useful label.",
    code: `const summarize: Tool = function summarize(text) {
  return text.slice(0, 80)
}`,
    second: "Test it in isolation",
    detail:
      "Keep real side effects behind your own permission checks. The sample tools only return strings.",
    example: `const result = summarize("New support ticket")
console.assert(result === "New support ticket")`,
  },
  {
    id: "routing",
    group: "Core concepts",
    title: "Routing",
    description:
      "The router receives a trimmed string and returns the function that should handle it.",
    heading: "Match a word",
    body: "Word boundaries prevent a partial match. The i flag also matches uppercase input.",
    code: usage,
    second: "Check both paths",
    detail:
      "The router is deterministic. Give each path a test before replacing it with a model decision.",
    example: `console.assert(triage("URGENT").tool === "page")
console.assert(triage("Refund").tool === "queue")`,
  },
  {
    id: "errors",
    group: "Guides",
    title: "Handling errors",
    description:
      "An empty request fails before dispatch. Errors raised by the router or a tool propagate to the caller.",
    heading: "Catch a failed run",
    body: "Keep the original input available so the user can correct it. A rejected input has no tool result.",
    code: `try {
  triage(" ")
} catch (error) {
  console.error(error)
}`,
    second: "Retry explicitly",
    detail:
      "Check the revised input before starting another run. A tool with side effects may need a unique request ID.",
    example: `const revised = "Refund for order 24"
if (revised.trim()) triage(revised)`,
  },
  {
    id: "api",
    group: "Reference",
    title: "Runtime API",
    description:
      "The complete runtime exports one function. Read the source or copy it into your own project.",
    heading: "agent(route)",
    body: "Accepts a Router and returns a run function. Tool and Router are local type aliases.",
    code: runtime,
    second: "run(input)",
    detail:
      "The return object contains the function name and output string. Minifiers can change function names, so use an explicit ID for durable records.",
    example: `type Result = {
  tool: string
  result: string
}`,
  },
]

// A small grammar for the fixed TypeScript samples. The CodeBlock keeps
// the plain text as the copy source, including its original line endings.
function Sample({ code }: { code: string }) {
  const lines = code.split("\n")
  return (
    <CodeBlockContent wrap lineNumbers>
      {lines.map((line, i) => (
        <span data-line="" key={i}>
          {line
            .split(
              /("[^"]*"|\b(?:function|return|if|const|export|type|throw|new|try|catch)\b|\bstring\b)/g
            )
            .map((word, n) =>
              n % 2 ? (
                <span
                  key={n}
                  className={
                    word.startsWith('"')
                      ? "text-success"
                      : word === "string"
                        ? "text-muted-foreground"
                        : "text-info"
                  }
                >
                  {word}
                </span>
              ) : (
                word
              )
            )}
          {i !== lines.length - 1 ? "\n" : null}
        </span>
      ))}
    </CodeBlockContent>
  )
}

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify)
  return () => window.removeEventListener("hashchange", notify)
}

function Playground() {
  const [input, write] = React.useState("Urgent payment failure")
  // Adopt an early edit or a selection made before the first keystroke.
  const messageId = React.useId()
  const message = React.useRef<HTMLTextAreaElement>(null)
  const [earlyMessage] = React.useState(() => {
    if (typeof document === "undefined") return null
    const field = document.getElementById(messageId)
    if (!(field instanceof HTMLTextAreaElement)) return null
    if (field.value === field.defaultValue && field !== document.activeElement)
      return null
    return {
      value: field.value,
      start: field.selectionStart,
      end: field.selectionEnd,
      direction: field.selectionDirection,
    }
  })
  React.useLayoutEffect(() => {
    const field = message.current
    if (!field) return
    // A keystroke may have landed between the render and this effect.
    if (field.value !== field.defaultValue) {
      write(field.value)
      return
    }
    if (!earlyMessage) return
    const { value, start, end, direction } = earlyMessage
    if (field.value !== value) field.value = value
    write(value)
    if (document.activeElement === field)
      field.setSelectionRange(start, end, direction)
  }, [earlyMessage])
  const [text, run] = React.useState("")
  const [phase, progress] = React.useState(0)
  const [stopped, setStopped] = React.useState(false)
  const stale = phase === 3 && input.trim() !== text
  const [view, setView] = React.useState("Trace")
  const busy = !stopped && (phase === 1 || phase === 2)
  const urgent = /\burgent\b/i.test(text)
  const tool = urgent ? "page" : "queue"
  const result = (urgent ? "Escalated · " : "Queued · ") + text
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => progress(phase + 1), 350)
    return () => clearTimeout(timer)
  }, [phase, busy])
  return (
    <aside
      className="min-w-0 border-t p-4 sm:p-5 lg:border-t-0"
      aria-label="Playground"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2">
          <TerminalIcon className="size-4" />
          Playground
        </h2>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-success" />
          Local
        </span>
      </div>
      <form
        className="my-5 grid gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (busy) {
            setStopped(true)
            return
          }
          setStopped(false)
          run(input.trim())
          progress(1)
          setView("Trace")
        }}
      >
        <label className="grid gap-2 text-xs text-muted-foreground">
          Message
          <Textarea
            id={messageId}
            ref={message}
            rows={3}
            maxLength={500}
            value={input}
            onValueChange={write}
            disabled={busy}
          />
        </label>
        <Button type="submit" disabled={!input.trim()}>
          {busy ? (
            <>
              <SquareIcon data-icon="inline-start" />
              Stop run
            </>
          ) : (
            <>
              <PlayIcon data-icon="inline-start" />
              Run agent
            </>
          )}
        </Button>
      </form>
      <SegmentedControl
        aria-label="Run details"
        size="sm"
        value={view}
        onValueChange={(v) => v && setView(v)}
      >
        <SegmentedControlItem value="Trace">Trace</SegmentedControlItem>
        <SegmentedControlItem value="Output">Output</SegmentedControlItem>
      </SegmentedControl>
      <AutoHeight>
        {view === "Trace" ? (
          <ol className="mt-5">
            {["Read message", "Route request", "Call tool"].map((label, i) => (
              <li key={label} className="flex min-h-16 items-start gap-3">
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={
                      phase > i
                        ? "flex size-5 items-center justify-center rounded-full bg-success/10 text-success"
                        : "flex size-5 items-center justify-center rounded-full border text-xs text-muted-foreground"
                    }
                  >
                    {phase > i ? <CheckIcon className="size-3" /> : i + 1}
                  </span>
                  {i < 2 && <span className="h-9 border-s" />}
                </div>
                <div>
                  {label}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {phase <= i
                      ? stopped
                        ? "Not run"
                        : busy && phase === i
                          ? "Running…"
                          : "Waiting"
                      : i === 0
                        ? text.length + " characters"
                        : i === 1
                          ? tool
                          : "Returned a string"}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-4">
            {phase === 3 ? (
              <CodeBlock
                filename={stale ? "Previous run" : "Output"}
                code={JSON.stringify({ tool, result }, null, 2)}
                language="json"
              >
                <CodeBlockHeader />
                <CodeBlockContent wrap />
              </CodeBlock>
            ) : (
              <p className="text-muted-foreground">
                {busy
                  ? "Waiting for the tool…"
                  : "Finish a run to inspect its output."}
              </p>
            )}
          </div>
        )}
        <div
          role="status"
          className="mt-3 border-t pt-3 text-xs leading-relaxed wrap-anywhere"
        >
          {stopped
            ? "Run stopped. Edit the message or run it again."
            : stale
              ? "Message changed. Run again to update the output."
              : busy
                ? "Running…"
                : phase === 3
                  ? result
                  : "Run the example to see each step. No messages are sent."}
        </div>
      </AutoHeight>
    </aside>
  )
}

export default function Docs() {
  const [browsing, browse] = React.useState(false)
  const playground = React.useRef<HTMLDivElement>(null)
  const [query, search] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = input.current
    if (field?.value) search(field.value)
  }, [])
  const hash = React.useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => ""
  )
  const page = pages.find((p) => p.id === hash) ?? pages[0]
  const index = pages.indexOf(page)
  const viewport = React.useRef<HTMLDivElement>(null)
  const column = React.useRef<HTMLDivElement>(null)
  const title = React.useRef<HTMLHeadingElement>(null)
  const positions = React.useRef(new Map<string, number>())
  const previous = React.useRef(page.id)
  React.useLayoutEffect(() => {
    if (previous.current === page.id) return
    previous.current = page.id
    const pane = matchMedia("(min-width: 64rem)").matches
      ? column.current
      : viewport.current
    if (!pane) return
    // Keep the reader's place in each chapter without scrolling the playground.
    pane.scrollTop = positions.current.get(page.id) ?? 0
    const target = pane.scrollTop ? column.current : title.current
    target?.focus({ preventScroll: true })
  }, [page.id])
  function remember(event: React.UIEvent<HTMLDivElement>) {
    positions.current.set(page.id, event.currentTarget.scrollTop)
  }
  function desktopSearch() {
    return matchMedia("(min-width: 48rem)").matches ? input.current : null
  }
  React.useEffect(() => {
    if (!browsing) return
    const desktop = matchMedia("(min-width: 48rem)")
    function moveSearch() {
      if (desktop.matches) browse(false)
    }
    moveSearch()
    desktop.addEventListener("change", moveSearch)
    return () => desktop.removeEventListener("change", moveSearch)
  }, [browsing])
  const matches = pages.filter((p) =>
    (p.title + " " + p.description)
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )
  React.useEffect(() => {
    function key(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.defaultPrevented ||
        event.isComposing ||
        (event.target instanceof HTMLElement &&
          event.target.isContentEditable) ||
        document.querySelector('[aria-modal="true"]') ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLInputElement
      )
        return
      event.preventDefault()
      if (matchMedia("(min-width: 48rem)").matches) input.current?.focus()
      else browse(true)
    }
    document.addEventListener("keydown", key)
    return () => document.removeEventListener("keydown", key)
  }, [])
  const chapters = (inDrawer = false) => (
    <nav aria-label="Chapters" className="min-w-0 p-4">
      <Input
        ref={inDrawer ? undefined : input}
        type="search"
        value={query}
        onValueChange={search}
        placeholder="Search docs  /"
        aria-keyshortcuts="/"
        aria-label="Search docs"
      />
      <AutoHeight>
        <div className="flex flex-col gap-1 py-1">
          {matches.map((item, i) => (
            <React.Fragment key={item.id}>
              {matches[i - 1]?.group !== item.group && (
                <h2 className="mt-5 mb-1 flex items-center gap-2 px-2 text-xs text-muted-foreground md:flex">
                  {item.id === "api" ? (
                    <CodeXmlIcon className="size-3.5" />
                  ) : (
                    <BookOpenIcon className="size-3.5" />
                  )}
                  {item.group}
                </h2>
              )}
              <a
                href={"#" + item.id}
                aria-current={item === page ? "page" : undefined}
                className="flex min-h-8 shrink-0 items-center rounded-md px-2 text-muted-foreground transition-colors outline-none hover:bg-muted focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground pointer-coarse:min-h-11"
                onClick={() => {
                  search("")
                  browse(false)
                }}
              >
                {item.title}
              </a>
            </React.Fragment>
          ))}
          {!matches.length && (
            <div className="flex flex-wrap items-center gap-3 py-3">
              <span role="status">No chapters found.</span>
              <Button
                variant="outline"
                size="sm"
                onClick={(event) => {
                  event.currentTarget
                    .closest("nav")
                    ?.querySelector("input")
                    ?.focus()
                  search("")
                }}
              >
                Clear search
              </Button>
            </div>
          )}
        </div>
      </AutoHeight>
    </nav>
  )
  return (
    <div className="mx-auto flex min-h-0 w-full max-w-screen-2xl flex-1 flex-col text-sm">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-5 py-4 [@media(height<42rem)]:py-2">
        <div className="flex items-center gap-2 text-lg tracking-tight">
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M2 18 9 5h5L7 18H2Zm10 3L19 8h5l-7 13h-5Z" />
          </svg>{" "}
          Relay <span className="text-muted-foreground">/</span>{" "}
          <span className="text-sm">Docs</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs text-muted-foreground sm:inline">
            TypeScript · Local runtime
          </span>
          <Button
            size="sm"
            variant="outline"
            render={
              <a
                download="relay.ts"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(source)
                }
              />
            }
          >
            <ArrowDownToLineIcon data-icon="inline-start" />
            relay.ts
          </Button>
        </div>
      </header>
      <div
        ref={viewport}
        onScroll={remember}
        className="relative grid min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid-cols-12 lg:grid-rows-1 lg:overflow-visible"
      >
        <div className="hidden border-e md:col-span-3 md:block lg:overflow-y-auto lg:overscroll-contain xl:col-span-2">
          {chapters()}
        </div>
        <div className="flex items-center justify-between gap-3 border-b px-4 py-3 md:hidden">
          <Drawer
            driver="pointer"
            open={browsing}
            onOpenChange={browse}
            onOpenChangeComplete={(open) => {
              // With reduced motion the SDK can finish before it releases
              // the inert background and returns focus to the hidden trigger.
              if (!open && matchMedia("(min-width: 48rem)").matches)
                queueMicrotask(() =>
                  desktopSearch()?.focus({ preventScroll: true })
                )
            }}
          >
            <DrawerTrigger
              data-lab-press="drawer"
              render={<Button size="sm" variant="outline" />}
            >
              <BookOpenIcon data-icon="inline-start" />
              Chapters
            </DrawerTrigger>
            <DrawerContent
              className="h-dvh"
              showCloseButton
              finalFocus={desktopSearch}
              initialFocus="content"
            >
              <DrawerHeader>
                <DrawerTitle>Chapters</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>
                <div className="-mx-4">{chapters(true)}</div>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              playground.current?.focus({ preventScroll: true })
              playground.current?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }}
          >
            <TerminalIcon data-icon="inline-start" />
            Playground
          </Button>
        </div>
        <div
          ref={column}
          onScroll={remember}
          role="region"
          aria-label="Chapter"
          tabIndex={0}
          className="min-w-0 outline-none focus-visible:inset-ring-3 focus-visible:inset-ring-ring/50 md:col-span-9 lg:col-span-6 lg:overflow-y-auto lg:overscroll-contain xl:col-span-7"
        >
          <article
            key={page.id}
            className="mx-auto max-w-2xl px-5 py-5 sm:px-8"
          >
            <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              {page.group}
              <ChevronRightIcon className="size-3 rtl:rotate-180" />
              {page.title}
              <div className="ms-auto">
                <CopyButton
                  label="Copy chapter link"
                  value={() =>
                    location.origin + location.pathname + "#" + page.id
                  }
                />
              </div>
            </div>
            <AutoHeight>
              <h1
                ref={title}
                tabIndex={-1}
                className="scroll-mt-15 text-3xl tracking-tight text-balance"
              >
                {page.title}
              </h1>
              <p className="mt-2 text-base leading-relaxed text-pretty text-muted-foreground">
                {page.description}
              </p>
              <h2 className="mt-5 text-lg tracking-tight">{page.heading}</h2>
              <p className="mt-1.5 mb-3 leading-relaxed">{page.body}</p>
              <CodeBlock
                code={page.code}
                filename={page.id === "setup" ? "Terminal" : "relay.ts"}
              >
                <CodeBlockHeader />
                <Sample code={page.code} />
              </CodeBlock>
              <h2 className="mt-5 text-lg tracking-tight">{page.second}</h2>
              <p className="mt-1.5 mb-3 leading-relaxed">{page.detail}</p>
              <CodeBlock
                code={page.example}
                filename={page.id === "setup" ? "Output" : "example.ts"}
              >
                <CodeBlockHeader />
                <Sample code={page.example} />
              </CodeBlock>
            </AutoHeight>
            <nav
              aria-label="Chapter navigation"
              className="mt-4 flex flex-wrap justify-between gap-2 border-t pt-3"
            >
              {index > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  render={<a href={"#" + pages[index - 1].id} />}
                >
                  <ArrowLeftIcon
                    data-icon="inline-start"
                    className="rtl:rotate-180"
                  />
                  {pages[index - 1].title}
                </Button>
              )}
              {index < pages.length - 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="ms-auto"
                  render={<a href={"#" + pages[index + 1].id} />}
                >
                  {pages[index + 1].title}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                  />
                </Button>
              )}
            </nav>
          </article>
        </div>
        <div
          tabIndex={-1}
          ref={playground}
          className="relative min-w-0 outline-none md:col-span-9 md:col-start-4 lg:col-span-3 lg:col-start-auto lg:overflow-y-auto lg:overscroll-contain lg:border-s"
        >
          <Playground />
        </div>
      </div>
    </div>
  )
}
