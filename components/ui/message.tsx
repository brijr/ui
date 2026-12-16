"use client"

import * as React from "react"
import { announce } from "@ui-sdk/core"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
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

const entered = new WeakSet<Element>()

/**
 * Runs as the message is attached, before it is painted. A conversation is
 * marked ready only after the commit it mounted in, so the messages it starts
 * with stay still and later ones enter.
 */
function enterOnce(element: HTMLElement | null) {
  if (!element || entered.has(element)) return
  entered.add(element)
  if (element.closest("[data-slot=scroll-area][data-ready]")) {
    element.setAttribute("data-enter", "")
    grow(element)
  }
}

/**
 * Opens a new message from no height, and the gap before it from nothing, so
 * a conversation that keeps its end in view glides up to make room instead of
 * jumping. Timed by the layout tokens, which are 0ms under reduced motion.
 */
function grow(element: HTMLElement) {
  const style = getComputedStyle(element)
  // The minifier may write the token in seconds.
  const time = style.getPropertyValue("--duration-layout").trim()
  const duration = parseFloat(time) * (time.endsWith("ms") ? 1 : 1000)
  const easing = style.getPropertyValue("--easing-move").trim()
  if (!duration || !easing || !element.animate) return
  const list = element.parentElement
  const gap =
    list && element.previousElementSibling
      ? parseFloat(getComputedStyle(list).rowGap) || 0
      : 0
  element.animate(
    [
      { height: "0px", marginBlockStart: -gap + "px", overflow: "clip" },
      {
        height: element.offsetHeight + "px",
        marginBlockStart: "0px",
        overflow: "clip",
      },
    ],
    { duration, easing }
  )
}

/**
 * One turn. The person's own messages sit at the end of the line, the
 * assistant's at the start. When an assistant message goes from `streaming` to
 * `done`, screen readers hear its content once. Added to a `Conversation` that is already on
 * the page, it opens to its height as it fades and rises in, so the thread
 * glides up to make room; the ones it mounted with stay still.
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
        mergeProps(
          { ref: enterOnce },
          {
            "data-slot": "message",
            "data-from": from,
            "data-status": status,
            "aria-label": label,
            "aria-busy":
              status === "pending" || status === "streaming" || undefined,
            className: cn(
              "group/message flex w-full min-w-0 flex-col items-start gap-2 data-enter:animate-in data-enter:duration-(--duration-overlay) data-enter:ease-(--easing-enter) data-enter:fade-in data-[from=user]:items-end motion-safe:data-enter:slide-in-from-bottom-2",
              className
            ),
          },
          { ...props, children }
        ),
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
      // The time drops below a long name instead of folding word by word,
      // and an address with no spaces breaks before it leaves the column.
      className: cn(
        "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm wrap-anywhere [&_time]:text-xs [&_time]:text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

function MessageContent({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  const setContent = React.useContext(MessageContext)

  return renderElement(
    "div",
    mergeProps(
      { ref: setContent },
      {
        "data-slot": "message-content",
        // Its own direction, from its first letters, so a reply in Arabic
        // reads right to left on a page that doesn't.
        dir: "auto",
        className: cn(
          "w-full min-w-0 text-sm leading-relaxed wrap-break-word group-data-[from=user]/message:w-fit group-data-[from=user]/message:max-w-[min(100%,36em)] group-data-[from=user]/message:rounded-xl group-data-[from=user]/message:bg-muted group-data-[from=user]/message:px-4 group-data-[from=user]/message:py-2.5 group-data-[from=user]/message:whitespace-pre-wrap [&>*+:is(div,figure,p,pre,ol,ul,table,details,section)]:mt-3",
          className
        ),
      },
      props
    ),
    render
  )
}

/** Shows until the first words arrive. Screen readers hear `announcement`. */
function MessagePending({
  className,
  children = "Thinking…",
  announcement = typeof children === "string" ? children : "Thinking…",
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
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
        "flex items-start gap-2 text-sm leading-relaxed text-muted-foreground",
        className
      ),
      ...props,
      children: (
        <>
          <Spinner
            aria-hidden
            size="sm"
            className="mt-[calc((1lh-0.875rem)/2)]"
          />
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
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
}) {
  return renderElement(
    "div",
    {
      "data-slot": "message-error",
      role: "alert",
      className: cn(
        "flex w-full min-w-0 items-baseline gap-3 rounded-xl bg-destructive/10 py-1.5 ps-3 pe-1.5 text-sm wrap-anywhere text-destructive dark:bg-destructive/20",
        className
      ),
      ...props,
      children: (
        <>
          <span aria-hidden="true" className="shrink-0">
            <CircleAlertIcon className="inline size-4 align-[-0.2em]" />
          </span>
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
        "flex min-h-7 items-center gap-0.5 text-muted-foreground group-not-data-[from=user]/message:-ms-1.5 pointer-coarse:gap-4 [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:-mb-5 [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:transition-opacity [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:group-hover/message:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:group-has-focus-visible/message:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:data-show-on-hover:has-aria-expanded:opacity-100",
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
  previousLabel = "Previous reply",
  nextLabel = "Next reply",
  "aria-label": label = "Replies",
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  /** Which reply shows, from 0. */
  value: number
  count: number
  onValueChange: (value: number) => void
  getLabel?: (index: number, count: number) => string
  previousLabel?: string
  nextLabel?: string
}) {
  if (count < 2) return null

  const children = (
    <>
      <MessageAction
        aria-label={previousLabel}
        disabled={value <= 0}
        focusableWhenDisabled
        onClick={() => onValueChange(value - 1)}
      >
        <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      </MessageAction>
      <span className="inline-grid justify-items-center text-xs text-muted-foreground tabular-nums *:col-start-1 *:row-start-1">
        {/* Holds the widest label's width, so Next stays under the pointer. */}
        <span aria-hidden="true" className="invisible">
          {getLabel(count - 1, count)}
        </span>
        <span aria-live="polite">{getLabel(value, count)}</span>
      </span>
      <MessageAction
        aria-label={nextLabel}
        disabled={value >= count - 1}
        focusableWhenDisabled
        onClick={() => onValueChange(value + 1)}
      >
        <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
      </MessageAction>
    </>
  )

  return renderElement(
    "div",
    {
      "data-slot": "message-branches",
      role: "group",
      "aria-label": label,
      className: cn("flex items-center", className),
      ...props,
      children,
    },
    render
  )
}

function MessageAttachments({
  className,
  "aria-label": label = "Attachments",
  render,
  ...props
}: Omit<PartProps<"ul">, "className"> & { className?: string }) {
  return renderElement(
    "ul",
    {
      "data-slot": "message-attachments",
      // Safari drops the list role along with the bullets.
      role: "list",
      "aria-label": label,
      className: cn(
        "flex max-w-full flex-wrap gap-1 group-data-[from=user]/message:justify-end pointer-coarse:has-[a]:gap-y-3",
        className
      ),
      ...props,
    },
    render
  )
}

/** A file that was sent. `href` makes it a link. */
function MessageAttachment({
  className,
  name,
  href,
  link,
  render,
  ...props
}: Omit<PartProps<"li">, "className" | "children"> & {
  className?: string
  name: string
  href?: string
  /** Replaces the link's `a`, like with a router's link. */
  link?: React.ReactElement
}) {
  // A long name loses its middle, not its extension.
  const dot = name.lastIndexOf(".")
  const extension =
    dot > 0 && name.length - dot <= 6 ? name.slice(dot) : undefined
  const content = (
    <>
      <FileIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
      <span dir="auto" className="flex min-w-0">
        <span className="truncate">
          {extension ? name.slice(0, dot) : name}
        </span>
        {extension ? <span className="shrink-0">{extension}</span> : null}
      </span>
    </>
  )
  const box =
    "flex h-8 max-w-56 min-w-0 items-center gap-2 rounded-lg border px-2.5 text-sm"

  return renderElement(
    "li",
    {
      "data-slot": "message-attachment",
      className: cn("min-w-0", className),
      title: name,
      ...props,
      children: href ? (
        renderElement(
          "a",
          {
            href,
            className: cn(
              box,
              "relative transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.75"
            ),
            children: content,
          },
          link
        )
      ) : (
        <span className={box}>{content}</span>
      ),
    },
    render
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
