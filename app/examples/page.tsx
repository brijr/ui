import { readFile } from "node:fs/promises"
import path from "node:path"
import type { Metadata } from "next"
import Link from "next/link"

import { ExampleTile } from "@/components/lab/example-tile"
import { exampleGroups, type Example } from "@/components/lab/examples"
import { LabFrame, LabSection } from "@/components/style-lab"
import s from "@/components/style-lab.module.css"
import { ThemeToggle } from "@/components/theme-toggle"
import { OverlayHost } from "@/components/ui/overlay-host"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Examples · brijr/ui" }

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
    <LabFrame>
      <header className={s.header}>
        <p className={cn(s.label, "text-sm font-medium")}>
          <Link className="underline-offset-4 hover:underline" href="/">
            Lab
          </Link>
        </p>
        <div className={s.body}>
          <div className={cn(s.lead, "flex flex-col gap-2")}>
            <h1 className="text-lg font-medium tracking-tight">Examples</h1>
            <p className="text-sm text-pretty text-muted-foreground">
              Small pieces of an app, built only from the kit. They all work.
              Copy the code and change it.
            </p>
          </div>
          <div className={s.toggle}>
            <ThemeToggle />
          </div>
        </div>
      </header>
      {exampleGroups.map(({ title, columns }) => (
        <LabSection key={title} title={title}>
          <div
            className={cn(
              s.spanAll,
              "grid items-start gap-x-6 gap-y-8 lg:grid-cols-2"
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
    </LabFrame>
  )
}
