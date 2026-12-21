"use client"

import * as React from "react"
import { ArrowUpIcon } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerBody,
} from "@/components/ui/drawer"
import { CopyButton } from "@/components/ui/copy-button"
import { cn } from "@/lib/utils"

import s from "./page.module.css"
import { sectionId } from "./section"
import { usePinned } from "./pin"
import { usePressReady } from "./use-press-ready"

// The title and lead share a size, so the introduction reads as one block.
const introType = "text-lg leading-6"

/** A section's title, with its id when that isn't the title in kebab case. */
export type PageHeading =
  string | { id: string; title: string; nested?: boolean }

/**
 * Every page: a header, a lead, sections in one column, links to each section
 * beside them, and a way back to the top.
 */
export function LabPageFrame({
  overview = false,
  wide = false,
  fill = false,
  title,
  command,
  headings,
  lead,
  source,
  actions,
  children,
}: {
  overview?: boolean
  /** Lets a wall of tiles use the width beside the nav, with no outline. */
  wide?: boolean
  /** An app filling the window: a slim title bar over it, nothing else. */
  fill?: boolean
  title: string
  /** The command that installs what the page shows. */
  command?: string
  headings?: PageHeading[]
  lead?: React.ReactNode
  source?: React.ReactNode
  actions?: React.ReactNode
  children?: React.ReactNode
}) {
  const pinned = usePinned()
  usePressReady("header")
  const pageRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      data-room={pinned || undefined}
      className={cn(s.columns, wide && s.wide, fill && s.fill)}
    >
      <div ref={pageRef} className={s.page}>
        <header data-lab-press="header" className={s.header}>
          <h1 className={cn(introType, "min-w-0 text-foreground")}>{title}</h1>
          <div className="ms-auto flex items-center gap-1 pointer-coarse:gap-2">
            {actions}
            {command && (
              <>
                <div className="hidden items-center gap-2 sm:flex">
                  {source}
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <CopyButton value={command} variant="outline" size="sm">
                          <span className="sr-only">Copy install command</span>
                          <span aria-hidden="true">Install</span>
                        </CopyButton>
                      }
                    />
                    <TooltipContent className="max-w-80">
                      <code className="font-mono text-xs wrap-anywhere">
                        {command}
                      </code>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="sm:hidden">
                  <Drawer>
                    <DrawerTrigger
                      render={<Button size="sm" variant="outline" />}
                    >
                      Install
                    </DrawerTrigger>
                    <DrawerContent showCloseButton initialFocus="content">
                      <DrawerHeader>
                        <DrawerTitle>
                          Install {overview ? "brijr/ui" : title}
                        </DrawerTitle>
                      </DrawerHeader>
                      <DrawerBody>
                        <code className="block font-mono text-xs leading-relaxed wrap-anywhere">
                          {command}
                        </code>
                        <div className="mt-5 mb-2 flex items-center justify-between gap-3">
                          <CopyButton
                            value={command}
                            variant="default"
                            showStatus
                          >
                            Copy command
                          </CopyButton>
                          {source}
                        </div>
                      </DrawerBody>
                    </DrawerContent>
                  </Drawer>
                </div>
              </>
            )}
          </div>
          <span hidden data-header-end="" />
        </header>
        {lead && !fill ? (
          <p
            className={cn(
              introType,
              "max-w-2xl text-pretty text-muted-foreground"
            )}
          >
            {lead}
          </p>
        ) : null}
        {children}
        {fill ? null : <BackToTop />}
      </div>
      {!wide && !fill && headings && headings.length > 1 && (
        <Contents pageRef={pageRef} headings={headings} />
      )}
    </div>
  )
}

/**
 * A way back up once the page has scrolled 300px, well past its title. It rides the bottom edge
 * from a slot of its own at the end of the page, so where the page ends it
 * covers nothing, and while hidden it takes no clicks.
 */
function BackToTop() {
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    const read = () => setShown(window.scrollY > 300)
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [])

  return (
    <div className={s.toTop} data-shown={shown || undefined} inert={!shown}>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Back to top"
        onClick={(event) => {
          const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
          window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })
          // From the keyboard, reading starts again at the top too.
          if (event.detail === 0) {
            document.getElementById("main")?.focus({ preventScroll: true })
          }
        }}
      >
        <ArrowUpIcon />
      </Button>
    </div>
  )
}

/**
 * Makes the jump a link is about to take smooth. The link still does the jump,
 * so the URL, Back and the next Tab stop stay right, and nothing else on the
 * page scrolls smoothly. A jump from the keyboard (a click with no pointer
 * behind it, so `detail` is 0) or under reduced motion stays instant.
 */
function smoothNextScroll(event: React.MouseEvent) {
  if (event.detail === 0) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const root = document.documentElement
  root.style.scrollBehavior = "smooth"
  // The scroll has started by then, and keeps going.
  setTimeout(() => {
    root.style.scrollBehavior = ""
  }, 100)
}

/** Links to each section, with the one being read marked. */
function Contents({
  pageRef,
  headings,
}: {
  pageRef: React.RefObject<HTMLDivElement | null>
  headings: PageHeading[]
}) {
  const sections = headings.map((heading) =>
    typeof heading === "string"
      ? { id: sectionId(heading), title: heading, nested: false }
      : heading
  )
  const [current, setCurrent] = React.useState(sections[0].id)
  const pinned = usePinned()

  React.useLayoutEffect(() => {
    const root = pageRef.current
    if (!root) return
    let all: HTMLElement[] = []

    const read = () => {
      all = headings.flatMap((heading) => {
        const id = typeof heading === "string" ? sectionId(heading) : heading.id
        return root.querySelector<HTMLElement>("#" + CSS.escape(id)) ?? []
      })
      mark()
    }

    function mark() {
      if (!all.length) return
      const end =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      const passed = all.filter(
        (section) => section.getBoundingClientRect().top < 160
      )
      setCurrent((end ? all.at(-1) : (passed.at(-1) ?? all[0]))?.id ?? "")
    }

    read()
    // Sections can arrive after the frame, as each page streams in.
    const observer = new MutationObserver(read)
    observer.observe(root, { childList: true })
    window.addEventListener("scroll", mark, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", mark)
    }
  }, [pageRef, headings])

  return (
    <nav aria-label="On this page" className={s.contents}>
      <ul className="flex flex-col border-s">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                smoothNextScroll(event)
                // The pin is in the URL's hash, so a section can't replace it.
                if (!pinned) return
                event.preventDefault()
                document.getElementById(section.id)?.scrollIntoView()
              }}
              aria-current={current === section.id ? "location" : undefined}
              className={cn(
                "-ms-px flex min-h-8 items-center border-s-2 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11",
                section.nested ? "ps-6" : "ps-3",
                current === section.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
