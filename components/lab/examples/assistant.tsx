"use client"

import * as React from "react"

import {
  Conversation,
  ConversationContent,
  createConversationController,
} from "@/components/ui/conversation"
import { Markdown } from "@/components/ui/markdown"
import {
  Message,
  MessageContent,
  MessagePending,
  type MessageStatus,
} from "@/components/ui/message"
import {
  PromptInput,
  type PromptInputStatus,
} from "@/components/ui/prompt-input"

export type Turn = {
  id: number
  from: "user" | "assistant"
  text: string
  status?: MessageStatus
}

const start: Turn[] = [
  { id: 1, from: "user", text: "Which invoices are overdue?" },
  {
    id: 2,
    from: "assistant",
    text: "Two are overdue: 1042 from Noor Haddad for $240.00, and 1043 from Acme for $600.00. Invoice 1042 is the older one.",
    status: "done",
  },
]

// Stands in for a model.
const sample =
  "I drafted a short reminder for Noor Haddad about invoice 1042. It thanks them for their business, names the amount and the due date, and links to the payment page. Want me to send it?"

let nextId = 3

export default function Assistant({
  initialTurns = start,
  reply = sample,
}: {
  initialTurns?: Turn[]
  /** What the stand-in model streams back. */
  reply?: string
}) {
  const [turns, setTurns] = React.useState(initialTurns)
  const [controller] = React.useState(createConversationController)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const last = turns[turns.length - 1]
  const status: PromptInputStatus =
    last?.status === "pending"
      ? "submitted"
      : last?.status === "streaming"
        ? "streaming"
        : "ready"

  function setLast(change: Partial<Turn>) {
    setTurns((list) =>
      list.map((turn, index) =>
        index === list.length - 1 ? { ...turn, ...change } : turn
      )
    )
  }

  function send(text: string) {
    setTurns((list) => [
      ...list,
      { id: nextId++, from: "user", text },
      { id: nextId++, from: "assistant", text: "", status: "pending" },
    ])
    controller.scrollToEnd()
    let at = 0
    const step = () => {
      at = Math.min(at + 5, reply.length)
      const done = at === reply.length
      setLast({ text: reply.slice(0, at), status: done ? "done" : "streaming" })
      if (!done) timer.current = setTimeout(step, 30)
    }
    timer.current = setTimeout(step, 800)
  }

  function stop() {
    clearTimeout(timer.current)
    if (last?.status === "pending") setTurns((list) => list.slice(0, -2))
    else setLast({ status: "done" })
  }

  return (
    <div className="flex h-112 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground">
      <Conversation controller={controller}>
        <ConversationContent>
          {turns.map((turn) =>
            turn.from === "user" ? (
              <Message key={turn.id} from="user">
                <MessageContent>{turn.text}</MessageContent>
              </Message>
            ) : (
              <Message key={turn.id} from="assistant" status={turn.status}>
                {turn.status === "pending" ? (
                  <MessagePending />
                ) : (
                  <MessageContent>
                    {/* Put your Markdown parser's output inside. */}
                    <Markdown streaming={turn.status === "streaming"}>
                      <p>{turn.text}</p>
                    </Markdown>
                  </MessageContent>
                )}
              </Message>
            )
          )}
        </ConversationContent>
      </Conversation>
      <div className="px-4 pb-4">
        <PromptInput
          status={status}
          onStop={stop}
          history={turns.flatMap((turn) =>
            turn.from === "user" ? [turn.text] : []
          )}
          onSubmit={({ text }) => send(text)}
        />
      </div>
    </div>
  )
}
