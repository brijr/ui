"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Markdown } from "@/components/ui/markdown"
import {
  Message,
  MessageContent,
  MessagePending,
  type MessageStatus,
} from "@/components/ui/message"
import { Textarea } from "@/components/ui/textarea"

const draft =
  "Hi Marta, I wanted to reach out because the invoice that we sent on October 1 has not been paid yet and it is now past due."

// Stands in for a model.
const rewrites = {
  Shorter: "Hi Marta, our October 1 invoice is past due. Can you pay it today?",
  Friendlier:
    "Hi Marta, hope your week is going well! Our October 1 invoice looks like it slipped by. Could you take a look when you have a minute?",
}

export default function Rewrite({
  initialDraft = draft,
  styles = rewrites,
}: {
  initialDraft?: string
  /** Each button's name, and the reply it streams. */
  styles?: Record<string, string>
}) {
  const [text, setText] = React.useState(initialDraft)
  const [style, setStyle] = React.useState<string | null>(null)
  const [length, setLength] = React.useState(0)
  const [before, setBefore] = React.useState<string | null>(null)
  const message = React.useRef<HTMLTextAreaElement>(null)
  const reply = style ? (styles[style] ?? "") : ""
  const status: MessageStatus =
    length === 0 ? "pending" : length < reply.length ? "streaming" : "done"

  React.useEffect(() => {
    if (style === null || status === "done") return
    const timer = setTimeout(
      () => setLength(length + 4),
      status === "pending" ? 700 : 30
    )
    return () => clearTimeout(timer)
  }, [style, status, length])

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Reminder</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Message</FieldLabel>
            <Textarea
              ref={message}
              value={text}
              onValueChange={(next) => {
                setText(next)
                setBefore(null)
              }}
            />
          </Field>
          {style ? (
            <>
              <Message from="assistant" aria-label="Suggestion" status={status}>
                {status === "pending" ? (
                  <MessagePending announcement="Writing…">
                    Writing…
                  </MessagePending>
                ) : (
                  <MessageContent>
                    <Markdown streaming={status === "streaming"}>
                      <p>{reply.slice(0, length)}</p>
                    </Markdown>
                  </MessageContent>
                )}
              </Message>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  disabled={status !== "done"}
                  focusableWhenDisabled
                  onClick={() => {
                    message.current?.focus()
                    setBefore(text)
                    setText(reply)
                    setStyle(null)
                  }}
                >
                  Use this
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  autoFocus
                  onClick={() => {
                    message.current?.focus()
                    setStyle(null)
                  }}
                >
                  Discard
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap gap-2">
              {Object.keys(styles).map((name) => (
                <Button
                  key={name}
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setLength(0)
                    setStyle(name)
                  }}
                >
                  {name}
                </Button>
              ))}
              {before === null ? null : (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    message.current?.focus()
                    setText(before)
                    setBefore(null)
                  }}
                >
                  Undo
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
