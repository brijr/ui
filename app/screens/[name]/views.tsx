"use client"

import dynamic from "next/dynamic"
import { useEffect, type ComponentType } from "react"
import { usePressReady } from "@/components/lab/use-press-ready"

// Signal readiness from the lazy chunk itself. The outer page can hydrate
// while a visible screen control is still static HTML.
function withPressReady(scope: "drawer" | "screen") {
  return ({ default: View }: { default: ComponentType }) =>
    function InteractiveScreen() {
      usePressReady(scope)
      return <View />
    }
}

// Split client views at the client boundary. Next still renders the selected
// screen into the static page, without shipping the other editors with it.
export const Settings = dynamic(() =>
  import("@/components/lab/screens/settings").then(withPressReady("screen"))
)
export const Files = dynamic(() =>
  import("@/components/lab/screens/files").then(withPressReady("screen"))
)
export const Agent = dynamic(() => import("@/components/lab/screens/agent"))
export const Records = dynamic(() =>
  import("@/components/lab/screens/records").then(withPressReady("screen"))
)
export const Product = dynamic(() =>
  import("@/components/lab/screens/product").then(withPressReady("screen"))
)
export const Photos = dynamic(() =>
  import("@/components/lab/screens/photos").then(withPressReady("drawer"))
)
export const Issues = dynamic(() =>
  import("@/components/lab/screens/issues").then(withPressReady("screen"))
)
export const Kit = dynamic(() =>
  import("@/components/lab/screens/kit").then(withPressReady("screen"))
)
export const Docs = dynamic(() =>
  import("@/components/lab/screens/docs").then(withPressReady("drawer"))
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
