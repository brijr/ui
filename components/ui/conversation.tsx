"use client"

import * as React from "react"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import {
  ScrollAreaScrollToEnd,
  createScrollAreaController,
} from "@ui-sdk/react/scroll-area"
import { ArrowDownIcon } from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

/**
 * The scrolling thread. It keeps the newest message in view until someone
 * scrolls up. It needs a height. Nothing in it is announced as it streams:
 * `Message` reads each reply once, when it is finished.
 *
 * Messages that are there when it mounts appear at once. It marks itself
 * `data-ready` after that, and a `Message` added later fades and rises in.
 */
function Conversation({
  className,
  "aria-label": label = "Conversation",
  stickToEnd = true,
  scrollbar = <ScrollBar />,
  scrollButton = <ConversationScrollButton />,
  ...props
}: React.ComponentProps<typeof ScrollArea> & {
  /** Goes to the newest message. Pass your own, or `null` for none. */
  scrollButton?: React.ReactElement | null
}) {
  return (
    <ScrollArea
      role="region"
      aria-label={label}
      stickToEnd={stickToEnd}
      // Its frame clips an outer ring.
      className={cn(
        "min-h-0 flex-1 first:rounded-t-[inherit] last:rounded-b-[inherit] *:data-[slot=scroll-area-viewport]:focus-visible:ring-inset",
        className
      )}
      scrollbar={
        <>
          {scrollbar}
          {scrollButton}
        </>
      }
      {...mergeProps({ ref: markReady }, props)}
    />
  )
}

/**
 * Marks the conversation ready once the commit it mounted in is done, so the
 * messages it started with stay still.
 */
function markReady(element: HTMLDivElement | null) {
  if (element) queueMicrotask(() => element.setAttribute("data-ready", ""))
}

/** The column of messages. */
function ConversationContent({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "conversation-content",
      className: cn(
        "mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8 px-4 py-6",
        className
      ),
      ...props,
    },
    render
  )
}

/**
 * Rises out of its bottom edge while the newest message is out of view, and
 * leaves a little faster. Under reduced motion it only fades.
 */
function ConversationScrollButton({
  className,
  children,
  "aria-label": label = "Scroll to latest",
  ...props
}: Omit<React.ComponentProps<typeof ScrollAreaScrollToEnd>, "className"> & {
  className?: string
}) {
  return (
    <ScrollAreaScrollToEnd
      aria-label={label}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        "absolute bottom-3 left-1/2 origin-bottom -translate-x-1/2 rounded-full border-0 bg-popover text-popover-foreground opacity-0 shadow-(--elevation-popup) transition-[opacity,background-color] duration-(--duration-popup-exit) ease-(--easing-enter) active:bg-muted not-data-disabled:active:not-aria-[haspopup]:translate-y-0 data-visible:opacity-100 data-visible:duration-(--duration-popup) motion-safe:transition-[opacity,background-color,scale] motion-safe:not-data-visible:scale-95 dark:bg-popover dark:not-data-disabled:hover:bg-muted dark:active:bg-muted forced-colors:border",
        className
      )}
      {...props}
    >
      {children ?? <ArrowDownIcon aria-hidden="true" />}
    </ScrollAreaScrollToEnd>
  )
}

export {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
  createScrollAreaController as createConversationController,
}
