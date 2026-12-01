"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { CopyButton } from "@/components/ui/copy-button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

type CodeBlockContextValue = {
  code: string
  filename?: string
  language?: string
}

const CodeBlockContext = React.createContext<CodeBlockContextValue>({
  code: "",
})

/**
 * A block of code. Empty, it renders a header with a copy button, and the code.
 * It doesn't highlight: give `CodeBlockContent` your highlighter's output.
 */
function CodeBlock({
  className,
  code,
  filename,
  language,
  children,
  render,
  ...props
}: Omit<PartProps<"figure">, "className"> & {
  className?: string
  /** The source, for copying and for the default content. */
  code: string
  filename?: string
  language?: string
}) {
  const context = React.useMemo(
    () => ({ code, filename, language }),
    [code, filename, language]
  )

  return (
    <CodeBlockContext.Provider value={context}>
      {renderElement(
        "figure",
        {
          "data-slot": "code-block",
          "data-language": language,
          className: cn(
            "flex w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground",
            className
          ),
          ...props,
          children: children ?? (
            <>
              <CodeBlockHeader />
              <CodeBlockContent />
            </>
          ),
        },
        render
      )}
    </CodeBlockContext.Provider>
  )
}

function CodeBlockHeader({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"figcaption">, "className"> & { className?: string }) {
  return renderElement(
    "figcaption",
    {
      "data-slot": "code-block-header",
      className: cn(
        "flex min-h-9 shrink-0 items-center gap-2 border-b py-1 pr-1 pl-3 text-xs text-muted-foreground",
        className
      ),
      ...props,
      children: children ?? (
        <>
          <CodeBlockTitle />
          <CodeBlockCopy />
        </>
      ),
    },
    render
  )
}

/** The filename, or the language when there is none. */
function CodeBlockTitle({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"span">, "className"> & { className?: string }) {
  const { filename, language } = React.useContext(CodeBlockContext)

  return renderElement(
    "span",
    {
      "data-slot": "code-block-title",
      className: cn("min-w-0 flex-1 truncate font-mono", className),
      ...props,
      children: children ?? filename ?? language,
    },
    render
  )
}

function CodeBlockCopy({
  label = "Copy code",
  size = "icon-xs",
  ...props
}: Omit<React.ComponentProps<typeof CopyButton>, "value">) {
  const { code } = React.useContext(CodeBlockContext)

  return <CopyButton value={code} label={label} size={size} {...props} />
}

/** The code, or a highlighter's output as children. */
function CodeBlockContent({
  className,
  children,
  wrap,
  lineNumbers,
  ...props
}: Omit<React.ComponentProps<"pre">, "ref"> & {
  /** Wraps long lines instead of scrolling. */
  wrap?: boolean
  /** Numbers each line. Highlighted children need one `data-line` element per line. */
  lineNumbers?: boolean
}) {
  const { code, filename, language } = React.useContext(CodeBlockContext)

  return (
    <ScrollArea
      role="group"
      aria-label={filename ?? language ?? "Code"}
      scrollbar={
        <>
          <ScrollBar orientation="horizontal" />
          <ScrollBar />
        </>
      }
      className="grid min-h-0 grid-rows-[minmax(0,1fr)]"
    >
      <pre
        data-slot="code-block-content"
        data-wrap={wrap || undefined}
        data-line-numbers={lineNumbers || undefined}
        dir="ltr"
        translate="no"
        className={cn(
          "group/code p-3 font-mono text-[0.8125rem] leading-relaxed [tab-size:2] [counter-reset:line] data-wrap:wrap-anywhere data-wrap:whitespace-pre-wrap data-line-numbers:[&_[data-line]]:before:me-4 data-line-numbers:[&_[data-line]]:before:inline-block data-line-numbers:[&_[data-line]]:before:w-[2ch] data-line-numbers:[&_[data-line]]:before:text-right data-line-numbers:[&_[data-line]]:before:text-muted-foreground data-line-numbers:[&_[data-line]]:before:content-[counter(line)] data-line-numbers:[&_[data-line]]:before:select-none data-line-numbers:[&_[data-line]]:before:[counter-increment:line]",
          className
        )}
        {...props}
      >
        <code>{children ?? (lineNumbers ? <Lines code={code} /> : code)}</code>
      </pre>
    </ScrollArea>
  )
}

function Lines({ code }: { code: string }) {
  return code.split("\n").map((line, index, lines) => (
    <span key={index} data-line="">
      {line}
      {index < lines.length - 1 ? "\n" : null}
    </span>
  ))
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockCopy,
  CodeBlockContent,
}
