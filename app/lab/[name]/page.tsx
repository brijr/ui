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

async function getDescription(entry: LabEntry) {
  const items = (await loadRegistry()).items
  return (
    entry.description ??
    items?.find((item) => item.name === entry.name)?.description
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const entry = getLabEntry(name)
  if (!entry) return {}

  return { title: entry.title, description: await getDescription(entry) }
}

export default async function Page({ params }: Props) {
  const { name } = await params
  const entry = getLabEntry(name)
  if (!entry) notFound()

  return (
    <LabPage
      href={`/lab/${name}`}
      title={entry.title}
      command={installCommand(entry)}
      lead={await getDescription(entry)}
      pin={entry.pin}
    >
      <LabDemo name={name} />
    </LabPage>
  )
}
