"use client"

import type { ComponentType } from "react"
import dynamic from "next/dynamic"

// One chunk each. A dynamic import in a Server Component would not split, and
// the import has to be written out for the bundler to see it.
const demos: Record<string, ComponentType> = {
  accordion: dynamic(() => import("./demos/accordion")),
  alert: dynamic(() => import("./demos/alert")),
  "alert-dialog": dynamic(() => import("./demos/alert-dialog")),
  "aspect-ratio": dynamic(() => import("./demos/aspect-ratio")),
  avatar: dynamic(() => import("./demos/avatar")),
  badge: dynamic(() => import("./demos/badge")),
  breadcrumb: dynamic(() => import("./demos/breadcrumb")),
  button: dynamic(() => import("./demos/button")),
  calendar: dynamic(() => import("./demos/calendar")),
  card: dynamic(() => import("./demos/card")),
  chart: dynamic(() => import("./demos/chart")),
  checkbox: dynamic(() => import("./demos/checkbox")),
  "code-block": dynamic(() => import("./demos/code-block")),
  collapsible: dynamic(() => import("./demos/collapsible")),
  "color-picker": dynamic(() => import("./demos/color-picker")),
  combobox: dynamic(() => import("./demos/combobox")),
  command: dynamic(() => import("./demos/command")),
  "context-menu": dynamic(() => import("./demos/context-menu")),
  conversation: dynamic(() => import("./demos/conversation")),
  "copy-button": dynamic(() => import("./demos/copy-button")),
  "date-picker": dynamic(() => import("./demos/date-picker")),
  dialog: dynamic(() => import("./demos/dialog")),
  drawer: dynamic(() => import("./demos/drawer")),
  "dropdown-menu": dynamic(() => import("./demos/dropdown-menu")),
  empty: dynamic(() => import("./demos/empty")),
  field: dynamic(() => import("./demos/field")),
  "file-input": dynamic(() => import("./demos/file-input")),
  "hover-card": dynamic(() => import("./demos/hover-card")),
  "image-cropper": dynamic(() => import("./demos/image-cropper")),
  input: dynamic(() => import("./demos/input")),
  "input-group": dynamic(() => import("./demos/input-group")),
  "input-otp": dynamic(() => import("./demos/input-otp")),
  kbd: dynamic(() => import("./demos/kbd")),
  label: dynamic(() => import("./demos/label")),
  markdown: dynamic(() => import("./demos/markdown")),
  menubar: dynamic(() => import("./demos/menubar")),
  message: dynamic(() => import("./demos/message")),
  "navigation-menu": dynamic(() => import("./demos/navigation-menu")),
  "number-input": dynamic(() => import("./demos/number-input")),
  "overlay-host": dynamic(() => import("./demos/overlay-host")),
  pagination: dynamic(() => import("./demos/pagination")),
  "password-input": dynamic(() => import("./demos/password-input")),
  popover: dynamic(() => import("./demos/popover")),
  progress: dynamic(() => import("./demos/progress")),
  "prompt-input": dynamic(() => import("./demos/prompt-input")),
  "radio-group": dynamic(() => import("./demos/radio-group")),
  resizable: dynamic(() => import("./demos/resizable")),
  "scroll-area": dynamic(() => import("./demos/scroll-area")),
  "segmented-control": dynamic(() => import("./demos/segmented-control")),
  select: dynamic(() => import("./demos/select")),
  separator: dynamic(() => import("./demos/separator")),
  sheet: dynamic(() => import("./demos/sheet")),
  skeleton: dynamic(() => import("./demos/skeleton")),
  slider: dynamic(() => import("./demos/slider")),
  spinner: dynamic(() => import("./demos/spinner")),
  switch: dynamic(() => import("./demos/switch")),
  table: dynamic(() => import("./demos/table")),
  tabs: dynamic(() => import("./demos/tabs")),
  textarea: dynamic(() => import("./demos/textarea")),
  toast: dynamic(() => import("./demos/toast")),
  toggle: dynamic(() => import("./demos/toggle")),
  "toggle-group": dynamic(() => import("./demos/toggle-group")),
  tooltip: dynamic(() => import("./demos/tooltip")),
  chat: dynamic(() => import("./demos/chat")),
}

/** The page for one entry in `entries.ts`. */
export function LabDemo({ name }: { name: string }) {
  const Demo = demos[name]
  return Demo ? <Demo /> : null
}
