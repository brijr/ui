import * as React from "react"

// Reopening during the exit animation reuses the popup DOM. Start a fresh
// uncontrolled form on open, keeping the old fields intact while closing.
export function usePreviewForm() {
  const [open, setOpen] = React.useState(false)
  const [formKey, restart] = React.useReducer((n: number) => n + 1, 0)
  function onOpenChange(next: boolean) {
    if (next) restart()
    setOpen(next)
  }
  return { open, onOpenChange, formKey }
}
