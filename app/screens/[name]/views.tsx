"use client"

import dynamic from "next/dynamic"
import { useEffect } from "react"

// Split client views at the client boundary. Next still renders the selected
// screen into the static page, without shipping the other editors with it.
export const Settings = dynamic(
  () => import("@/components/lab/screens/settings")
)
export const Files = dynamic(() => import("@/components/lab/screens/files"))
export const Agent = dynamic(() => import("@/components/lab/screens/agent"))
export const Records = dynamic(() => import("@/components/lab/screens/records"))
export const Product = dynamic(() => import("@/components/lab/screens/product"))
export const Photos = dynamic(() => import("@/components/lab/screens/photos"))
export const Issues = dynamic(() => import("@/components/lab/screens/issues"))
export const Kit = dynamic(() => import("@/components/lab/screens/kit"))
export const Docs = dynamic(() => import("@/components/lab/screens/docs"))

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
