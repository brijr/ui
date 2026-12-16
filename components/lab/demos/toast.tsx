"use client"

import * as React from "react"

import { BellIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastIcon,
  ToastRegion,
  ToastTitle,
  createToaster,
} from "@/components/ui/toast"

import { Case, Demo, Pattern } from "../demo"

const types = ["success", "info", "warning", "error"] as const

const messages = {
  success: "Changes saved",
  info: "A new version is available",
  warning: "Storage is almost full",
  error: "Changes not saved",
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

type Side = "top" | "bottom"
type Align = "start" | "center" | "end"

export default function ToastDemo() {
  // A queue of its own, so leaving the page takes its toasts along.
  const [toast] = React.useState(() => createToaster())
  const [messageToast] = React.useState(() => createToaster())
  const [iconToast] = React.useState(() => createToaster())
  const [side, setSide] = React.useState<Side>("bottom")
  const [align, setAlign] = React.useState<Align>("end")
  const count = React.useRef(0)

  React.useEffect(
    () => () => {
      toast.dismiss()
      messageToast.dismiss()
      iconToast.dismiss()
    },
    [toast, messageToast, iconToast]
  )

  return (
    <>
      <ToastRegion toaster={toast} side={side} align={align} />
      <ToastRegion
        toaster={messageToast}
        side="top"
        align="center"
        aria-label="Messages"
        shortcut={null}
      >
        {(item) => (
          <Toast>
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs"
            >
              {(item.data as { initials: string }).initials}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction variant="default" />
            <ToastClose />
          </Toast>
        )}
      </ToastRegion>

      <ToastRegion
        toaster={iconToast}
        side="top"
        align="start"
        aria-label="Reminders"
        shortcut={null}
      >
        {() => (
          <Toast>
            <ToastIcon>
              <BellIcon />
            </ToastIcon>
            <div className="flex min-w-0 flex-1 flex-col">
              <ToastTitle />
            </div>
            <ToastClose />
          </Toast>
        )}
      </ToastRegion>

      <Demo title="Example" preview="plain">
        <Button
          variant="outline"
          onClick={() =>
            toast.error("Payment failed", {
              description:
                "Your card was declined. Update your billing details and try again.",
            })
          }
        >
          Simulate failed payment
        </Button>
      </Demo>
      <Demo
        title="Types"
        note="toast() works from anywhere. Errors are announced at once; the rest wait for a pause."
      >
        <Case label="default">
          <Button variant="outline" onClick={() => toast("Event created")}>
            Default
          </Button>
        </Case>
        {types.map((type) => (
          <Case key={type} label={type}>
            <Button
              variant="outline"
              onClick={() => toast[type](messages[type])}
            >
              {type[0].toUpperCase() + type.slice(1)}
            </Button>
          </Case>
        ))}

        <Case label="promise">
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(() => wait(2000), {
                loading: "Uploading photos…",
                success: "Photos uploaded",
                error: "Upload failed",
              })
            }
          >
            Promise
          </Button>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Buttons">
          <Case label="action">
            <Button
              variant="outline"
              onClick={() =>
                toast("Invoice archived", {
                  action: {
                    label: "Undo",
                    onAction: () => {
                      toast.success("Invoice restored")
                    },
                  },
                })
              }
            >
              Undo
            </Button>
          </Case>
          <Case label="async action">
            <Button
              variant="outline"
              onClick={() =>
                toast("Message sent", {
                  action: { label: "Unsend", onAction: () => wait(1500) },
                })
              }
            >
              Async action
            </Button>
          </Case>
          <Case label="action · cancel">
            <Button
              variant="outline"
              onClick={() =>
                toast.info("Update ready", {
                  duration: Infinity,
                  action: { label: "Reload" },
                  cancel: { label: "Later" },
                })
              }
            >
              Cancel
            </Button>
          </Case>
          <Case label="link">
            <Button
              variant="outline"
              onClick={() =>
                toast("Invoice sent", {
                  description: "Hollis Grant · $240.00",
                  action: { label: "View", href: "#toast" },
                })
              }
            >
              Link
            </Button>
          </Case>
          <Case label="dismissible false">
            <Button
              variant="outline"
              onClick={() =>
                toast("Reconnecting…", { dismissible: false, duration: 3000 })
              }
            >
              Not dismissible
            </Button>
          </Case>
          <Case label="long text · buttons wrap">
            <Button
              variant="outline"
              onClick={() =>
                toast.error("Couldn’t sync “Q3 board deck (revised).pdf”", {
                  description:
                    "Hollis Grant no longer has access to Acme, so 1,284 files stayed on this device.",
                  action: { label: "Retry all 1,284 files" },
                  cancel: { label: "Keep local" },
                })
              }
            >
              Long
            </Button>
          </Case>
        </Pattern>
        <Pattern
          title="Stack and position"
          note="Three show at once. Hover or focus the stack to expand it, swipe one away, or press F6 to reach it."
        >
          <Case label="side">
            <SegmentedControl<Side>
              aria-label="Side"
              value={side}
              onValueChange={(next) => next && setSide(next)}
            >
              <SegmentedControlItem value="top">Top</SegmentedControlItem>
              <SegmentedControlItem value="bottom">Bottom</SegmentedControlItem>
            </SegmentedControl>
          </Case>
          <Case label="align">
            <SegmentedControl<Align>
              aria-label="Align"
              value={align}
              onValueChange={(next) => next && setAlign(next)}
            >
              <SegmentedControlItem value="start">Start</SegmentedControlItem>
              <SegmentedControlItem value="center">Center</SegmentedControlItem>
              <SegmentedControlItem value="end">End</SegmentedControlItem>
            </SegmentedControl>
          </Case>
          <Case label="add">
            <Button
              variant="outline"
              onClick={() => {
                count.current += 1
                toast(`Toast ${count.current}`, {
                  description:
                    count.current % 2 === 0
                      ? "A longer message, so the heights in the stack differ from one toast to the next."
                      : undefined,
                })
              }}
            >
              Add toast
            </Button>
          </Case>
          <Case label="dismiss all">
            <Button variant="outline" onClick={() => toast.dismiss()}>
              Dismiss all
            </Button>
          </Case>
        </Pattern>
        <Pattern
          title="Custom"
          note="Pass ToastRegion a function to lay each toast out yourself."
        >
          <Case label="data · second region">
            <Button
              variant="outline"
              onClick={() =>
                messageToast({
                  title: "Hollis Grant",
                  description: "Can you review the draft?",
                  data: { initials: "HG" },
                  action: { label: "Reply" },
                })
              }
            >
              New message
            </Button>
          </Case>
          <Case label="ToastIcon">
            <Button
              variant="outline"
              onClick={() => iconToast("Call with Ines in 10 minutes")}
            >
              New reminder
            </Button>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
