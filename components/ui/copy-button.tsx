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
  const [status, finish] = useCopyStatus()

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

/**
 * The result of the last press. `finish` shows it for two seconds and
 * announces `message`. ShareButton uses it too.
 */
function useCopyStatus() {
  const [status, setStatus] = React.useState<CopyStatus>("idle")
  // Counts presses, so pressing again restarts the wait.
  const [press, setPress] = React.useState(0)

  React.useEffect(() => {
    if (status === "idle") return
    const timer = setTimeout(() => setStatus("idle"), 2000)
    return () => clearTimeout(timer)
  }, [status, press])

  function finish(next: CopyStatus, message: string) {
    setStatus(next)
    setPress((count) => count + 1)
    announce(message)
  }

  return [status, finish] as const
}

/** Swaps `icon` for a check or an X to show the result. */
function CopyStatusIcon({
  status,
  icon = CopyIcon,
  ...props
}: {
  status: CopyStatus
  /** What shows before a press. */
  icon?: React.ComponentType<React.ComponentProps<"svg">>
  "data-icon"?: "inline-start"
}) {
  const icons = [
    ["idle", icon],
    ["copied", CheckIcon],
    ["failed", XIcon],
  ] as const

  return (
    <span aria-hidden="true" className="grid place-items-center" {...props}>
      {icons.map(([name, Icon]) => (
        <Icon
          key={name}
          data-shown={name === status || undefined}
          className="col-start-1 row-start-1 opacity-0 blur-[3px] transition-[opacity,scale,filter] duration-(--duration-state) ease-(--easing-enter) data-shown:opacity-100 data-shown:blur-none motion-safe:not-data-shown:scale-30"
        />
      ))}
    </span>
  )
}

export { CopyButton, CopyStatusIcon, useCopyStatus, type CopyStatus }
