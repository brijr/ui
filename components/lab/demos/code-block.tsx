import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopy,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"

import { Case, Demo, Pattern } from "../demo"

const short = `export function total(items: Item[]) {
  return items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
}`

const wide = `const response = await fetch("https://api.example.com/v1/projects/acme/invoices?status=open&limit=100&expand=customer,lines", { headers })`

const long = Array.from(
  { length: 120 },
  (_, index) => `log(${index + 1})`
).join("\n")

export default function CodeBlockDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full max-w-xl">
          <CodeBlock code={short} filename="lib/total.ts" language="ts" />
        </div>
      </Demo>
      <Demo
        title="Default"
        layout="compare"
        note="Empty, it renders a header with a copy button, and the code."
      >
        <Case label="language" className="w-full max-w-xl">
          <CodeBlock code="npm run build" language="bash" />
        </Case>
        <Case label="neither" className="w-full max-w-xl">
          <CodeBlock code="plain text" />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Content" layout="stack">
          <Case label="wide · scrolls" className="w-full max-w-xl">
            <CodeBlock code={wide} language="ts" />
          </Case>
          <Case label="wrap" className="w-full max-w-xl">
            <CodeBlock code={wide} language="ts">
              <CodeBlockHeader />
              <CodeBlockContent wrap />
            </CodeBlock>
          </Case>
          <Case label="lineNumbers" className="w-full max-w-xl">
            <CodeBlock code={short} filename="lib/total.ts">
              <CodeBlockHeader />
              <CodeBlockContent lineNumbers />
            </CodeBlock>
          </Case>
          <Case label="wrap · lineNumbers" className="w-full max-w-xl">
            <CodeBlock code={`${short}\n\n${wide}`} filename="lib/api.ts">
              <CodeBlockHeader />
              <CodeBlockContent wrap lineNumbers />
            </CodeBlock>
          </Case>
          <Case
            label="long path · folders give way"
            className="w-full max-w-60"
          >
            <CodeBlock
              code={short}
              filename="components/invoices/invoice-total-summary.ts"
            />
          </Case>
          <Case label="max-h-48" className="w-full max-w-xl">
            <CodeBlock code={long} filename="log.ts" className="max-h-48">
              <CodeBlockHeader />
              <CodeBlockContent lineNumbers />
            </CodeBlock>
          </Case>
        </Pattern>
        <Pattern title="Parts" layout="stack">
          <Case label="no header" className="w-full max-w-xl">
            <CodeBlock code={short}>
              <CodeBlockContent />
            </CodeBlock>
          </Case>
          <Case label="own header" className="w-full max-w-xl">
            <CodeBlock code="npm install acme" language="bash">
              <CodeBlockHeader>
                <CodeBlockTitle>Terminal</CodeBlockTitle>
                <CodeBlockCopy size="xs" label="Copy">
                  Copy
                </CodeBlockCopy>
              </CodeBlockHeader>
              <CodeBlockContent />
            </CodeBlock>
          </Case>
          <Case label="highlighted children" className="w-full max-w-xl">
            <CodeBlock code={'const status = "open"'} language="ts">
              <CodeBlockHeader />
              <CodeBlockContent>
                <span className="text-info">const</span> status ={" "}
                <span className="text-success">&quot;open&quot;</span>
              </CodeBlockContent>
            </CodeBlock>
          </Case>
          <Case
            label="bare · children with their own code element"
            className="w-full max-w-xl"
          >
            <CodeBlock code={'const status = "open"'} language="ts">
              <CodeBlockHeader />
              <CodeBlockContent bare>
                <code className="text-info">
                  const status = &quot;open&quot;
                </code>
              </CodeBlockContent>
            </CodeBlock>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
