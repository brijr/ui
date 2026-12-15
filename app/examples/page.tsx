import { readFile } from "node:fs/promises"
import path from "node:path"
import type { Metadata } from "next"

import { LabPage } from "@/components/lab/chrome"
import { ExampleTile } from "@/components/lab/example-tile"
import { exampleWall, type Example } from "@/components/lab/examples"
import { OverlayHost } from "@/components/ui/overlay-host"

import s from "./wall.module.css"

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

function Lane({ examples }: { examples: Example[] }) {
  return (
    <div className={s.lane}>
      {examples.map((example) => (
        <Tile key={example.name} example={example} />
      ))}
    </div>
  )
}

export default function Page() {
  const [first, second] = exampleWall.columns

  return (
    <LabPage href="/examples" title="Examples" wide>
      {/* Each example titles its own card one level down. */}
      <h2 className="sr-only">All examples</h2>
      <div className={s.wall}>
        <div className={s.lanes}>
          <Lane examples={first} />
          <Lane examples={second} />
          <div className={s.last}>
            {exampleWall.last.map((examples, index) => (
              <Lane key={index} examples={examples} />
            ))}
          </div>
        </div>
      </div>
      <OverlayHost />
    </LabPage>
  )
}
