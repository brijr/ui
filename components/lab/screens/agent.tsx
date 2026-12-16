"use client"

import * as React from "react"
import { ChevronDownIcon, FileCheckIcon, DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Conversation,
  ConversationContent,
  createConversationController,
} from "@/components/ui/conversation"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible"
import { ThemedImage } from "@/components/ui/themed-image"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Message,
  MessageContent,
  MessageHeader,
  MessagePending,
} from "@/components/ui/message"
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ui/prompt-input"

const notes = [
  {
    title: "Print specifications",
    file: "printing.md",
    text: "Tell the printer to run the lake and valley plates on uncoated stock. Leave a 12 mm margin on each side.",
  },
  {
    title: "Cover proof",
    file: "cover.md",
    text: "Use dusk.jpg for the cover. Run the fold through the sun. Send the proof to Noor by Friday.",
  },
  {
    title: "Edition size",
    file: "edition.md",
    text: "Reserve 20 copies of the first 200 for the contributors.",
  },
]

// A deterministic local tool. Replace the search with your own agent transport.
function search(prompt: string) {
  const words = (prompt.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(
    (word) =>
      word.length > 2 &&
      !["the", "and", "for", "use", "are", "can", "one", "our"].includes(word)
  )
  return notes.filter((note) =>
    words.some(
      (word) =>
        word === "all" ||
        (note.title + " " + note.text).toLowerCase().includes(word)
    )
  )
}

type Turn = { prompt: string; results: typeof notes | null; stopped?: boolean }
const start = "What do I need to send the printer for the Horizon Press cover?"

export default function Agent() {
  const [controller] = React.useState(createConversationController)
  const [turns, setTurns] = React.useState<Turn[]>([
    { prompt: start, results: search(start) },
  ])
  const [draft, setDraft] = React.useState("")
  const composer = React.useRef<HTMLTextAreaElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = composer.current
    if (field?.value) setDraft(field.value)
  }, [])
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const busy = turns.at(-1)?.results === null

  function send(prompt: string) {
    if (busy) return
    setTurns([...turns, { prompt, results: null }])
    controller.scrollToEnd()
    timer.current = setTimeout(() => {
      setTurns([...turns, { prompt, results: search(prompt) }])
    }, 650)
  }

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col overflow-y-auto overscroll-contain">
      <header className="mx-4 flex items-center justify-between gap-3 border-b py-5 [@media(height<42rem)]:py-2">
        <h1 className="text-lg tracking-tight">Studio notebook</h1>
        <span className="shrink-0 font-mono text-xs text-muted-foreground">
          {notes.length} local files
        </span>
      </header>
      <Conversation controller={controller} className="min-h-28">
        <ConversationContent>
          {turns.map(({ prompt, results, stopped }, index) => {
            const summary = results
              ?.map((note) => `## ${note.title}\n\n${note.text}`)
              .join("\n\n")
            return (
              <React.Fragment key={index}>
                <Message from="user">
                  <MessageHeader>You</MessageHeader>
                  <MessageContent>{prompt}</MessageContent>
                </Message>
                <Message
                  from="assistant"
                  status={results ? "done" : "pending"}
                  announcement={
                    stopped
                      ? "Search stopped."
                      : results?.length
                        ? results
                            .map((note) => note.title + ". " + note.text)
                            .join(" ")
                        : undefined
                  }
                >
                  <MessageHeader>Assistant</MessageHeader>
                  {stopped ? (
                    <MessageContent>
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">
                          Search stopped.
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busy}
                          onClick={() => {
                            send(prompt)
                            if (draft === prompt) setDraft("")
                            composer.current?.focus()
                          }}
                        >
                          Retry
                        </Button>
                      </div>
                    </MessageContent>
                  ) : !results ? (
                    <MessagePending />
                  ) : (
                    <MessageContent>
                      <div className="flex flex-col gap-4">
                        <Collapsible defaultOpen={index === 0}>
                          <div className="-ms-2.5">
                            <CollapsibleTrigger
                              render={<Button size="xs" variant="ghost" />}
                            >
                              <span className="text-muted-foreground tabular-nums">
                                Searched {notes.length} files · {results.length}{" "}
                                {results.length === 1 ? "match" : "matches"}
                              </span>
                              <ChevronDownIcon
                                aria-hidden
                                data-icon="inline-end"
                                className="text-muted-foreground motion-safe:transition-transform motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-move) motion-safe:group-aria-expanded/button:rotate-180"
                              />
                            </CollapsibleTrigger>
                          </div>
                          <CollapsibleContent>
                            <ul className="mt-2 flex flex-col gap-1.5 border-s ps-3 text-xs text-muted-foreground">
                              {(results.length ? results : notes).map(
                                (note) => (
                                  <li
                                    key={note.file}
                                    className="flex flex-wrap items-baseline gap-x-2"
                                  >
                                    <span className="inline-flex items-center gap-1.5">
                                      <FileCheckIcon
                                        aria-hidden
                                        strokeWidth={1.5}
                                        className="size-3.5"
                                      />
                                      {results.length ? "Read" : "Checked"}
                                    </span>
                                    <code className="font-mono text-xs">
                                      {note.file}
                                    </code>
                                  </li>
                                )
                              )}
                            </ul>
                          </CollapsibleContent>
                        </Collapsible>
                        {summary ? (
                          <>
                            <div className="flex flex-col gap-4">
                              {results.map((note) => (
                                <section
                                  key={note.file}
                                  className="flex items-start gap-3"
                                >
                                  <div className="min-w-0 flex-1">
                                    <h2 className="text-base">{note.title}</h2>
                                    <p className="mt-1.5 text-sm leading-relaxed text-pretty">
                                      {note.text}
                                    </p>
                                  </div>
                                  {note.file === "cover.md" && (
                                    <ThemedImage
                                      light="/lab/art/dusk.jpg"
                                      dark="/lab/art/dusk.jpg"
                                      alt="Cover proof with the sun just above the sea"
                                      width={88}
                                      height={60}
                                      className="aspect-3/2 w-16 shrink-0 object-cover sm:w-22"
                                    />
                                  )}
                                </section>
                              ))}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 border-t pt-3">
                              <Button
                                size="sm"
                                variant="outline"
                                render={
                                  <a
                                    download="brief.md"
                                    href={`data:text/markdown;charset=utf-8,${encodeURIComponent(summary)}`}
                                  />
                                }
                              >
                                <DownloadIcon data-icon="inline-start" />
                                Download brief
                              </Button>
                              <CopyButton value={summary} label="Copy brief" />
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3">
                            <p>No matching notes.</p>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={busy}
                              onClick={() => {
                                send("Show all notes")
                                composer.current?.focus()
                              }}
                            >
                              Show all notes
                            </Button>
                          </div>
                        )}
                      </div>
                    </MessageContent>
                  )}
                </Message>
              </React.Fragment>
            )
          })}
        </ConversationContent>
      </Conversation>
      <div className="px-4 pt-2 pb-6 [@media(height<42rem)]:pb-2">
        <PromptInput
          value={draft}
          onValueChange={setDraft}
          status={busy ? "submitted" : "ready"}
          history={turns.map((turn) => turn.prompt)}
          onSubmit={({ text }) => send(text)}
          onStop={() => {
            clearTimeout(timer.current)
            const prompt = turns[turns.length - 1].prompt
            if (!draft) setDraft(prompt)
            setTurns([
              ...turns.slice(0, -1),
              { prompt, results: [], stopped: true },
            ])
            composer.current?.focus()
          }}
        >
          <PromptInputTextarea
            ref={composer}
            placeholder="Search your notes…"
          />
          <PromptInputFooter>
            <span className="ps-2 text-xs text-muted-foreground">
              Try “cover” or “all”
            </span>
            <PromptInputSubmit />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  )
}
