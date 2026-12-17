import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { ComponentTiles } from "./component-tiles"
import { EarlyPress } from "./early-press"
import { labExamples, labGroups, type LabEntry } from "./entries"
import { LabNav } from "./nav"
import { LabPageFrame } from "./page-frame"
import s from "./page.module.css"
import { PinToggle } from "./pin"
import { SampleCode } from "./sample-code"
import { ReferenceShelf } from "./reference-shelf"

type PageLink = { href: string; title: string }

const toLink = (entry: LabEntry): PageLink => ({
  href: `/lab/${entry.name}`,
  title: entry.title,
})

const navPages = [
  { href: "/", title: "Overview" },
  { href: "/foundations", title: "Foundations" },
  { href: "/examples", title: "Examples" },
  { href: "/screens", title: "Screens" },
  ...labExamples.map(toLink),
]

const navGroups = labGroups.map((group) => ({
  title: group.title,
  items: group.entries.map(toLink),
}))

const featured = [
  "button",
  "input",
  "select",
  "dialog",
  "file-input",
  "table",
  "auto-height",
  "prompt-input",
]
const directory = navGroups.flatMap((group) => group.items)
const highlights = featured.map((name) =>
  directory.find((item) => item.href === "/lab/" + name)!
)

/** The pages before and after one, in the order the navigation lists them. */
function getNeighbours(href: string): { previous?: PageLink; next?: PageLink } {
  const all = [...navPages, ...navGroups.flatMap((group) => group.items)]
  const index = all.findIndex((page) => page.href === href)
  return { previous: all[index - 1], next: all[index + 1] }
}

/** Wraps every page with the lab navigation. */
export function LabShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(s.shell, "lg:flex")}>
      <EarlyPress />
      <a
        href="#main"
        className="fixed top-2 left-2 z-20 -translate-y-16 rounded-md bg-background px-3 py-2 text-sm shadow-(--elevation-popup) outline-none focus:translate-y-0 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Skip to content
      </a>
      <LabNav pages={navPages} groups={navGroups} />
      <main
        id="main"
        tabIndex={-1}
        className={cn(s.safeInline, "min-w-0 flex-1 outline-none")}
      >
        {children}
      </main>
    </div>
  )
}

const repo = "https://github.com/brijr/ui/blob/main"

export function installCommand(entry: LabEntry) {
  const names = entry.parts ?? [entry.name]
  return `npx shadcn@latest add ${names.map((name) => `@brijr/${name}`).join(" ")}`
}

function PagerLink({
  label,
  page,
  className,
}: {
  label: string
  page: PageLink
  className?: string
}) {
  return (
    <Link
      href={page.href}
      prefetch={false}
      className={cn(
        "group flex flex-col gap-1 rounded-sm text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <span className="text-muted-foreground">{label}</span>
      <span className="decoration-brand underline-offset-4 group-hover:underline group-active:underline">
        {page.title}
      </span>
    </Link>
  )
}

/** A page in the navigation, with links to the pages before and after it. */
export function LabPage({
  href,
  title,
  command,
  headings,
  lead,
  pin = false,
  source,
  wide = false,
  fill = false,
  children,
}: {
  href: string
  title: string
  command?: string
  headings?: string[]
  lead?: React.ReactNode
  /** Shows the button that holds the page's popups open. */
  pin?: boolean
  /** The file the page shows, from the root of the repo. */
  source?: string
  /** A wall of tiles: the full width beside the nav, with no outline. */
  wide?: boolean
  /** An app that fills the window under a slim title bar, with no pager. */
  fill?: boolean
  children: React.ReactNode
}) {
  const { previous, next } = getNeighbours(href)

  return (
    <LabPageFrame
      overview={href === "/"}
      wide={wide}
      fill={fill}
      title={title}
      command={command}
      headings={headings}
      lead={lead}
      source={
        source ? (
          <Button
            variant="ghost"
            size="sm"
            render={
              <a href={`${repo}/${source}`} title={`${source} on GitHub`} />
            }
          >
            Source
          </Button>
        ) : null
      }
      actions={
        <>
          {pin ? <PinToggle /> : null}
          {/* A page that fills the window has no samples to copy. */}
          {href.startsWith("/lab/") && !fill && (
            <SampleCode name={href.slice(5)} title={title} />
          )}
        </>
      }
    >
      {children}
      {href !== "/" && !fill && (
        <nav aria-label="Previous and next page" className={s.pager}>
          <div className="flex justify-between gap-4">
            {previous ? <PagerLink label="Previous" page={previous} /> : null}
            {next ? (
              <PagerLink
                label="Next"
                page={next}
                className="ms-auto items-end text-end"
              />
            ) : null}
          </div>
        </nav>
      )}
    </LabPageFrame>
  )
}

function Directory({ items }: { items: PageLink[] }) {
  return (
    <div className="-mx-2 grid grid-cols-2 gap-x-2 sm:grid-cols-4">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          prefetch={false}
          className="group flex min-h-9 min-w-0 items-center justify-between gap-1 rounded-md px-2 text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted pointer-coarse:min-h-11"
        >
          {item.title}
          <ChevronRightIcon
            aria-hidden
            className="size-3.5 shrink-0 text-muted-foreground rtl:rotate-180 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100"
          />
        </Link>
      ))}
    </div>
  )
}

export function LabIndex() {
  return (
    <ReferenceShelf
      id="components"
      title="Components"
      action={`All ${directory.length} components`}
      preview={<ComponentTiles items={highlights} />}
    >
      <Directory
        items={directory
          .filter((item) => !highlights.includes(item))
          .toSorted((a, b) => a.title.localeCompare(b.title))}
      />
    </ReferenceShelf>
  )
}
