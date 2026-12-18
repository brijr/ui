"use client"

import * as React from "react"
import { PencilIcon, RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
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

import { Case, Demo, Pattern } from "../demo"

const replies = [
  "You have 3 open invoices, worth $1,240.00.",
  "Three invoices are open. Together they come to $1,240.00.",
  "Open invoices: 3. Total: $1,240.00.",
]

export default function MessageDemo() {
  const [branch, setBranch] = React.useState(0)
  const [draft, setDraft] = React.useState(8)
  const [status, setStatus] = React.useState<MessageStatus>("done")

  return (
    <>
      <Demo title="Example" preview="paper">
        <div className="w-full max-w-xl">
          <Message from="assistant">
            <MessageContent>{replies[branch]}</MessageContent>
            <MessageActions>
              <MessageBranches
                value={branch}
                count={replies.length}
                onValueChange={setBranch}
              />
              <CopyButton
                value={replies[branch]}
                size="icon-xs"
                label="Copy reply"
              />
              <MessageAction aria-label="Try again">
                <RotateCcwIcon />
              </MessageAction>
            </MessageActions>
          </Message>
        </div>
      </Demo>
      <Demo
        title="From"
        layout="compare"
        note="The user’s turn sits at the end of the line on a muted surface. The assistant’s starts on the content edge."
      >
        <Case label="user" className="w-full max-w-xl">
          <Message from="user">
            <MessageContent>How much am I owed?</MessageContent>
          </Message>
        </Case>
        <Case label="assistant" className="w-full max-w-xl">
          <Message from="assistant">
            <MessageContent>{replies[0]}</MessageContent>
          </Message>
        </Case>
        <Case label="right-to-left text · dir=auto" className="w-full max-w-xl">
          <Message from="user">
            <MessageContent>
              هل تم دفع الفاتورة رقم 1042؟ العميل يقول إنه دفعها في 3 أكتوبر.
            </MessageContent>
          </Message>
        </Case>
        <Case label="text with a link" className="w-full max-w-xl">
          <Message from="assistant">
            <MessageContent>
              Open the{" "}
              <a
                className="rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                href="#message"
              >
                invoice list
              </a>{" "}
              to see them.
              <p>Two are due this week.</p>
              <p>One is late.</p>
            </MessageContent>
          </Message>
        </Case>
        <Case label="MessageHeader" className="w-full max-w-xl">
          <Message from="user" aria-label="Hollis Grant">
            <MessageHeader>
              Hollis Grant <time dateTime="2026-10-16T09:41">9:41 AM</time>
            </MessageHeader>
            <MessageContent>
              {"Line breaks\nare kept in a user’s turn."}
            </MessageContent>
          </Message>
        </Case>
        <Case label="attachments" className="w-full max-w-xl">
          <Message from="user">
            <MessageAttachments>
              <MessageAttachment name="invoice-1042.pdf" />
              <MessageAttachment
                name="a-very-long-file-name-from-a-shared-drive.csv"
                href="#message"
              />
            </MessageAttachments>
            <MessageContent>Is this one paid?</MessageContent>
          </Message>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Status" layout="stack">
          <Case label="pending · own text" className="w-full max-w-xl">
            <Message from="assistant" status="pending">
              <MessagePending announcement={null}>
                Searching your invoices…
              </MessagePending>
            </Message>
          </Case>
          <Case label="pending" className="w-full max-w-xl">
            <Message from="assistant" status="pending">
              <MessagePending announcement={null} />
            </Message>
          </Case>
          <Case label="streaming" className="w-full max-w-xl">
            <Message from="assistant" status="streaming">
              <MessageContent>
                <Markdown streaming>
                  <p>You have 3 open</p>
                </Markdown>
              </MessageContent>
            </Message>
          </Case>
          <Case label="error" className="w-full max-w-xl">
            <Message from="assistant" status="error">
              <MessageContent>You have 3 open</MessageContent>
              <MessageError>
                <span className="flex-1">The connection was lost.</span>
                <Button size="xs" variant="outline">
                  Try again
                </Button>
              </MessageError>
            </Message>
          </Case>
          <Case label="error without an action" className="w-full max-w-sm">
            <Message from="assistant" status="error">
              <MessageError>This conversation is read-only.</MessageError>
            </Message>
          </Case>
          <Case label="long error" className="w-full max-w-sm">
            <Message from="assistant" status="error">
              <MessageError>
                The connection was lost before the reply was finished.
                <Button size="xs" variant="outline">
                  Try again
                </Button>
              </MessageError>
            </Message>
          </Case>
          <Case
            label="announced once, when it is done"
            className="w-full max-w-xl"
          >
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                setStatus(status === "done" ? "streaming" : "done")
              }
            >
              {status === "done" ? "Start streaming" : "Finish"}
            </Button>
            <Message from="assistant" status={status}>
              <MessageContent>
                <Markdown streaming={status === "streaming"}>
                  <p>{replies[1]}</p>
                </Markdown>
              </MessageContent>
            </Message>
          </Case>
        </Pattern>
        <Pattern title="Actions" layout="stack">
          <Case
            label="getLabel · previousLabel · nextLabel"
            className="w-full max-w-xl"
          >
            <Message from="assistant">
              <MessageContent>{replies[draft % replies.length]}</MessageContent>
              <MessageActions>
                <MessageBranches
                  aria-label="Drafts"
                  previousLabel="Previous draft"
                  nextLabel="Next draft"
                  getLabel={(index, count) => `Draft ${index + 1}/${count}`}
                  value={draft}
                  count={12}
                  onValueChange={setDraft}
                />
              </MessageActions>
            </Message>
          </Case>
          <Case label="showOnHover" className="w-full max-w-xl">
            <Message from="user">
              <MessageContent>Hover or tab to me.</MessageContent>
              <MessageActions showOnHover>
                <CopyButton value="Hover or tab to me." size="icon-xs" />
                <MessageAction aria-label="Edit">
                  <PencilIcon />
                </MessageAction>
              </MessageActions>
            </Message>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
