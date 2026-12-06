"use client"

import * as React from "react"
import { announce } from "@ui-sdk/core"
import { CheckIcon, CopyIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type CopyStatus = "idle" | "copied" | "failed"

/**
 * Copies `value`. The icon shows the result, and screen readers hear it.
 * With children it is a text button; without, it is an icon named by `label`.
 */
function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Couldn’t copy",
  onCopied,
  onCopyError,
  onClick,
  variant = "ghost",
  size,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "value" | "aria-label" | "children"
> & {
  /** The text to copy, or a function that returns it when pressed. */
  value: string | (() => string)
  /** The icon button's accessible name. */
  label?: string
  /** What screen readers hear after copying. */
  copiedLabel?: string
  /** What screen readers hear when the browser refuses. */
  failedLabel?: string
  onCopied?: (value: string) => void
  onCopyError?: (error: unknown) => void
  children?: React.ReactNode
}) {
  const [status, setStatus] = React.useState<CopyStatus>("idle")
  // Counts presses, so pressing again restarts the wait.
  const [press, setPress] = React.useState(0)

  React.useEffect(() => {
    if (status === "idle") return
    const timer = setTimeout(() => setStatus("idle"), 2000)
    return () => clearTimeout(timer)
  }, [status, press])

  async function copy() {
    const text = typeof value === "function" ? value() : value
    try {
      await navigator.clipboard.writeText(text)
    } catch (error) {
      finish("failed", failedLabel)
      onCopyError?.(error)
      return
    }
    finish("copied", copiedLabel)
    onCopied?.(text)
  }

  function finish(next: CopyStatus, message: string) {
    setStatus(next)
    setPress((count) => count + 1)
    announce(message)
  }

  return (
    <Button
      variant={variant}
      size={size ?? (children == null ? "icon-sm" : "sm")}
      data-status={status}
      aria-label={children == null ? label : undefined}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (!event.defaultPrevented) void copy()
      }}
      {...props}
    >
      <CopyStatusIcon
        status={status}
        data-icon={children == null ? undefined : "inline-start"}
      />
      {children}
    </Button>
  )
}

const copyIcons = [
  ["idle", CopyIcon],
  ["copied", CheckIcon],
  ["failed", XIcon],
] as const

function CopyStatusIcon({
  status,
  ...props
}: {
  status: CopyStatus
  "data-icon"?: "inline-start"
}) {
  return (
    <span aria-hidden="true" className="grid place-items-center" {...props}>
      {copyIcons.map(([name, Icon]) => (
        <Icon
          key={name}
          data-shown={name === status || undefined}
          className="col-start-1 row-start-1 opacity-0 blur-[3px] transition-[opacity,scale,filter] duration-(--duration-state) ease-(--easing-enter) data-shown:opacity-100 data-shown:blur-none motion-safe:not-data-shown:scale-30"
        />
      ))}
    </span>
  )
}

export { CopyButton }
