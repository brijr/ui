import { readFile } from "node:fs/promises"
import { PairedType } from "./paired-type"
import { CopyButton } from "@/components/ui/copy-button"

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"

const samples = [
  ["Display", "36/38", "text-4xl tracking-tighter", "Where the sky ends"],
  ["Title", "18/21", "text-lg tracking-tight", "Horizon Press"],
  ["Section", "16/19", "text-base", "Print specifications"],
  ["Body", "14/17", "text-sm", "Leave a 12 mm margin on each side."],
  ["Compact", "13/16", "text-[0.8125rem]/4 tracking-compact", "New file"],
  ["Detail", "12/15", "text-xs text-muted-foreground", "Plate 02 of 07"],
  ["Code", "12/15", "font-mono text-xs", "horizon-dusk.jpg"],
] as const

export async function TypeSpecimen() {
  const source = await readFile("components/lab/paired-type.tsx", "utf8")

  return (
    <div className="flex flex-col gap-3">
      <div className="mb-6 flex flex-col gap-8 border-b pt-5 pb-5">
        <PairedType />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-132 text-sm leading-relaxed text-pretty text-muted-foreground">
            <span className="block text-foreground">
              Same size, same weight.
            </span>
            Let color distinguish the supporting line.
          </p>
          <CopyButton value={source} showStatus variant="outline" size="sm">
            Copy type pairing
          </CopyButton>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Inter Regular · Size / line height in pixels
      </p>
      <dl className="divide-y">
        {samples.map(([role, metrics, classes, example]) => (
          <div
            key={role}
            className="relative grid gap-1.5 py-4 pe-12 sm:grid-cols-3 sm:items-baseline"
          >
            <dt className="flex gap-3 text-sm text-muted-foreground">
              <span className="w-14">{role}</span>
              <span className="tabular-nums">{metrics}</span>
            </dt>
            <dd className="min-w-0 sm:col-span-2">
              <p className={classes}>{example}</p>
              <span className="absolute inset-y-0 end-0 flex items-center">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <CopyButton
                        value={classes}
                        label={`Copy ${role.toLowerCase()} classes`}
                        copiedLabel={`${role} classes copied`}
                      />
                    }
                  />
                  <TooltipContent align="end">
                    <code className="font-mono text-xs">{classes}</code>
                  </TooltipContent>
                </Tooltip>
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="max-w-132 text-sm text-pretty text-muted-foreground">
        Small labels have more room between letters. Use tight tracking for
        titles and tighter tracking for display lines. Geist Mono keeps its
        natural spacing.
      </p>
    </div>
  )
}
