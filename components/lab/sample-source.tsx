"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockContent,
  CodeBlockCopy,
} from "@/components/ui/code-block"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

type Sample = { title: string; code: string; parts: string[] }

export default function SampleSource({ name }: { name: string }) {
  const [samples, setSamples] = React.useState<Sample[]>()
  const [attempt, retry] = React.useReducer((i: number) => i + 1, 0)
  const [selected, select] = React.useState("")
  React.useEffect(() => {
    const request = new AbortController()
    async function load() {
      try {
        const result = await fetch("/snippets/" + name + ".json", {
          signal: request.signal,
        })
        if (!result.ok) throw new Error()
        const list: Sample[] = await result.json()
        if (!request.signal.aborted) setSamples(list)
      } catch {
        if (!request.signal.aborted) setSamples([])
      }
    }
    void load()
    return () => request.abort()
  }, [name, attempt])
  if (!samples)
    return (
      <div role="status" className="min-h-64 text-sm text-muted-foreground">
        Loading code…
      </div>
    )
  const sample = samples.find((s) => s.title === selected) ?? samples[0]
  if (!sample)
    return (
      <div className="flex items-center gap-3">
        <p role="alert" className="text-sm">
          Couldn’t load the code.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSamples(undefined)
            retry()
          }}
        >
          Try again
        </Button>
      </div>
    )
  const command =
    "npx shadcn@latest add " +
    sample.parts.map((part) => "@brijr/" + part).join(" ")
  const { code } = sample
  const notes = [
    code.includes('from "next/') && "Uses Next.js.",
    code.includes("react-markdown") && "Install react-markdown and remark-gfm.",
    code.includes("next-themes") && "Mount ThemeProvider from next-themes.",
    code.includes("/lab/art/") && "Replace the sample images with your own.",
    sample.parts.includes("toast") &&
      !code.includes("<OverlayHost") &&
      "Mount OverlayHost once in your app.",
  ]
    .filter(Boolean)
    .join(" ")
  return (
    <div className="grid min-h-0 min-w-0 grid-cols-1 gap-3">
      {samples.length > 1 && (
        <Select
          value={sample.title}
          onValueChange={(value) => value && select(value)}
        >
          <SelectTrigger aria-label="Demonstration" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {samples.map((s) => (
              <SelectItem key={s.title} value={s.title}>
                {s.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      <CodeBlock code={command} language="bash">
        <CodeBlockHeader>
          <span className="flex-1 text-xs text-muted-foreground">Install</span>
          <CodeBlockCopy label="Copy dependencies" />
        </CodeBlockHeader>
        <CodeBlockContent wrap />
      </CodeBlock>
      {notes && <p className="text-xs text-muted-foreground">{notes}</p>}
      <CodeBlock
        key={sample.title}
        code={code}
        filename={name + "-example.tsx"}
        language="tsx"
        className="h-80"
      />
    </div>
  )
}
