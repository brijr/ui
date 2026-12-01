"use client"

import * as React from "react"

import { ThemeToggle } from "@/components/theme-toggle"
import { CopyButton } from "@/components/ui/copy-button"
import { cn } from "@/lib/utils"

import s from "./page.module.css"
import { usePinned } from "./pin"

/**
 * Every page: a header that stays in view, a lead, sections in one column, and
 * links to each section beside them.
 */
export function LabPageFrame({
  title,
  command,
  lead,
  actions,
  children,
}: {
  title: string
  /** The command that installs what the page shows. */
  command?: string
  lead?: React.ReactNode
  actions?: React.ReactNode
  children?: React.ReactNode
}) {
  const pinned = usePinned()
  const pageRef = React.useRef<HTMLDivElement>(null)

  return (
    <div data-room={pinned || undefined}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="text-lg font-medium tracking-tight">{title}</h1>
            {command ? (
              <div className="order-last flex w-full min-w-0 items-center gap-1 sm:order-none sm:w-auto sm:flex-1">
                <code className="truncate font-mono text-xs text-muted-foreground">
                  {command}
                </code>
                <CopyButton value={command} label="Copy install command" />
              </div>
            ) : null}
            <div className="ms-auto flex items-center gap-1">
              {actions}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>
      <div className={s.columns}>
        <div ref={pageRef} className={s.page}>
          {lead ? (
            <p
              className={cn(
                s.lead,
                "text-sm text-pretty text-muted-foreground"
              )}
            >
              {lead}
            </p>
          ) : null}
          {children}
        </div>
        <Contents pageRef={pageRef} />
      </div>
    </div>
  )
}

/**
 * Makes the jump a link is about to take smooth. The link still does the jump,
 * so the URL, Back and the next Tab stop stay right, and nothing else on the
 * page scrolls smoothly.
 */
function smoothNextScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const root = document.documentElement
  root.style.scrollBehavior = "smooth"
  // The scroll has started by then, and keeps going.
  setTimeout(() => {
    root.style.scrollBehavior = ""
  }, 100)
}

// Whether a list has come in since the site loaded.
let entered = false

/** Links to each section, with the one being read marked. */
function Contents({
  pageRef,
}: {
  pageRef: React.RefObject<HTMLDivElement | null>
}) {
  const [sections, setSections] = React.useState<
    { id: string; title: string }[]
  >([])
  const [current, setCurrent] = React.useState("")
  const [first] = React.useState(() => !entered)
  const pinned = usePinned()

  React.useEffect(() => {
    const root = pageRef.current
    if (!root) return
    const find = () => [...root.querySelectorAll<HTMLElement>("section[id]")]

    function read() {
      setSections(
        find().map((section) => ({
          id: section.id,
          title: section.querySelector("h2")?.textContent ?? "",
        }))
      )
      mark()
    }

    function mark() {
      const all = find()
      const end =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      const passed = all.filter(
        (section) => section.getBoundingClientRect().top < 160
      )
      setCurrent((end ? all.at(-1) : (passed.at(-1) ?? all[0]))?.id ?? "")
    }

    const frame = requestAnimationFrame(read)
    // Sections can arrive after the frame, as each page streams in.
    const observer = new MutationObserver(read)
    observer.observe(root, { childList: true })
    window.addEventListener("scroll", mark, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", mark)
    }
  }, [pageRef])

  React.useEffect(() => {
    entered = true
  }, [])

  if (sections.length < 2) return null

  return (
    <nav
      aria-label="On this page"
      className={s.contents}
      data-first={first || undefined}
    >
      <p className="px-2 pb-1 font-mono text-xs text-muted-foreground">
        On this page
      </p>
      <ul className="flex flex-col">
        {sections.map((section, index) => (
          <li
            key={section.id}
            style={{ "--order": index + 1 } as React.CSSProperties}
          >
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                smoothNextScroll()
                // The pin is in the URL's hash, so a section can't replace it.
                if (!pinned) return
                event.preventDefault()
                document.getElementById(section.id)?.scrollIntoView()
              }}
              aria-current={current === section.id ? "location" : undefined}
              className={cn(
                "block rounded-sm px-2 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                current === section.id
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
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
