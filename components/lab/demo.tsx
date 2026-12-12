import { resizeText } from "@/lib/layout-motion"
import { cn } from "@/lib/utils"

import s from "./page.module.css"
import { LabSection } from "./section"
import { usePressReady } from "./use-press-ready"

function watchOutputs(node: HTMLDivElement | null) {
  if (!node) return
  const cleanups = Array.from(node.querySelectorAll("output"), resizeText)
  return () => cleanups.forEach((stop) => stop?.())
}

/**
 * One section of a component page: a title over its specimens. `row` wraps specimens side by side; `stack` gives each one the
 * full width.
 */
export function Demo({
  title,
  note,
  layout = "row",
  children,
}: {
  title: string
  note?: React.ReactNode
  layout?: "row" | "stack"
  children: React.ReactNode
}) {
  usePressReady("demo")

  return (
    <LabSection title={title}>
      {note ? (
        <p
          className={cn(s.spanAll, "text-sm text-pretty text-muted-foreground")}
        >
          {note}
        </p>
      ) : null}
      <div
        ref={watchOutputs}
        data-lab-press="demo"
        className={cn(
          s.spanAll,
          layout === "row"
            ? "flex flex-wrap items-start gap-x-6 gap-y-6"
            : "flex flex-col gap-6"
        )}
      >
        {children}
      </div>
    </LabSection>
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
    <div className={cn("flex min-w-0 flex-col items-start gap-2", className)}>
      {children}
      <code className="font-mono text-xs text-muted-foreground">{label}</code>
    </div>
  )
}
