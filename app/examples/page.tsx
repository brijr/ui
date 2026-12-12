import { readFile } from "node:fs/promises"
import path from "node:path"
import type { Metadata } from "next"

import { LabPage } from "@/components/lab/chrome"
import { ExampleTile } from "@/components/lab/example-tile"
import { exampleGroups, type Example } from "@/components/lab/examples"
import s from "@/components/lab/page.module.css"
import { LabSection } from "@/components/lab/section"
import { OverlayHost } from "@/components/ui/overlay-host"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Examples",
  description: "Small pieces of an app, built only from the kit.",
}

// The page is built once, so every file is read then and not per request.
export const dynamic = "force-static"

function readSource(name: string) {
  return readFile(
    path.join(process.cwd(), "components/lab/examples", `${name}.tsx`),
    "utf8"
  )
}

async function Tile({ example }: { example: Example }) {
  const { name, title, Component } = example

  return (
    <ExampleTile name={name} title={title} code={await readSource(name)}>
      <Component />
    </ExampleTile>
  )
}

export default function Page() {
  return (
    <LabPage
      href="/examples"
      title="Examples"
      headings={exampleGroups.map((group) => group.title)}
      lead="Try a working example, then copy its source and connect your data."
    >
      {exampleGroups.map(({ title, columns }) => (
        <LabSection key={title} title={title}>
          <div
            className={cn(
              s.spanAll,
              "grid items-start gap-x-8 gap-y-10 lg:grid-cols-2"
            )}
          >
            {columns.map((column, index) => (
              <div key={index} className="flex min-w-0 flex-col gap-8">
                {column.map((example) => (
                  <Tile key={example.name} example={example} />
                ))}
              </div>
            ))}
          </div>
        </LabSection>
      ))}
      <OverlayHost />
    </LabPage>
  )
}
