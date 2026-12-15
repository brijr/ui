"use client"

import { createContext, useContext, useEffect, useState } from "react"

import { CodeBlock } from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"

// The page sends each file once. Its code block, the color markup and the
// copy button beside the example all read it from here.
const SourceContext = createContext("")

export function Source({
  code,
  children,
}: {
  code: string
  children: React.ReactNode
}) {
  return (
    <SourceContext.Provider value={code}>{children}</SourceContext.Provider>
  )
}

export function SourceCodeBlock(
  props: Omit<React.ComponentProps<typeof CodeBlock>, "code">
) {
  return <CodeBlock {...props} code={useContext(SourceContext)} />
}

export function SourceCopyButton(
  props: Omit<React.ComponentProps<typeof CopyButton>, "value">
) {
  return <CopyButton {...props} value={useContext(SourceContext)} />
}

// The raw file and Copy work immediately, including offline. Only the open
// dialog requests color markup. Never replace a selection or inject a
// response that doesn't match the server's SHA-256 digest.
export function HighlightedSource({
  url,
  integrity,
}: {
  url: string
  integrity: string
}) {
  const code = useContext(SourceContext)
  const [html, setHtml] = useState("")
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const response = await fetch(url, {
        integrity,
        signal: controller.signal,
      })
      if (!response.ok) return
      const markup = await response.text()
      if (!controller.signal.aborted && !window.getSelection()?.toString()) {
        setHtml(markup)
      }
    }
    if ("integrity" in Request.prototype) void load().catch(() => {})
    return () => controller.abort()
  }, [url, integrity])

  return html ? (
    <span
      className="*:text-(--l) dark:*:text-(--d)"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : (
    <span>{code}</span>
  )
}
