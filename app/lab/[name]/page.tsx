import { readFile } from "node:fs/promises"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { loadRegistry } from "shadcn/registry"

import { installCommand, LabPage } from "@/components/lab/chrome"
import {
  getLabEntry,
  labEntries,
  type LabEntry,
} from "@/components/lab/entries"
import { LabDemo } from "@/components/lab/lab-demo"

type Props = { params: Promise<{ name: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return labEntries.map(({ name }) => ({ name }))
}

async function getItem(entry: LabEntry) {
  return (await loadRegistry()).items?.find((item) => item.name === entry.name)
}

async function getDescription(entry: LabEntry) {
  return entry.description ?? (await getItem(entry))?.description
}

/** The component's first file, or the page itself for an example. */
async function getSource(entry: LabEntry) {
  if (entry.parts) return `components/lab/demos/${entry.name}.tsx`
  return (await getItem(entry))?.files?.[0]?.path
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const entry = getLabEntry(name)
  if (!entry) return {}

  return { title: entry.title, description: await getDescription(entry) }
}

// Demo titles are static strings. Read them once at build time so the outline
// ships with the HTML without importing the client demo into the server graph.
// The cold-load suite compares each link with the actual rendered heading.
async function demoTitles(name: string) {
  const source = await readFile(`components/lab/demos/${name}.tsx`, "utf8")
  return Array.from(
    source.matchAll(/<Demo\s+[^>]*?\btitle="([^"]+)"/g),
    (match) => match[1]
  )
}

export default async function Page({ params }: Props) {
  const { name } = await params
  const entry = getLabEntry(name)
  if (!entry) notFound()

  return (
    <LabPage
      href={`/lab/${name}`}
      title={entry.title}
      headings={entry.fill ? undefined : await demoTitles(entry.name)}
      command={installCommand(entry)}
      lead={await getDescription(entry)}
      pin={entry.pin}
      fill={entry.fill}
      source={await getSource(entry)}
    >
      <LabDemo name={name} />
    </LabPage>
  )
}
