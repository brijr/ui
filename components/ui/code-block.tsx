"use client"

import * as React from "react"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { CopyButton } from "@/components/ui/copy-button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

type CodeBlockContextValue = {
  code: string
  filename?: string
  language?: string
}

const CodeBlockContext = React.createContext<CodeBlockContextValue | null>(null)

function useCodeBlock() {
  const context = React.useContext(CodeBlockContext)
  if (!context) throw new Error("CodeBlock parts go inside a CodeBlock.")
  return context
}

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
        "flex min-h-9 shrink-0 items-center gap-2 border-b py-1 ps-3 pe-1 text-xs text-muted-foreground pointer-coarse:min-h-11.25 pointer-coarse:pe-2",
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
}: Omit<PartProps<"span">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
}) {
  const { filename, language } = useCodeBlock()
  const title = children ?? filename ?? language
  // A long path gives up its folders first, so the file's own name shows,
  // and a long name loses its middle, not its extension.
  const path = children == null ? filename : undefined
  const slash = path ? path.lastIndexOf("/") + 1 : 0
  const folder = path ? path.slice(0, slash) : ""
  const name = path ? path.slice(slash) : ""
  const dot = name.lastIndexOf(".")
  const extension =
    dot > 0 && name.length - dot <= 6 ? name.slice(dot) : undefined
  const split = folder !== "" || extension !== undefined

  return renderElement(
    "span",
    {
      "data-slot": "code-block-title",
      title: typeof title === "string" ? title : undefined,
      dir: path ? "auto" : undefined,
      className: cn(
        "min-w-0 flex-1 truncate font-mono",
        split && "flex",
        className
      ),
      ...props,
      children: split ? (
        <>
          {folder ? <span className="truncate">{folder}</span> : null}
          <span className="flex max-w-full shrink-0">
            <span className="truncate">
              {extension ? name.slice(0, dot) : name}
            </span>
            {extension ? <span className="shrink-0">{extension}</span> : null}
          </span>
        </>
      ) : (
        title
      ),
    },
    render
  )
}

function CodeBlockCopy({
  label = "Copy code",
  size = "icon-xs",
  ...props
}: Omit<React.ComponentProps<typeof CopyButton>, "value">) {
  const { code } = useCodeBlock()

  return <CopyButton value={code} label={label} size={size} {...props} />
}

/** The code, or a highlighter's output as children. */
function CodeBlockContent({
  className,
  children,
  wrap,
  lineNumbers,
  bare,
  "aria-label": label,
  render,
  ...props
}: Omit<PartProps<"pre">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
  /** Wraps long lines instead of scrolling. */
  wrap?: boolean
  /** Numbers each line. Highlighted children need one `data-line` element per line. */
  lineNumbers?: boolean
  /** For children that bring their own `code` element. */
  bare?: boolean
}) {
  const { code, filename, language } = useCodeBlock()
  const content = children ?? (lineNumbers ? <Lines code={code} /> : code)

  return (
    <ScrollArea
      role="group"
      // Code reads left to right, so it starts scrolled to the left on any page.
      dir="ltr"
      aria-label={label ?? filename ?? language ?? "Code"}
      scrollbar={
        <>
          <ScrollBar orientation="horizontal" />
          <ScrollBar />
        </>
      }
      // The figure clips an outer ring.
      className="grid min-h-0 grid-rows-[minmax(0,1fr)] first:rounded-t-[inherit] last:rounded-b-[inherit] *:data-[slot=scroll-area-viewport]:focus-visible:ring-inset"
    >
      {renderElement(
        "pre",
        mergeProps(
          {
            "data-slot": "code-block-content",
            "data-wrap": wrap || undefined,
            "data-line-numbers": lineNumbers || undefined,
            dir: "ltr",
            translate: "no",
            style: lineNumbers
              ? { "--line-digits": digitsOf(code) }
              : undefined,
            className: cn(
              "group/code p-3 font-mono text-[0.8125rem] leading-relaxed [tab-size:2] [counter-reset:line] data-wrap:wrap-anywhere data-wrap:whitespace-pre-wrap",
              "data-line-numbers:[&_[data-line]]:before:me-4 data-line-numbers:[&_[data-line]]:before:inline-block data-line-numbers:[&_[data-line]]:before:w-(--line-digits) data-line-numbers:[&_[data-line]]:before:text-right data-line-numbers:[&_[data-line]]:before:text-muted-foreground data-line-numbers:[&_[data-line]]:before:content-[counter(line)/''] data-line-numbers:[&_[data-line]]:before:select-none data-line-numbers:[&_[data-line]]:before:[counter-increment:line]",
              // A wrapped line hangs past its number.
              "data-wrap:data-line-numbers:[&_[data-line]]:inline-block data-wrap:data-line-numbers:[&_[data-line]]:w-full data-wrap:data-line-numbers:[&_[data-line]]:ps-[calc(var(--line-digits)+1rem)] data-wrap:data-line-numbers:[&_[data-line]]:before:-ms-[calc(var(--line-digits)+1rem)]",
              className
            ),
          },
          { ...props, children: bare ? content : <code>{content}</code> }
        ),
        render
      )}
    </ScrollArea>
  )
}

/** The width of the last line number, at least two digits. */
function digitsOf(code: string) {
  return `${Math.max(2, String(code.split("\n").length).length)}ch`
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
