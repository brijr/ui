"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"
import { PromptInput } from "@/components/ui/prompt-input"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const devices = [{ value: "laptop", label: "Laptop" }]

const people = [
  ["Ada", "Owner"],
  ["Grace", "Editor"],
]

/** A wider part, at a width that still fits a phone's tile at 75%. */
function Wide({ children }: { children: React.ReactNode }) {
  return <div className="w-52 shrink-0">{children}</div>
}

/** Each featured component, drawn with the kit at rest. */
const previews: Record<string, React.ReactNode> = {
  button: (
    <div className="flex gap-2">
      <Button size="sm">Save</Button>
      <Button size="sm" variant="outline">
        Cancel
      </Button>
    </div>
  ),
  input: <Input placeholder="you@example.com" className="w-40" />,
  select: (
    <Select items={devices} defaultValue="laptop">
      <SelectTrigger className="w-36" aria-label="Device">
        <SelectValue />
      </SelectTrigger>
    </Select>
  ),
  dialog: (
    <div className="flex w-44 flex-col gap-1 rounded-xl bg-popover p-3 text-xs text-popover-foreground shadow-(--elevation-overlay)">
      <p className="text-sm">Delete project?</p>
      <p className="text-muted-foreground">This can’t be undone.</p>
      <div className="mt-2 flex justify-end gap-1.5">
        <Button size="xs" variant="ghost">
          Cancel
        </Button>
        <Button size="xs" variant="destructive">
          Delete
        </Button>
      </div>
    </div>
  ),
  "file-input": (
    <Wide>
      <FileInput />
    </Wide>
  ),
  table: (
    <Wide>
      <div className="rounded-lg bg-card px-2 shadow-(--elevation-control)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {people.map(([name, role]) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell>{role}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Wide>
  ),
  "auto-height": (
    <div className="flex w-40 flex-col gap-2 rounded-lg bg-card p-3 shadow-(--elevation-control)">
      <span className="h-1.5 w-3/4 rounded-full bg-muted-foreground/30" />
      <span className="h-1.5 w-full rounded-full bg-muted-foreground/30" />
      <span className="h-1.5 w-1/2 rounded-full bg-muted-foreground/15" />
      <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
        Show more
        <ChevronDownIcon aria-hidden className="size-3" />
      </span>
    </div>
  ),
  "prompt-input": (
    <Wide>
      <PromptInput />
    </Wide>
  ),
}

/**
 * The featured components as tiles, like the screen studies: a small
 * preview above the name. The name is the link and covers the whole tile,
 * so the preview's controls never sit inside it; they are inert and hidden
 * from assistive technology.
 */
export function ComponentTiles({
  items,
}: {
  items: { href: string; title: string }[]
}) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
      {items.map(({ href, title }) => (
        <div
          key={href}
          className="relative flex min-w-0 flex-col gap-2.5 text-sm"
        >
          <div
            aria-hidden
            inert
            className="flex aspect-3/2 items-center justify-center overflow-hidden rounded-md border bg-muted select-none"
          >
            {/* Drawn at full size, then shrunk as a whole, so every
                preview keeps the kit's proportions at one scale. */}
            <div className="shrink-0 scale-75">
              {previews[href.slice("/lab/".length)]}
            </div>
          </div>
          <Link
            href={href}
            prefetch={false}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-md hover:underline hover:underline-offset-4 focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {title}
          </Link>
        </div>
      ))}
    </div>
  )
}
