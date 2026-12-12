import type * as React from "react"

import { Markdown, MarkdownPre } from "@/components/ui/markdown"
import { Message, MessageContent } from "@/components/ui/message"

import { Case, Demo, Pattern } from "../demo"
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

const steps = `1. Install the client.

   \`\`\`bash
   npm install acme
   \`\`\`

2. Make the first call.

   It answers with the invoice. Keep its \`id\`.

   - Amounts are in cents
   - Dates are ISO strings

3. Run the tests
   \`\`\`bash
   npm test
   \`\`\``

const tasks = `- [x] Update the client
- [ ] Replace the calls, which takes a while in a large project, so start with the ones that write
  - [x] Create
  - [ ] List
- A plain item`

const quote = `> Amounts were in dollars until version 2.
>
> - Multiply by 100
> - Check \`currency\`
>
> Then run the tests.`

const aligned = `| Invoice | Status | Amount |
| :-- | :-: | --: |
| 1042 | Open | $240.00 |
| 1043 | Paid | $1,111.00 |`

const looseList = `1. Update the client

2. Replace the`

const nestedList = `1. Update the client
   - Amounts are in cents
   - Dates are`

const manySteps = Array.from(
  { length: 11 },
  (_, index) => `${index + 1}. Step ${index + 1}`
).join("\n")

/** Stands in for an app's own highlighter. */
function TintedCode({ children }: React.ComponentProps<"code">) {
  return <code className="text-info">{children}</code>
}

export default function MarkdownDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="document"
        note="It styles what your parser renders. Pass markdownComponents to the parser for fences, tables and links."
        preview="paper"
      >
        <div className="w-full max-w-xl">
          <Markdown>
            <LabMarkdown>{sample}</LabMarkdown>
          </Markdown>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Elements" layout="stack">
          <Case
            label="blockquote, nested list, rule"
            className="w-full max-w-xl"
          >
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
          <Case label="steps with fences" className="w-full max-w-xl">
            <Markdown>
              <LabMarkdown>{steps}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="long list" className="w-full max-w-xl">
            <Markdown>
              <LabMarkdown>{manySteps}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="task list" className="w-full max-w-md">
            <Markdown>
              <LabMarkdown>{tasks}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="quote with a list" className="w-full max-w-xl">
            <Markdown>
              <LabMarkdown>{quote}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="aligned columns" className="w-full max-w-xl">
            <Markdown>
              <LabMarkdown>{aligned}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="image" className="w-full max-w-xl">
            <Markdown>
              <p>
                {/* eslint-disable-next-line @next/next/no-img-element -- what a parser renders */}
                <img
                  alt="An empty page"
                  width={240}
                  height={96}
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='96'%3E%3Crect width='240' height='96' fill='white'/%3E%3C/svg%3E"
                />
              </p>
            </Markdown>
          </Case>
          <Case
            label="a parser’s own code component"
            className="w-full max-w-xl"
          >
            <Markdown>
              <MarkdownPre>
                {/* eslint-disable-next-line shadcn/no-unknown-classes -- a parser's name for the language */}
                <TintedCode className="language-ts">
                  {'const status = "open"\n'}
                </TintedCode>
              </MarkdownPre>
            </Markdown>
          </Case>
          <Case label="in a user’s turn" className="w-full max-w-xl">
            <Message from="user">
              <MessageContent>
                <Markdown>
                  <LabMarkdown>
                    {
                      "What does `invoices.list` return?\n\nAnd how do I page it?"
                    }
                  </LabMarkdown>
                </Markdown>
              </MessageContent>
            </Message>
          </Case>
          <Case label="plain link · long word" className="w-full max-w-xs">
            <Markdown>
              <p>
                <a href="#markdown">A link</a> and
                https://example.com/a-very-long-address-without-any-spaces-in-it
              </p>
            </Markdown>
          </Case>
        </Pattern>
        <Pattern title="Streaming" layout="stack">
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
          <Case label="loose list" className="w-full max-w-xl">
            <Markdown streaming>
              <LabMarkdown>{looseList}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="nested list" className="w-full max-w-xl">
            <Markdown streaming>
              <LabMarkdown>{nestedList}</LabMarkdown>
            </Markdown>
          </Case>
          <Case label="unfinished fence" className="w-full max-w-xl">
            <Markdown streaming>
              <LabMarkdown>{"```ts\nconst invoice = await"}</LabMarkdown>
            </Markdown>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
