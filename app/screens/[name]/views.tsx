"use client"

import dynamic from "next/dynamic"
import { useEffect, type ComponentType } from "react"
import { usePressReady } from "@/components/lab/use-press-ready"
import { setScreenState, useScreenState } from "./state"

// Signal readiness from the lazy chunk itself. The outer page can hydrate
// while a visible screen control is still static HTML.
function withPressReady({ default: View }: { default: ComponentType }) {
  return function InteractiveScreen() {
    usePressReady("screen")
    return <View />
  }
}

type Fetched = {
  data?: never[]
  status?: "ready" | "loading" | "error"
  onRetry?: () => void
}

/** A screen that fetches: the bar's State menu picks which moment shows. */
function withStates({ default: View }: { default: ComponentType<Fetched> }) {
  return function InteractiveScreen() {
    usePressReady("screen")
    const state = useScreenState()
    if (state === "full") return <View key={state} />
    if (state === "empty") return <View key={state} data={[]} />
    return (
      <View
        key={state}
        status={state}
        onRetry={() => {
          setScreenState("loading")
          setTimeout(() => {
            // Someone may have picked another state, or left, meanwhile.
            if (location.search.includes("state=loading"))
              setScreenState("full")
          }, 800)
        }}
      />
    )
  }
}

// Split client views at the client boundary. Next still renders the selected
// screen into the static page, without shipping the other editors with it.
export const Settings = dynamic(() =>
  import("@/components/lab/screens/settings").then(withPressReady)
)
export const Files = dynamic(() =>
  import("@/components/lab/screens/files").then(withPressReady)
)
export const Agent = dynamic(() => import("@/components/lab/screens/agent"))
export const Records = dynamic(() =>
  import("@/components/lab/screens/records").then(withStates)
)
export const Product = dynamic(() =>
  import("@/components/lab/screens/product").then(withPressReady)
)
export const Photos = dynamic(() =>
  import("@/components/lab/screens/photos").then(withPressReady)
)
export const Issues = dynamic(() =>
  import("@/components/lab/screens/issues").then(withStates)
)
export const Kit = dynamic(() =>
  import("@/components/lab/screens/kit").then(withPressReady)
)
export const Docs = dynamic(() =>
  import("@/components/lab/screens/docs").then(withPressReady)
)

// Mobile Safari can report a negative visual height after rotating with
// the keyboard open. Only dismiss it if there is no usable page left.
export function WorkspaceKeyboard() {
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    let frame: number
    const resized = () => {
      cancelAnimationFrame(frame)
      if (viewport.height > 0) return
      frame = requestAnimationFrame(() => {
        const field = document.activeElement
        if (
          viewport.height <= 0 &&
          (field instanceof HTMLTextAreaElement ||
            field instanceof HTMLInputElement)
        )
          field.blur()
      })
    }
    viewport.addEventListener("resize", resized)
    return () => {
      viewport.removeEventListener("resize", resized)
      cancelAnimationFrame(frame)
    }
  }, [])
  return null
}
