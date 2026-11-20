import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { LabComponentHeader, LabPager } from "@/components/lab/chrome"
import { getLabEntry, labEntries } from "@/components/lab/demos"
import { LabFrame } from "@/components/style-lab"

type Props = { params: Promise<{ name: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return labEntries.map(({ name }) => ({ name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const entry = getLabEntry(name)
  return { title: entry ? `${entry.title} · brijr/ui` : "brijr/ui" }
}

export default async function Page({ params }: Props) {
  const { name } = await params
  const entry = getLabEntry(name)
  if (!entry) notFound()

  const { Demo } = entry

  return (
    <LabFrame>
      <LabComponentHeader entry={entry} />
      <Demo />
      <LabPager entry={entry} />
    </LabFrame>
  )
}
