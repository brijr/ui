import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

/**
 * Typography for rendered Markdown. It doesn't parse: put your parser's output
 * inside, and pass `markdownComponents` to the parser. Parsers that let HTML
 * through must sanitize it first.
 */
function Markdown({
  className,
  streaming,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  /** Shows a caret at the end while more is on its way. */
  streaming?: boolean
}) {
  return renderElement(
    "div",
    {
      "data-slot": "markdown",
      "data-streaming": streaming || undefined,
      className: cn(
        "w-full min-w-0 text-sm leading-relaxed wrap-break-word [&_:is(ol,ul)]:ps-5 [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em] [&_a:not([data-slot])]:underline [&_a:not([data-slot])]:underline-offset-4 [&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_blockquote]:text-muted-foreground [&_del]:text-muted-foreground [&_img]:max-w-full [&_img]:rounded-lg [&_li]:mt-1 [&_li::marker]:text-muted-foreground [&_li>:is(ol,ul)]:mt-1 [&_ol]:list-decimal [&_strong]:font-medium [&_ul]:list-disc [&_ul:has(>li>input)]:list-none [&_ul:has(>li>input)]:ps-0 [&>*+*]:mt-4 [&>*+:is(h1,h2,h3,h4,h5,h6)]:mt-6 [&>:is(h1,h2,h3,h4,h5,h6)]:font-medium [&>:is(h1,h2,h3,h4,h5,h6)+*]:mt-2 [&>h1]:text-lg [&>h1]:tracking-tight [&>h2]:text-base [&>hr]:border-border",
        "data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:ms-1 data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:inline-block data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:h-[1em] data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:w-0.5 data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:translate-y-[0.15em] data-streaming:[&>:is(ol,ul):last-child>li:last-child]:after:bg-current data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:ms-1 data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:inline-block data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:h-[1em] data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:w-0.5 data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:translate-y-[0.15em] data-streaming:[&>:is(p,h1,h2,h3,h4,h5,h6):last-child]:after:bg-current",
        className
      ),
      ...props,
    },
    render
  )
}

// Parsers such as react-markdown add their syntax `node`. It isn't an attribute.
type FromParser = { node?: unknown }

function withoutNode<T extends FromParser>(props: T): Omit<T, "node"> {
  const rest = { ...props }
  delete rest.node
  return rest
}

type CodeProps = { className?: string; children?: React.ReactNode }

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textOf).join("")
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return textOf(node.props.children)
  }
  return ""
}

/** A code fence as a CodeBlock. Highlighted children are kept. */
function MarkdownPre({
  children,
}: Omit<React.ComponentProps<"pre">, "ref"> & FromParser) {
  const code = React.Children.toArray(children).find((child) =>
    React.isValidElement<CodeProps>(child)
  ) as React.ReactElement<CodeProps> | undefined
  const content = code ? code.props.children : children
  const language = /(?:^|\s)language-(\S+)/.exec(
    code?.props.className ?? ""
  )?.[1]
  const highlighted = React.Children.toArray(content).some((child) =>
    React.isValidElement(child)
  )

  return (
    <CodeBlock code={textOf(content).replace(/\n$/, "")} language={language}>
      <CodeBlockHeader />
      <CodeBlockContent>{highlighted ? content : undefined}</CodeBlockContent>
    </CodeBlock>
  )
}

/** A table that scrolls sideways when it is wider than the text. */
function MarkdownTable({
  className,
  ...props
}: React.ComponentProps<"table"> & FromParser) {
  return (
    <ScrollArea
      role="group"
      aria-label="Table"
      scrollbar={<ScrollBar orientation="horizontal" />}
      className="w-full"
    >
      <table
        data-slot="markdown-table"
        className={cn(
          "w-full text-sm [&_:is(td,th)]:border-b [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-2 [&_:is(td,th)]:text-start [&_:is(td,th)]:align-top [&_:is(td,th):first-child]:ps-0 [&_:is(td,th)[align=right]]:text-end [&_th]:font-medium [&_th]:whitespace-nowrap",
          className
        )}
        {...withoutNode(props)}
      />
    </ScrollArea>
  )
}

/** A link. One to another site opens in a new tab and passes nothing along. */
function MarkdownLink({
  className,
  href,
  ...props
}: React.ComponentProps<"a"> & FromParser) {
  const external = /^(https?:)?\/\//i.test(href ?? "")

  return (
    <a
      data-slot="markdown-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer nofollow" : undefined}
      className={cn(
        "rounded-sm underline underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...withoutNode(props)}
    />
  )
}

/** For a parser's `components` option. */
const markdownComponents = {
  a: MarkdownLink,
  pre: MarkdownPre,
  table: MarkdownTable,
}

export {
  Markdown,
  MarkdownLink,
  MarkdownPre,
  MarkdownTable,
  markdownComponents,
}
