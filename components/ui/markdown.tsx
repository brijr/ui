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
  /** Shows a blinking caret at the end while more is on its way. */
  streaming?: boolean
}) {
  return renderElement(
    "div",
    {
      "data-slot": "markdown",
      "data-streaming": streaming || undefined,
      className: cn(
        "w-full min-w-0 text-sm leading-relaxed wrap-break-word whitespace-normal",
        // Space between blocks, and inside quotes and list items.
        "[&_blockquote>*+*]:mt-2 [&_li>*+:is(p,h1,h2,h3,h4,h5,h6)]:mt-2 [&_li>:is(ol,ul)]:mt-1 [&_li>:is(pre,figure,blockquote,div)]:mt-2 [&>*+*]:mt-4 [&>*+:is(h1,h2,h3,h4,h5,h6)]:mt-6 [&>:is(h1,h2,h3,h4,h5,h6)+*]:mt-2",
        // Line length. Fences and tables keep the full width.
        "[&>:is(p,ol,ul,blockquote)]:max-w-[36em]",
        // Headings and wrapping.
        "[&_:is(p,li)]:text-pretty [&>:is(h1,h2,h3,h4,h5,h6)]:font-medium [&>:is(h1,h2,h3,h4,h5,h6)]:text-balance [&>h1]:text-xl [&>h1]:leading-snug [&>h1]:tracking-[-0.01em] [&>h2]:text-base [&>h2]:leading-snug",
        // Lists. A checkbox sits where the marker would.
        "[&_:is(li,li>p)>input]:-ms-5 [&_:is(li,li>p)>input]:me-0.5 [&_:is(li,li>p)>input]:size-3.5 [&_li+li]:mt-1 [&_li::marker]:text-muted-foreground [&_li::marker]:tabular-nums [&_li:has(>:is(p,pre,figure,blockquote,div))+li]:mt-2 [&_li:has(>input,>p>input)]:list-none [&_ol]:list-decimal [&_ol]:ps-7 [&_ul]:list-disc [&_ul]:ps-5",
        // Inline.
        "[&_:is(blockquote,del)_:not(pre)>code]:text-foreground [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-foreground/5 [&_:not(pre)>code]:box-decoration-clone [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em] dark:[&_:not(pre)>code]:bg-foreground/10 [&_a:not([data-slot])]:underline [&_a:not([data-slot])]:underline-offset-4 [&_del]:text-muted-foreground [&_del>code]:text-foreground [&_strong]:font-medium",
        // Quotes, rules and images.
        "[&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_blockquote]:text-muted-foreground [&_img]:max-w-full [&_img]:rounded-lg [&_img]:outline-1 [&_img]:-outline-offset-1 [&_img]:outline-black/10 dark:[&_img]:outline-white/10 [&>hr]:border-border",
        // The caret, after the last line of text. It blinks, and holds still under reduced motion.
        "data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:ms-1 data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:inline-block data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:h-[1em] data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:w-0.5 data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:translate-y-[0.15em] data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:bg-current motion-safe:data-streaming:[&_:is(p,h1,h2,h3,h4,h5,h6,li:not(:has(>:is(p,ul,ol,pre,figure,blockquote,div)))):last-child:not(&_:not(:last-child)_*)]:after:animate-caret-blink",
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

/** A code fence as a CodeBlock. Highlighted children and a parser's own `code` component are kept. */
function MarkdownPre({
  children,
}: { children?: React.ReactNode } & FromParser) {
  const code = React.Children.toArray(children).find(
    (child): child is React.ReactElement<CodeProps> =>
      React.isValidElement(child)
  )
  const custom = code !== undefined && typeof code.type !== "string"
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
      <CodeBlockContent bare={custom}>
        {custom ? code : highlighted ? content : undefined}
      </CodeBlockContent>
    </CodeBlock>
  )
}

/** A table that scrolls sideways when it is wider than the text. */
function MarkdownTable({
  className,
  "aria-label": label = "Table",
  render,
  ...props
}: Omit<PartProps<"table">, "className"> & {
  className?: string
} & FromParser) {
  return (
    <ScrollArea
      role="group"
      aria-label={label}
      scrollbar={<ScrollBar orientation="horizontal" />}
      className="w-full"
    >
      {renderElement(
        "table",
        {
          "data-slot": "markdown-table",
          className: cn(
            "w-full text-sm tabular-nums [&_:is(td,th)]:border-b [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-2 [&_:is(td,th)]:text-start [&_:is(td,th)]:align-top [&_:is(td,th):first-child]:ps-0 [&_:is(td,th)[align=center]]:text-center [&_:is(td,th)[align=right]]:text-right [&_td]:min-w-24 [&_th]:font-medium [&_th]:whitespace-nowrap",
            className
          ),
          ...withoutNode(props),
        },
        render
      )}
    </ScrollArea>
  )
}

/** A link. One to another site opens in a new tab and passes nothing along. */
function MarkdownLink({
  className,
  href,
  render,
  ...props
}: Omit<PartProps<"a">, "className"> & { className?: string } & FromParser) {
  const external = /^(https?:)?\/\//i.test(href ?? "")

  return renderElement(
    "a",
    {
      "data-slot": "markdown-link",
      href,
      target: external ? "_blank" : undefined,
      rel: external ? "noopener noreferrer nofollow" : undefined,
      className: cn(
        "rounded-sm underline decoration-brand underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:text-muted-foreground",
        className
      ),
      ...withoutNode(props),
    },
    render
  )
}

/**
 * A task list's checkbox. Parsers render it with no name, so it gets one; its
 * checked state already says whether the task is done.
 */
function MarkdownInput(props: React.ComponentProps<"input">) {
  return props.type === "checkbox" ? (
    <input aria-label="Done" {...props} />
  ) : (
    <input {...props} />
  )
}

/** For a parser's `components` option. */
const markdownComponents = {
  a: MarkdownLink,
  input: MarkdownInput,
  pre: MarkdownPre,
  table: MarkdownTable,
}

export {
  Markdown,
  MarkdownInput,
  MarkdownLink,
  MarkdownPre,
  MarkdownTable,
  markdownComponents,
}
