import { Markdown } from "@/components/ui/markdown"

import { Case, Demo } from "../demo"
import { LabMarkdown } from "../lab-markdown"

const sample = `# Moving to the new billing API

The old endpoints stop working on **March 1**. Read the [migration guide](https://example.com/guide) first, then change each call to \`invoices.create\`.

## What changes

- Amounts are in cents
- Dates are ISO strings, like \`2026-10-16\`
- Errors have a \`code\` and a \`message\`

### Steps

1. Update the client
2. Replace the calls
3. Run the tests

\`\`\`ts
const invoice = await client.invoices.create({ amount: 24000 })
\`\`\`

| Endpoint | Before | After |
| --- | --- | --- |
| Create | POST /invoice | POST /v2/invoices |
| List | GET /invoices | GET /v2/invoices |`

export default function MarkdownDemo() {
  return (
    <>
      <Demo
        title="Document"
        layout="stack"
        note="It styles what your parser renders. Pass markdownComponents to the parser for fences, tables and links."
      >
        <Case label="headings, lists, fence, table" className="w-full max-w-xl">
          <Markdown>
            <LabMarkdown>{sample}</LabMarkdown>
          </Markdown>
        </Case>
      </Demo>

      <Demo title="Elements" layout="stack">
        <Case label="blockquote, nested list, rule" className="w-full max-w-xl">
          <Markdown>
            <blockquote>Amounts were in dollars until version 2.</blockquote>
            <ul>
              <li>
                First
                <ul>
                  <li>Nested</li>
                </ul>
              </li>
              <li>Second</li>
            </ul>
            <hr />
            <p>
              <del>Removed</del> and <em>emphasized</em> text.
            </p>
          </Markdown>
        </Case>
        <Case label="task list" className="w-full max-w-xl">
          <Markdown>
            <ul>
              <li>
                <input type="checkbox" defaultChecked disabled /> Update the
                client
              </li>
              <li>
                <input type="checkbox" disabled /> Run the tests
              </li>
            </ul>
          </Markdown>
        </Case>
        <Case label="plain link · long word" className="w-full max-w-xs">
          <Markdown>
            <p>
              <a href="#markdown">A link</a> and
              https://example.com/a-very-long-address-without-any-spaces-in-it
            </p>
          </Markdown>
        </Case>
      </Demo>

      <Demo title="Streaming" layout="stack">
        <Case label="paragraph" className="w-full max-w-xl">
          <Markdown streaming>
            <p>The old endpoints stop working on</p>
          </Markdown>
        </Case>
        <Case label="list" className="w-full max-w-xl">
          <Markdown streaming>
            <ul>
              <li>Amounts are in cents</li>
              <li>Dates are</li>
            </ul>
          </Markdown>
        </Case>
        <Case label="unfinished fence" className="w-full max-w-xl">
          <Markdown streaming>
            <LabMarkdown>{"```ts\nconst invoice = await"}</LabMarkdown>
          </Markdown>
        </Case>
      </Demo>
    </>
  )
}
