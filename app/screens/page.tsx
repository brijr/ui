import type { Metadata } from "next"

import { LabPage } from "@/components/lab/chrome"
import { screens } from "@/components/lab/screens/catalog"
import { Gallery } from "./gallery"
import { readScreenSource } from "./source"

export const metadata: Metadata = {
  title: "Screens",
  description: "Ten full screens built only from the kit.",
}

export default async function Screens() {
  const sources = await Promise.all(
    screens.map(
      async ({ name }) => [name, await readScreenSource(name)] as const
    )
  )
  return (
    <LabPage
      href="/screens"
      title="Screens"
      wide
      lead="Ten full screens built only from the kit. Pick one to see how it is put together, then open it or copy its code."
    >
      <Gallery
        sources={
          Object.fromEntries(sources) as Record<
            (typeof screens)[number]["name"],
            string
          >
        }
      />
    </LabPage>
  )
}
