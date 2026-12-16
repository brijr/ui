"use client"

import * as React from "react"
import { Share2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CopyStatusIcon, useCopyStatus } from "@/components/ui/copy-button"

/**
 * Opens the device's share sheet. Where there is none, or it can't take the
 * link, it copies the link and shows and announces the result.
 * With children it is a text button; without, or with blank text, it is an
 * icon named by `label`.
 */
function ShareButton({
  url,
  title,
  text,
  label = "Share",
  copiedLabel = "Link copied",
  failedLabel = "Couldn’t copy the link",
  onShared,
  onCopied,
  onCopyError,
  onClick,
  variant = "ghost",
  size,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "title" | "aria-label" | "children"
> & {
  /** The link to share, full or relative to the page. Defaults to the page's address when pressed. */
  url?: string
  /** The title the share sheet passes on, such as the page's heading. */
  title?: string
  /** A line of text the share sheet passes on with the link. */
  text?: string
  /** The icon button's accessible name. */
  label?: string
  /** What screen readers hear after copying. */
  copiedLabel?: string
  /** What screen readers hear when the browser refuses to copy. */
  failedLabel?: string
  /** Runs once the share sheet has sent the link. */
  onShared?: (data: ShareData) => void
  onCopied?: (url: string) => void
  onCopyError?: (error: unknown) => void
  children?: React.ReactNode
}) {
  const [status, finish] = useCopyStatus()
  // Children with no text, such as an empty label from a translation file,
  // still leave a button that is named and sized.
  const iconOnly =
    children == null ||
    typeof children === "boolean" ||
    (typeof children === "string" && children.trim() === "")
  // Each request still reports its result to the caller. Only the latest
  // press may update the icon, the announcement and the reset timer.
  const latest = React.useRef(0)
  // A second press while the sheet is open would fail, so it waits.
  const sharing = React.useRef(false)

  async function share() {
    if (sharing.current) return
    const press = ++latest.current
    const link = absoluteUrl(url)
    const data: ShareData = { url: link, title, text }

    if (
      typeof navigator.share === "function" &&
      (!navigator.canShare || navigator.canShare(data))
    ) {
      sharing.current = true
      try {
        await navigator.share(data)
        onShared?.(data)
        return
      } catch (error) {
        // Closing the sheet is a choice, not a failure.
        if (error instanceof DOMException && error.name === "AbortError") return
      } finally {
        sharing.current = false
      }
    }

    try {
      await navigator.clipboard.writeText(link)
    } catch (error) {
      if (press === latest.current) finish("failed", failedLabel)
      onCopyError?.(error)
      return
    }
    if (press === latest.current) finish("copied", copiedLabel)
    onCopied?.(link)
  }

  return (
    <Button
      variant={variant}
      size={size ?? (iconOnly ? "icon-sm" : "sm")}
      data-status={status}
      aria-label={iconOnly ? label : undefined}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (!event.defaultPrevented) void share()
      }}
      {...props}
    >
      <CopyStatusIcon
        status={status}
        icon={Share2Icon}
        data-icon={iconOnly ? undefined : "inline-start"}
      />
      {iconOnly ? null : children}
    </Button>
  )
}

/**
 * The full address, so a pasted link works anywhere. A path like `/blog/post`
 * resolves against the page, as the share sheet does; an empty one is the page.
 */
function absoluteUrl(url: string | undefined) {
  const page = window.location.href
  if (!url) return page
  try {
    return new URL(url, page).href
  } catch {
    return url
  }
}

export { ShareButton }
