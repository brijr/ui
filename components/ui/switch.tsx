import * as React from "react"
import {
  Switch as SwitchPrimitive,
  SwitchThumb,
  createSwitchController,
} from "@ui-sdk/react/switch"
import { cn } from "cn"

function Switch({
  className,
  size = "default",
  ...props
}: Omit<
  React.ComponentProps<typeof SwitchPrimitive>,
  "className" | "children"
> & {
  className?: string
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent p-px transition-[background-color] outline-none [--primary-foreground:var(--brand-foreground)] [--primary:var(--brand)] after:absolute after:-inset-x-3 after:inset-y-0 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 group-has-[>[data-slot=field]]/field-label:focus-visible:border-transparent group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-readonly:[--primary:var(--muted-foreground)] data-[size=default]:h-5 data-[size=default]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-7 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 pointer-coarse:data-[size=default]:after:-inset-y-3.25 pointer-coarse:data-[size=sm]:after:-inset-y-3.75 data-checked:bg-primary data-unchecked:bg-control data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {/* Stretch on contact, ease back on release. Checked, it sits at the track's inner
          width (2rem, or 1.5rem small) minus its own, so it stays in. */}
      <SwitchThumb className="pointer-events-none block rounded-full bg-card shadow-(--elevation-thumb) ring-0 transition-[background-color] ease-(--easing-move) group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 motion-safe:transition-[background-color,translate,width] motion-safe:group-active/switch:transition-[background-color,translate] motion-safe:group-data-[size=default]/switch:group-active/switch:group-not-data-disabled/switch:group-not-data-readonly/switch:w-5 motion-safe:group-data-[size=sm]/switch:group-active/switch:group-not-data-disabled/switch:group-not-data-readonly/switch:w-3.75 group-data-[size=default]/switch:data-checked:translate-x-[calc(2rem-100%)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(1.5rem-100%)] rtl:group-data-[size=default]/switch:data-checked:-translate-x-[calc(2rem-100%)] rtl:group-data-[size=sm]/switch:data-checked:-translate-x-[calc(1.5rem-100%)] dark:data-checked:bg-primary-foreground data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground" />
    </SwitchPrimitive>
  )
}

export { Switch, createSwitchController }
