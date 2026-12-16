"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"
import { cn } from "cn"
import { resizeText } from "@/lib/layout-motion"

function Textarea({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TextareaPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <TextareaPrimitive
      className={cn(
        "flex min-h-16 w-full overflow-y-auto rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none [unicode-bidi:plaintext] not-[[rows]]:field-sizing-content not-[[rows]]:max-h-64 placeholder:text-muted-foreground user-invalid:not-in-data-[slot=field]:border-destructive user-invalid:not-in-data-[slot=field]:ring-3 user-invalid:not-in-data-[slot=field]:ring-destructive/20 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 user-invalid:not-in-data-[slot=field]:focus-visible:border-destructive user-invalid:not-in-data-[slot=field]:focus-visible:ring-destructive/60 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 dark:bg-input/30 dark:user-invalid:not-in-data-[slot=field]:ring-destructive/40 dark:user-invalid:not-in-data-[slot=field]:focus-visible:ring-destructive/70 dark:disabled:bg-input/80 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 pointer-fine:text-sm [[readonly]]:bg-muted/50",
        className
      )}
      {...mergeProps({ ref: resizeText }, props)}
    />
  )
}

export { Textarea }
