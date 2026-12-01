import Link from "next/link"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { LabSection } from "../style-lab"
import s from "../style-lab.module.css"
import { labEntries, type LabEntry } from "./demos"
import { LabNav } from "./nav"
import { PinToggle } from "./pin"

type Neighbour = { href: string; title: string }

const toNeighbour = (entry: LabEntry): Neighbour => ({
  href: `/lab/${entry.name}`,
  title: entry.title,
})

const components = labEntries.filter((entry) => !entry.parts)
const examples = labEntries.filter((entry) => entry.parts)

const navGroups = [
  {
    title: "Examples",
    items: [
      { href: "/examples", title: "Small pieces" },
      ...examples.map(toNeighbour),
    ],
  },
  { title: "Components", items: components.map(toNeighbour) },
]

/** The pages before and after a component. The overview comes before the first. */
function getNeighbours(entry: LabEntry): {
  previous: Neighbour
  next?: Neighbour
} {
  const index = labEntries.indexOf(entry)
  const before = labEntries[index - 1]
  const after = labEntries[index + 1]

  return {
    previous: before ? toNeighbour(before) : { href: "/", title: "Overview" },
    next: after ? toNeighbour(after) : undefined,
  }
}

/** Wraps every page with the lab navigation. */
export function LabShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:flex">
      <LabNav groups={navGroups} />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}

export function LabComponentHeader({ entry }: { entry: LabEntry }) {
  const { previous, next } = getNeighbours(entry)

  return (
    <header className={s.header}>
      <p className={cn(s.label, "text-sm font-medium")}>
        <Link className="underline-offset-4 hover:underline" href="/">
          Lab
        </Link>
      </p>
      <div className={s.body}>
        <div
          className={cn(
            s.spanAll,
            "flex flex-wrap items-start justify-between gap-x-4 gap-y-3"
          )}
        >
          <div className="flex min-w-0 flex-1 basis-64 flex-col gap-2">
            <h1 className="text-lg font-medium tracking-tight">
              {entry.title}
            </h1>
            <pre className="overflow-x-auto font-mono text-xs text-muted-foreground">
              npx shadcn@latest add{" "}
              {(entry.parts ?? [entry.name])
                .map((name) => `@brijr/${name}`)
                .join(" ")}
            </pre>
          </div>
          <div className="flex items-center gap-1">
            {entry.pin ? <PinToggle /> : null}
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Previous: ${previous.title}`}
              render={<Link href={previous.href} prefetch={false} />}
            >
              <ChevronLeftIcon />
            </Button>
            {next ? (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Next: ${next.title}`}
                render={<Link href={next.href} prefetch={false} />}
              >
                <ChevronRightIcon />
              </Button>
            ) : (
              <Button variant="ghost" size="icon-sm" aria-label="Next" disabled>
                <ChevronRightIcon />
              </Button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

/** Previous and next links for the foot of a component page. */
export function LabPager({ entry }: { entry: LabEntry }) {
  const { previous, next } = getNeighbours(entry)

  return (
    <nav aria-label="Previous and next page" className={s.section}>
      <div className={s.body}>
        <div className={cn(s.spanAll, "flex justify-between gap-4")}>
          <Link
            href={previous.href}
            prefetch={false}
            className="group flex flex-col gap-1 text-sm"
          >
            <span className="font-mono text-xs text-muted-foreground">
              Previous
            </span>
            <span className="font-medium underline-offset-4 group-hover:underline">
              {previous.title}
            </span>
          </Link>
          {next ? (
            <Link
              href={next.href}
              prefetch={false}
              className="group flex flex-col items-end gap-1 text-sm"
            >
              <span className="font-mono text-xs text-muted-foreground">
                Next
              </span>
              <span className="font-medium underline-offset-4 group-hover:underline">
                {next.title}
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  )
}

/** Links to every page, for the overview. */
export function LabIndex() {
  return navGroups.map((group) => (
    <LabSection key={group.title} title={group.title}>
      {group.items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          prefetch={false}
          className={cn(
            s.span3,
            "text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          )}
        >
          {item.title}
        </Link>
      ))}
    </LabSection>
  ))
}
