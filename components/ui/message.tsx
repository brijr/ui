"use client"

import * as React from "react"
import { announce } from "@ui-sdk/core"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleAlertIcon,
  FileIcon,
} from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type MessageFrom = "user" | "assistant"
type MessageStatus = "pending" | "streaming" | "done" | "error"

const MessageContext = React.createContext<
  ((content: HTMLElement | null) => void) | undefined
>(undefined)

/**
 * One turn. When an assistant message goes from `streaming` to `done`, screen
 * readers hear its content once.
 */
function Message({
  className,
  from,
  status = "done",
  announcement,
  "aria-label": label = from === "user" ? "You" : "Assistant",
  children,
  render,
  ...props
}: Omit<PartProps<"article">, "className"> & {
  className?: string
  from: MessageFrom
  status?: MessageStatus
  /** What screen readers hear when it is finished, in place of its content. `null` for nothing. */
  announcement?: string | null
}) {
  const content = React.useRef<HTMLElement | null>(null)
  const setContent = React.useCallback((element: HTMLElement | null) => {
    content.current = element
  }, [])
  const before = React.useRef(status)

  React.useEffect(() => {
    const finished = before.current !== "done" && status === "done"
    before.current = status
    if (!finished || from !== "assistant" || announcement === null) return
    const text = announcement ?? content.current?.innerText.trim()
    if (text) announce(text)
  }, [status, from, announcement])

  return (
    <MessageContext.Provider value={setContent}>
      {renderElement(
        "article",
        {
          "data-slot": "message",
          "data-from": from,
          "data-status": status,
          "aria-label": label,
          "aria-busy":
            status === "pending" || status === "streaming" || undefined,
          className: cn(
            "group/message flex w-full min-w-0 flex-col items-start gap-2",
            className
          ),
          ...props,
          children,
        },
        render
      )}
    </MessageContext.Provider>
  )
}

/** Who wrote it and when. */
function MessageHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "message-header",
      className: cn(
        "flex min-w-0 items-center gap-2 text-sm font-medium [&_time]:text-xs [&_time]:font-normal [&_time]:text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

function MessageContent({
  className,
  ref,
  ...props
}: React.ComponentProps<"div">) {
  const setContent = React.useContext(MessageContext)
  const inner = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => inner.current as HTMLDivElement)

  React.useLayoutEffect(() => {
    setContent?.(inner.current)
    return () => setContent?.(null)
  }, [setContent])

  return (
    <div
      ref={inner}
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-3 text-sm leading-relaxed wrap-break-word group-data-[from=user]/message:w-fit group-data-[from=user]/message:max-w-full group-data-[from=user]/message:rounded-xl group-data-[from=user]/message:bg-muted group-data-[from=user]/message:px-4 group-data-[from=user]/message:py-2.5 group-data-[from=user]/message:whitespace-pre-wrap",
        className
      )}
      {...props}
    />
  )
}

/** Shows until the first words arrive. Screen readers hear `announcement`. */
function MessagePending({
  className,
  children = "Thinking…",
  announcement = "Thinking…",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  announcement?: string | null
}) {
  React.useEffect(() => {
    if (announcement) announce(announcement)
  }, [announcement])

  return renderElement(
    "div",
    {
      "data-slot": "message-pending",
      className: cn(
        "flex items-center gap-2 text-sm text-muted-foreground",
        className
      ),
      ...props,
      children: (
        <>
          <Spinner aria-hidden size="sm" />
          {children}
        </>
      ),
    },
    render
  )
}

/** What went wrong, read at once. Put a retry button in it. */
function MessageError({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "message-error",
      role: "alert",
      className: cn(
        "flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-destructive/10 py-1.5 pr-1.5 pl-3 text-sm text-destructive dark:bg-destructive/20 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      ),
      ...props,
      children: (
        <>
          <CircleAlertIcon aria-hidden="true" />
          {children}
        </>
      ),
    },
    render
  )
}

/** The message's actions. `showOnHover` hides them until the message is hovered or focused, except on touch. */
function MessageActions({
  className,
  showOnHover,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  showOnHover?: boolean
}) {
  return renderElement(
    "div",
    {
      "data-slot": "message-actions",
      "data-show-on-hover": showOnHover || undefined,
      className: cn(
        "flex min-h-7 items-center gap-0.5 text-muted-foreground group-not-data-[from=user]/message:-ms-1.5 pointer-fine:data-show-on-hover:-mb-5 pointer-fine:data-show-on-hover:opacity-0 pointer-fine:data-show-on-hover:transition-opacity pointer-fine:data-show-on-hover:group-hover/message:opacity-100 pointer-fine:data-show-on-hover:group-has-focus-visible/message:opacity-100 pointer-fine:data-show-on-hover:has-aria-expanded:opacity-100",
        className
      ),
      ...props,
    },
    render
  )
}

/** An icon button. It needs a name. */
function MessageAction({
  variant = "ghost",
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button> & { "aria-label": string }) {
  return <Button variant={variant} size={size} {...props} />
}

/** Steps between alternate replies. Renders nothing for a single one. */
function MessageBranches({
  className,
  value,
  count,
  onValueChange,
  getLabel = (index, total) => `${index + 1} of ${total}`,
  "aria-label": label = "Replies",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Which reply shows, from 0. */
  value: number
  count: number
  onValueChange: (value: number) => void
  getLabel?: (index: number, count: number) => string
}) {
  if (count < 2) return null

  return (
    <div
      data-slot="message-branches"
      role="group"
      aria-label={label}
      className={cn("flex items-center", className)}
      {...props}
    >
      <MessageAction
        aria-label="Previous reply"
        disabled={value <= 0}
        focusableWhenDisabled
        onClick={() => onValueChange(value - 1)}
      >
        <ChevronLeftIcon aria-hidden="true" />
      </MessageAction>
      <span
        aria-live="polite"
        className="text-xs text-muted-foreground tabular-nums"
      >
        {getLabel(value, count)}
      </span>
      <MessageAction
        aria-label="Next reply"
        disabled={value >= count - 1}
        focusableWhenDisabled
        onClick={() => onValueChange(value + 1)}
      >
        <ChevronRightIcon aria-hidden="true" />
      </MessageAction>
    </div>
  )
}

function MessageAttachments({
  className,
  "aria-label": label = "Attachments",
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="message-attachments"
      aria-label={label}
      className={cn("flex max-w-full flex-wrap gap-1", className)}
      {...props}
    />
  )
}

/** A file that was sent. `href` makes it a link. */
function MessageAttachment({
  className,
  name,
  href,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  name: string
  href?: string
}) {
  const content = (
    <>
      <FileIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
      <span className="truncate">{name}</span>
    </>
  )
  const box =
    "flex h-8 max-w-56 min-w-0 items-center gap-2 rounded-lg border px-2.5 text-sm"

  return (
    <li
      data-slot="message-attachment"
      className={cn("min-w-0", className)}
      title={name}
      {...props}
    >
      {href ? (
        <a
          href={href}
          className={cn(
            box,
            "relative transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1.75"
          )}
        >
          {content}
        </a>
      ) : (
        <span className={box}>{content}</span>
      )}
    </li>
  )
}

export {
  Message,
  MessageHeader,
  MessageContent,
  MessagePending,
  MessageError,
  MessageActions,
  MessageAction,
  MessageBranches,
  MessageAttachments,
  MessageAttachment,
  type MessageFrom,
  type MessageStatus,
}
