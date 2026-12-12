"use client"

import { useEffect, useState } from "react"

// The raw file and Copy work immediately, including offline. Only the open
// dialog requests color markup. Never replace a selection or inject a
// response that doesn't match the server's SHA-256 digest.
export function HighlightedSource({
  code,
  url,
  integrity,
}: {
  code: string
  url: string
  integrity: string
}) {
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
