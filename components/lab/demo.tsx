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
 * Stack wide specimens or let compact ones wrap. Sizes and variants keep
 * related controls in the same columns across rows.
 */
export function Demo({
  title,
  actions,
  note,
  layout = "row",
  children,
}: {
  title: string
  actions?: React.ReactNode
  note?: React.ReactNode
  layout?: "row" | "stack" | "sizes" | "variants"
  children: React.ReactNode
}) {
  usePressReady("demo")

  return (
    <LabSection title={title} actions={actions}>
      {note ? (
        <p
          className={cn(
            s.spanAll,
            "max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground"
          )}
        >
          {note}
        </p>
      ) : null}
      <div
        ref={watchOutputs}
        data-lab-press="demo"
        className={cn(
          s.spanAll,
          layout === "row" && "flex flex-wrap items-start gap-6",
          layout === "stack" && "flex flex-col gap-6",
          layout === "sizes" && "grid grid-cols-2 gap-5 sm:grid-cols-4",
          layout === "variants" &&
            "grid grid-cols-2 gap-x-2 gap-y-5 min-[380px]:grid-cols-3 md:grid-cols-6"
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
