"use client"

import { CodeBlock } from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"
import { Markdown } from "@/components/ui/markdown"
import {
  Message,
  MessageActions,
  MessageContent,
} from "@/components/ui/message"

const question = "How do I list open invoices from the API?"

const code = `const response = await fetch(
  "https://api.example.com/v2/invoices?status=open",
  { headers: { Authorization: \`Bearer \${process.env.API_KEY}\` } }
)

const { data } = await response.json()`

const answer = `Call the invoices endpoint with status=open. Amounts come back in cents, and dates as ISO strings.

${code}

Add limit=100 to get more than 20 at a time.`

export default function CodeAnswer() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border bg-card p-4 text-card-foreground">
      <Message from="user">
        <MessageContent>{question}</MessageContent>
      </Message>
      <Message from="assistant" status="done">
        <MessageContent>
          {/* A Markdown parser's output goes here; a fence becomes a CodeBlock. */}
          <Markdown>
            <p>
              Call the invoices endpoint with <code>status=open</code>. Amounts
              come back in cents, and dates as ISO strings.
            </p>
            <CodeBlock code={code} language="ts" filename="invoices.ts" />
            <p>
              Add <code>limit=100</code> to get more than 20 at a time.
            </p>
          </Markdown>
        </MessageContent>
        <MessageActions>
          <CopyButton value={answer} size="icon-xs" label="Copy reply" />
        </MessageActions>
      </Message>
    </div>
  )
}
