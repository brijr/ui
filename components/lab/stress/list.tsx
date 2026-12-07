"use client"

import { fixtures } from "."
import type { Dataset } from "./types"

/** Renders the fixtures on the client, where their data and state live. */
export function StressList({ data, only }: { data: Dataset; only?: string[] }) {
  const shown = only
    ? fixtures.filter((fixture) => only.includes(fixture.name))
    : fixtures

  return shown.map(({ name, title, Render }) => (
    <section
      key={name}
      id={name}
      data-stress={name}
      className="flex flex-col gap-4 border-b px-4 py-8 sm:px-8"
    >
      <h2 className="font-mono text-xs text-muted-foreground">{title}</h2>
      <Render data={data} />
    </section>
  ))
}
