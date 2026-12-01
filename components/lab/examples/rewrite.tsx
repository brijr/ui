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
  "Hi Theo, I wanted to reach out because the invoice that we sent on October 1 has not been paid yet and it is now past due."

// Stands in for a model.
const rewrites = {
  Shorter: "Hi Theo, our October 1 invoice is past due. Can you pay it today?",
  Friendlier:
    "Hi Theo, hope your week is going well! Our October 1 invoice looks like it slipped by. Could you take a look when you have a minute?",
}

type Style = keyof typeof rewrites

export default function Rewrite() {
  const [text, setText] = React.useState(draft)
  const [style, setStyle] = React.useState<Style | null>(null)
  const [length, setLength] = React.useState(0)
  const reply = style ? rewrites[style] : ""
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
            <Textarea value={text} onValueChange={(next) => setText(next)} />
          </Field>
          {style ? (
            <>
              <Message from="assistant" aria-label="Suggestion" status={status}>
                {status === "pending" ? (
                  <MessagePending>Writing…</MessagePending>
                ) : (
                  <MessageContent>
                    <Markdown streaming={status === "streaming"}>
                      <p>{reply.slice(0, length)}</p>
                    </Markdown>
                  </MessageContent>
                )}
              </Message>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  disabled={status !== "done"}
                  focusableWhenDisabled
                  onClick={() => {
                    setText(reply)
                    setStyle(null)
                  }}
                >
                  Use this
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setStyle(null)}
                >
                  Discard
                </Button>
              </div>
            </>
          ) : (
            <div className="flex gap-2">
              {(Object.keys(rewrites) as Style[]).map((name) => (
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
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
