"use client"

import * as React from "react"
import { PencilIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Conversation,
  ConversationContent,
  createConversationController,
} from "@/components/ui/conversation"
import { CopyButton } from "@/components/ui/copy-button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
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
  MessagePending,
  type MessageStatus,
} from "@/components/ui/message"
import {
  PromptInput,
  type PromptInputStatus,
} from "@/components/ui/prompt-input"

import { LabMarkdown } from "../lab-markdown"
import { usePressReady } from "../use-press-ready"

type UserTurn = { id: number; from: "user"; text: string; files: string[] }
type AssistantTurn = {
  id: number
  from: "assistant"
  replies: string[]
  shown: number
  status: MessageStatus
}
type Turn = UserTurn | AssistantTurn

const answers = [
  `You have **3 open invoices**, worth $1,240.00 in all.

| Invoice | Customer | Due | Amount |
| --- | --- | --- | --- |
| 1042 | Noor Haddad | Oct 20 | $240.00 |
| 1043 | Acme | Oct 24 | $600.00 |
| 1045 | Northwind | Nov 2 | $400.00 |

Invoice 1042 is due first. I can write a reminder if you’d like one.`,
  `Here is the request, using the \`invoices\` endpoint:

\`\`\`ts
const response = await fetch("https://api.example.com/v2/invoices?status=open&limit=100&expand=customer", {
  headers: { Authorization: \`Bearer \${process.env.API_KEY}\` },
})

const { data } = await response.json()
\`\`\`

A few things to know:

- Amounts are in cents
- Dates are ISO strings, like \`2026-10-16\`
- See the [API guide](https://example.com/api) for paging`,
  `Start with the oldest invoice.

1. Open **Invoices** and sort by due date
2. Choose the first one that isn’t paid
3. Press **Send reminder**

The customer gets an email with a link to pay.`,
]

const suggestions = [
  "How much am I owed?",
  "Show me the API call",
  "How do I send a reminder?",
  "Make it fail",
]

/** Characters a second, about what a fast model streams. */
const pace = 280

/**
 * Splits an answer into the pieces a reply grows by: a word and its space, a
 * bold or code span, a link, a list marker with its first word, or a whole
 * table row, the header arriving with its divider. Half-written Markdown, like
 * `**3` or a row of bare pipes, never shows. A long run, like a URL in code,
 * arrives a few characters at a time instead of all at once.
 */
function chunk(answer: string) {
  const lines = answer.split(/(?<=\n)/)
  const pieces: string[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.startsWith("|")) {
      const divider = /^\|\s*:?-+/.test(lines[i + 1] ?? "")
      pieces.push(divider ? line + lines[++i] : line)
    } else if (line.startsWith("```")) {
      pieces.push(line)
    } else {
      pieces.push(
        ...(
          line.match(
            /^\s*(?:[-*]|\d+\.)\s+\S+\s*|\*\*[^*]+\*\*\S*\s*|`[^`]+`\S*\s*|\[[^\]]*\]\([^)]*\)\S*\s*|\S+\s*|\s+/g
          ) ?? []
        ).flatMap((piece) =>
          piece.length > 16 && /^[^*`[]/.test(piece)
            ? (piece.match(/[^]{1,8}/g) ?? [])
            : [piece]
        )
      )
    }
  }
  return pieces
}

let nextId = 1

export default function ChatDemo() {
  usePressReady("demo")
  // A phone keyboard can shrink only the visual viewport, leaving dvh intact.
  React.useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    let frame: number
    const reveal = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const prompt = document.activeElement?.closest(
          '#chat [data-slot="prompt-input"]'
        )
        if (!prompt || viewport.scale !== 1 || !viewport.height) return
        const overlap =
          prompt.getBoundingClientRect().bottom +
          12 -
          (viewport.offsetTop + viewport.height)
        if (overlap > 0) window.scrollBy({ top: overlap, behavior: "instant" })
      })
    }
    viewport.addEventListener("resize", reveal)
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener("resize", reveal)
    }
  }, [])

  const [turns, setTurns] = React.useState<Turn[]>([])
  const [editing, setEditing] = React.useState<number | null>(null)
  const [edited, setEdited] = React.useState<number | null>(null)
  const [rejected, setRejected] = React.useState("")
  const [controller] = React.useState(createConversationController)
  const cancel = React.useRef<() => void>(undefined)
  const asked = React.useRef(0)

  React.useEffect(() => () => cancel.current?.(), [])

  const last = turns[turns.length - 1]
  const status: PromptInputStatus =
    last?.from === "assistant" && last.status === "pending"
      ? "submitted"
      : last?.from === "assistant" && last.status === "streaming"
        ? "streaming"
        : "ready"
  const busy = status !== "ready"

  function update(id: number, change: (turn: AssistantTurn) => AssistantTurn) {
    setTurns((list) =>
      list.map((turn) =>
        turn.id === id && turn.from === "assistant" ? change(turn) : turn
      )
    )
  }

  /** Types an answer into the newest reply of a turn, a piece at a time. */
  function stream(id: number, prompt: string) {
    // Only one reply streams at a time.
    cancel.current?.()
    const known = suggestions.indexOf(prompt)
    const answer =
      answers[(known === -1 ? asked.current++ : known) % answers.length]
    const fails = /fail/i.test(prompt)
    const pieces = chunk(answer)
    let frame = 0
    let last = 0
    let budget = 0
    let shown = 0
    let length = 0

    // Each frame adds the characters its time allows, so the pace holds
    // whatever the frame rate. A slow frame counts as 100ms at most, so the
    // reply slows down instead of jumping ahead in a burst.
    const step = (now: number) => {
      budget += (Math.min(now - (last || now), 100) / 1000) * pace
      last = now
      let next = shown
      let reach = length
      while (next < pieces.length && reach + pieces[next].length <= budget) {
        reach += pieces[next++].length
      }
      if (next === shown) {
        frame = requestAnimationFrame(step)
        return
      }
      shown = next
      length = reach
      const done = shown === pieces.length
      const failed = fails && length > 60
      const text = pieces.slice(0, shown).join("")
      update(id, (turn) => ({
        ...turn,
        status: failed ? "error" : done ? "done" : "streaming",
        replies: turn.replies.map((reply, index) =>
          index === turn.replies.length - 1 ? text : reply
        ),
      }))
      if (!done && !failed) frame = requestAnimationFrame(step)
    }
    const timer = setTimeout(() => {
      frame = requestAnimationFrame(step)
    }, 900)
    cancel.current = () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }

  function send(text: string, files: string[] = [], before = turns) {
    const reply: AssistantTurn = {
      id: nextId++,
      from: "assistant",
      replies: [""],
      shown: 0,
      status: "pending",
    }
    setTurns([...before, { id: nextId++, from: "user", text, files }, reply])
    // From the empty state the conversation mounts with this message in it.
    if (turns.length > 0) controller.scrollToEnd()
    stream(reply.id, text)
  }

  function promptFor(index: number) {
    const turn = turns[index - 1]
    return turn?.from === "user" ? turn.text : ""
  }

  /** Another reply to the same message, kept beside the first. */
  function again(id: number, index: number, replace: boolean) {
    update(id, (turn) => {
      const replies = replace
        ? turn.replies.map((reply, i) =>
            i === turn.replies.length - 1 ? "" : reply
          )
        : [...turn.replies, ""]
      return { ...turn, status: "pending", replies, shown: replies.length - 1 }
    })
    // The sample only fails the first time.
    stream(id, promptFor(index).replace(/fail/i, "work"))
  }

  function stop() {
    cancel.current?.()
    if (!last || last.from !== "assistant") return
    if (last.replies[last.replies.length - 1] !== "") {
      update(last.id, (turn) => ({ ...turn, status: "done" }))
    } else if (last.replies.length > 1) {
      // Back to the reply before the one that hadn't started.
      update(last.id, (turn) => ({
        ...turn,
        status: "done",
        replies: turn.replies.slice(0, -1),
        shown: turn.replies.length - 2,
      }))
    } else {
      setTurns((list) => list.slice(0, -1))
    }
  }

  // Empty, the greeting and the field sit together in the middle, as in a
  // chat app. The first message sends the field to the bottom, and the
  // conversation fills the space above it.
  const empty = turns.length === 0

  return (
    <div
      id="chat"
      data-lab-press="demo"
      data-empty={empty || undefined}
      className="flex min-h-0 flex-1 flex-col data-empty:justify-center data-empty:pb-16"
    >
      {empty ? (
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 px-4 pb-6 text-center">
          <h2 className="text-2xl text-balance">Ask about your invoices</h2>
          <p className="text-muted-foreground">
            Answers come from your own workspace.
          </p>
        </div>
      ) : null}
      {/* Mounted while empty too, so the first message arrives after it and
          fades in like every later one. */}
      <div hidden={empty} className="flex min-h-0 flex-1 flex-col">
        <Conversation controller={controller}>
          <ConversationContent>
            {turns.map((turn, index) =>
              turn.from === "user" ? (
                <Message key={turn.id} from="user">
                  {turn.files.length > 0 ? (
                    <MessageAttachments>
                      {turn.files.map((name, file) => (
                        <MessageAttachment key={file} name={name} />
                      ))}
                    </MessageAttachments>
                  ) : null}
                  {editing === turn.id ? (
                    <EditTurn
                      text={turn.text}
                      onCancel={() => setEditing(null)}
                      onSave={(text) => {
                        setEditing(null)
                        send(text, turn.files, turns.slice(0, index))
                      }}
                    />
                  ) : turn.text ? (
                    <>
                      <MessageContent>{turn.text}</MessageContent>
                      <MessageActions showOnHover>
                        <CopyButton
                          value={turn.text}
                          size="icon-xs"
                          label="Copy message"
                        />
                        <MessageAction
                          aria-label="Edit message"
                          disabled={busy}
                          focusableWhenDisabled
                          // Sent or cancelled, focus comes back here.
                          autoFocus={index === edited}
                          onClick={() => {
                            setEditing(turn.id)
                            setEdited(index)
                          }}
                        >
                          <PencilIcon />
                        </MessageAction>
                      </MessageActions>
                    </>
                  ) : null}
                </Message>
              ) : (
                <Message key={turn.id} from="assistant" status={turn.status}>
                  {turn.status === "pending" ? (
                    <MessagePending />
                  ) : (
                    <MessageContent>
                      <Markdown streaming={turn.status === "streaming"}>
                        <LabMarkdown words={turn.status === "streaming"}>
                          {turn.replies[turn.shown]}
                        </LabMarkdown>
                      </Markdown>
                    </MessageContent>
                  )}
                  {turn.status === "error" ? (
                    <MessageError>
                      <span className="flex-1">The connection was lost.</span>
                      {index === turns.length - 1 ? (
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => again(turn.id, index, true)}
                        >
                          Try again
                        </Button>
                      ) : null}
                    </MessageError>
                  ) : null}
                  {turn.status === "done" ? (
                    <MessageActions>
                      <MessageBranches
                        value={turn.shown}
                        count={turn.replies.length}
                        onValueChange={(shown) =>
                          update(turn.id, (now) => ({ ...now, shown }))
                        }
                      />
                      <CopyButton
                        value={turn.replies[turn.shown]}
                        size="icon-xs"
                        label="Copy reply"
                      />
                      {index === turns.length - 1 ? (
                        <MessageAction
                          aria-label="Try again"
                          onClick={() => again(turn.id, index, false)}
                        >
                          <RotateCcwIcon />
                        </MessageAction>
                      ) : null}
                    </MessageActions>
                  ) : null}
                </Message>
              )
            )}
          </ConversationContent>
        </Conversation>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        {rejected ? (
          <p className="pb-2 text-sm wrap-anywhere text-destructive">
            {rejected}
          </p>
        ) : null}
        <PromptInput
          attachments={{
            maxFiles: 4,
            maxSize: 5_000_000,
            onReject: (list) =>
              setRejected(
                `${list.map(({ file }) => file.name).join(", ")} can’t be added. Attach up to 4 files under 5 MB each.`
              ),
          }}
          onFilesChange={() => setRejected("")}
          status={status}
          onStop={stop}
          history={turns.flatMap((turn) =>
            turn.from === "user" && turn.text ? [turn.text] : []
          )}
          onSubmit={({ text, files }) => {
            setRejected("")
            send(
              text,
              files.map((file) => file.name)
            )
          }}
        />
      </div>
      {empty ? (
        <div className="mx-auto flex w-full max-w-3xl flex-wrap justify-center gap-2 px-4 pointer-coarse:gap-y-3">
          {suggestions.map((text) => (
            <Button
              key={text}
              size="sm"
              variant="outline"
              onClick={() => send(text)}
            >
              {text}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function EditTurn({
  text,
  onCancel,
  onSave,
}: {
  text: string
  onCancel: () => void
  onSave: (text: string) => void
}) {
  const [value, setValue] = React.useState(text)
  const field = React.useRef<HTMLTextAreaElement>(null)

  // Typing carries on after the text. A textarea starts before it.
  React.useEffect(() => {
    const end = field.current?.value.length ?? 0
    field.current?.setSelectionRange(end, end)
  }, [])

  return (
    <form
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault()
        if (value.trim()) onSave(value.trim())
      }}
    >
      <InputGroup>
        <InputGroupTextarea
          ref={field}
          aria-label="Edit message"
          autoFocus
          submitShortcut="enter"
          value={value}
          onValueChange={(next) => setValue(next)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !event.nativeEvent.isComposing) {
              onCancel()
            }
          }}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton className="ms-auto" onClick={onCancel}>
            Cancel
          </InputGroupButton>
          <InputGroupButton type="submit" variant="default">
            Send
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
