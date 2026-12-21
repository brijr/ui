import * as React from "react"
import { PanelsTopLeftIcon, RotateCcwIcon, Rows3Icon } from "lucide-react"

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

/** A supporting example under "Patterns", listed in the page's outline. */
export function Pattern({
  id,
  title,
  children,
  layout,
  note,
}: Specimen & { id?: string }) {
  return (
    <div id={id ?? sectionId(title)} className={styles.pattern}>
      <h3 className="text-sm font-medium">{title}</h3>
      {note && <Note>{note}</Note>}
      <div className={arrange(layout)}>{children}</div>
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
