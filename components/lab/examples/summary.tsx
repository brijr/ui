"use client"

import * as React from "react"
import { RotateCcwIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  createHoverCardController,
} from "@/components/ui/hover-card"
import { Link } from "@/components/ui/link"
import { Markdown } from "@/components/ui/markdown"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageContent,
  type MessageStatus,
} from "@/components/ui/message"
import { Toggle } from "@/components/ui/toggle"

export type Source = { title: string; url: string; snippet: string }

// Stands in for a model. [1] cites the first source.
const reply =
  "Churn rose from 2.1% in Q2 to 3.4% in Q3, and almost all of the rise came from teams on the Starter plan [1]. Most of them cancelled within two weeks of the August price change, and exit surveys name cost as the main reason [2]. Support tickets about the new invoice layout doubled over the same weeks [3]. Teams that use shared folders churned at half the overall rate [1]."

const cited: Source[] = [
  {
    title: "Q3 retention dashboard",
    url: "https://metrics.example.com/retention/q3",
    snippet: "Monthly churn by plan, July to September.",
  },
  {
    title: "Exit survey results",
    url: "https://forms.example.com/exit-survey",
    snippet: "Price was the top reason for 58% of Starter teams that left.",
  },
  {
    title: "Support ticket trends",
    url: "https://help.example.com/reports/tickets",
    snippet:
      "Invoice questions rose from 140 to 310 a month after the redesign.",
  },
]

const domain = (url: string) => new URL(url).hostname

/** The text with each [n] set apart, without a half-arrived one at the end. */
function Cited({ text }: { text: string }) {
  return text
    .replace(/\s*\[\d*$/, "")
    .split(/(\[\d+\])/)
    .map((part, index) =>
      index % 2 ? (
        <span key={index} className="text-muted-foreground tabular-nums">
          {part}
        </span>
      ) : (
        part
      )
    )
}

export default function Summary({
  text = reply,
  sources = cited,
}: {
  /** The answer, citing sources by number, like [2]. */
  text?: string
  sources?: Source[]
}) {
  const [status, setStatus] = React.useState<MessageStatus>("done")
  const [shown, setShown] = React.useState(text.length)
  const [rating, setRating] = React.useState<"up" | "down" | null>(null)
  const [preview] = React.useState(() => createHoverCardController<Source>())
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const streaming = status === "streaming"

  React.useEffect(() => () => clearTimeout(timer.current), [])

  function regenerate() {
    clearTimeout(timer.current)
    setRating(null)
    setShown(0)
    setStatus("streaming")
    let at = 0
    const step = () => {
      at = Math.min(at + 4, text.length)
      setShown(at)
      if (at < text.length) timer.current = setTimeout(step, 30)
      else setStatus("done")
    }
    timer.current = setTimeout(step, 30)
  }

  const copy = [
    text,
    sources.map((source, index) => `[${index + 1}] ${source.url}`).join("\n"),
  ].join("\n\n")

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Why churn rose in Q3</CardTitle>
      </CardHeader>
      <CardContent>
        <Message
          from="assistant"
          aria-label="Summary"
          status={status}
          // Read once it’s finished, without the source numbers.
          announcement={text.replace(/\s*\[\d+\]/g, "")}
        >
          <MessageContent>
            {/* The finished answer holds its height while it streams, so the actions stay put. */}
            <div className="grid *:col-start-1 *:row-start-1">
              {streaming ? (
                <div aria-hidden="true" className="invisible">
                  <Markdown>
                    <p>
                      <Cited text={text} />
                    </p>
                  </Markdown>
                </div>
              ) : null}
              <Markdown streaming={streaming}>
                <p>
                  <Cited text={text.slice(0, shown)} />
                </p>
              </Markdown>
            </div>
          </MessageContent>
          <ol aria-label="Sources" className="mt-1 flex flex-col gap-1 text-sm">
            {sources.map((source, index) => (
              <li key={source.url} className="flex gap-2">
                <span className="text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
                <HoverCardTrigger
                  controller={preview}
                  payload={source}
                  href={source.url}
                  render={<Link external />}
                >
                  {source.title}
                </HoverCardTrigger>
              </li>
            ))}
          </ol>
          <HoverCard controller={preview}>
            <HoverCardContent<Source>>
              {(state) =>
                state.payload ? (
                  <div className="flex flex-col gap-1">
                    <p>{state.payload.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {domain(state.payload.url)}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {state.payload.snippet}
                    </p>
                  </div>
                ) : null
              }
            </HoverCardContent>
          </HoverCard>
          <MessageActions>
            <CopyButton
              value={copy}
              label="Copy summary"
              size="icon-sm"
              disabled={streaming}
            />
            <Toggle
              size="sm"
              aria-label="Good summary"
              pressed={rating === "up"}
              onPressedChange={(on) => setRating(on ? "up" : null)}
              disabled={streaming}
            >
              <ThumbsUpIcon />
            </Toggle>
            <Toggle
              size="sm"
              aria-label="Bad summary"
              pressed={rating === "down"}
              onPressedChange={(on) => setRating(on ? "down" : null)}
              disabled={streaming}
            >
              <ThumbsDownIcon />
            </Toggle>
            <MessageAction
              size="icon-sm"
              aria-label="Regenerate"
              disabled={streaming}
              focusableWhenDisabled
              onClick={regenerate}
            >
              <RotateCcwIcon />
            </MessageAction>
          </MessageActions>
        </Message>
      </CardContent>
    </Card>
  )
}
