"use client"

import * as React from "react"
import { PinIcon, PinOffIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const HASH = "#pin"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/** True while the page URL ends in `#pin`. */
export function usePinned() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.location.hash === HASH,
    () => false
  )
}

/**
 * Holds a popup open so it can be inspected. Space kept for it, like
 * `in-data-room:pb-32`, only applies while pinned. Spread the props onto the popup
 * root: `<Pinned>{(pin) => <Tooltip {...pin}>…</Tooltip>}</Pinned>`.
 * The subtree remounts when the pin flips, so the root never switches between
 * controlled and uncontrolled. `modal={false}` keeps the page usable around a
 * pinned menu or select, which would otherwise swallow every press outside it,
 * Unpin included. A root without a `modal` prop takes `open={pin.open}`.
 */
export function Pinned({
  children,
}: {
  children: (pin: { open?: true; modal?: false }) => React.ReactNode
}) {
  const pinned = usePinned()
  return (
    <React.Fragment key={pinned ? "pinned" : "free"}>
      {children(pinned ? { open: true, modal: false } : {})}
    </React.Fragment>
  )
}

export function PinToggle() {
  const pinned = usePinned()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => {
        if (pinned) {
          history.replaceState(null, "", window.location.pathname)
          window.dispatchEvent(new HashChangeEvent("hashchange"))
        } else {
          window.location.hash = HASH
        }
      }}
    >
      {pinned ? <PinOffIcon /> : <PinIcon />}
      <span className="max-sm:sr-only">{pinned ? "Unpin" : "Pin open"}</span>
    </Button>
  )
}
