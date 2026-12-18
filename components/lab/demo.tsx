import * as React from "react"
import {
  ChevronDownIcon,
  PanelsTopLeftIcon,
  RotateCcwIcon,
  Rows3Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { resizeText } from "@/lib/layout-motion"
import { cn } from "@/lib/utils"

import s from "./page.module.css"
import { LabSection, sectionId } from "./section"
import styles from "./showcase.module.css"
import { usePressReady } from "./use-press-ready"

function watchOutputs(node: HTMLDivElement | null) {
  if (!node) return
  const cleanups = Array.from(node.querySelectorAll("output"), resizeText)
  return () => cleanups.forEach((stop) => stop?.())
}

type Specimen = {
  title: string
  note?: React.ReactNode
  layout?: "row" | "stack" | "sizes" | "variants" | "compare" | "patterns"
  children: React.ReactNode
}

function arrange(layout: Specimen["layout"] = "row") {
  return cn(
    layout === "row" && "flex flex-wrap items-start gap-6",
    layout === "stack" && "flex flex-col gap-6",
    layout === "compare" && styles.compare,
    layout === "sizes" && "grid grid-cols-2 gap-5 sm:grid-cols-4",
    layout === "variants" &&
      "grid grid-cols-2 gap-x-2 gap-y-5 min-[380px]:grid-cols-3 md:grid-cols-6"
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p
      className={cn(
        s.spanAll,
        "max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground [&_a]:rounded-sm [&_a]:outline-none [&_a]:focus-visible:ring-3 [&_a]:focus-visible:ring-ring/50"
      )}
    >
      {children}
    </p>
  )
}

export function Demo({
  title,
  resettable,
  note,
  layout,
  children,
  preview,
  anchor,
}: Specimen & {
  resettable?: boolean
  preview?: "plain" | "card" | "wide" | "paper"
  anchor?: string
}) {
  usePressReady("demo")
  const [revision, reset] = React.useReducer((n: number) => n + 1, 0)
  return (
    <LabSection
      title={title}
      actions={
        preview ? (
          <ViewButton />
        ) : resettable ? (
          <Button
            variant="ghost"
            size="sm"
            aria-label={"Reset " + title.toLowerCase()}
            data-specimen-action=""
            onClick={reset}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
        ) : null
      }
    >
      {note && <Note>{note}</Note>}
      <div
        key={revision}
        ref={watchOutputs}
        data-lab-press="demo"
        className={cn(s.spanAll, preview ? styles.stage : arrange(layout))}
        data-preview={preview}
        id={anchor}
      >
        {preview ? (
          <div
            className={cn(
              styles.sample,
              (preview === "card" || preview === "paper") && styles.card
            )}
          >
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </LabSection>
  )
}

export function Pattern({
  id: anchor,
  title,
  children,
  layout,
  note,
}: Specimen & { id?: string }) {
  const id = anchor ?? sectionId(title)
  // Before hydration the URL can reveal a panel via :target. An explicit
  // close takes precedence, even if the fragment stays in the address bar.
  const [open, setOpen] = React.useState<boolean>()
  React.useEffect(() => {
    function followLink() {
      if (location.hash === "#" + id) setOpen(true)
    }
    followLink()
    window.addEventListener("hashchange", followLink)
    return () => window.removeEventListener("hashchange", followLink)
  }, [id])
  return (
    <div
      id={id}
      className={styles.pattern}
      data-open={open || undefined}
      data-closed={open === false || undefined}
    >
      <h3 className="text-sm font-medium">
        <button
          type="button"
          className={styles.disclosure}
          data-specimen-action=""
          aria-expanded={open ?? false}
          aria-controls={id + "-body"}
          onClick={() => setOpen(!open)}
        >
          {title}
          <ChevronDownIcon
            aria-hidden
            className="size-4 text-muted-foreground"
          />
        </button>
        <span className={styles.compactTitle}>{title}</span>
      </h3>
      <div id={id + "-body"} className={styles.panel}>
        {/* The clip hides the panel while it folds. Parts that bleed past
            their column, like a carousel or a timeline, keep their focus
            ring inside its side margin. */}
        <div className="-mx-3 overflow-hidden">
          <div className="grid min-w-0 grid-cols-1 gap-4 px-4 pt-3 pb-6">
            {note && <Note>{note}</Note>}
            <div className={arrange(layout)}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ViewButton() {
  function changeView() {
    const compact = document.documentElement.toggleAttribute(
      "data-compact-specimens"
    )
    try {
      localStorage.setItem("lab-view", compact ? "compact" : "showcase")
    } catch {
      // Browsers with blocked storage keep the view for this tab.
    }
  }
  return (
    <Button
      size="sm"
      variant="ghost"
      data-specimen-action=""
      onClick={changeView}
    >
      <span className={styles.viewLabels}>
        <span className={styles.toCompact}>
          <Rows3Icon aria-hidden />
          Compact view
        </span>
        <span className={styles.toShowcase}>
          <PanelsTopLeftIcon aria-hidden />
          Showcase view
        </span>
      </span>
    </Button>
  )
}

/** A specimen with the name of the state or variant it shows. */
export function Case({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        styles.case,
        "flex max-w-full min-w-0 flex-col items-start gap-2",
        className
      )}
    >
      {children}
      <code className="max-w-full font-mono text-xs text-balance wrap-anywhere text-muted-foreground">
        {label}
      </code>
    </div>
  )
}
