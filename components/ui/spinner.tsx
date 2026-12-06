import * as React from "react"
import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

const sizes = { sm: "0.875rem", default: "1rem", lg: "1.5rem" } as const

/**
 * Named "Loading" for screen readers. It isn't a live region: to announce the
 * wait, put it in one with text. Beside text that already says so, pass `aria-hidden` to make it decorative. `size` sets the svg's own width and
 * height, so a Button, Badge or a `size-*` class can still size it. It turns
 * at a constant speed, and pulses in place under reduced motion.
 */
function Spinner({
  className,
  size = "default",
  "aria-label": label = "Loading",
  "aria-hidden": hidden,
  ...props
}: Omit<React.ComponentProps<"svg">, "children" | "width" | "height"> & {
  size?: keyof typeof sizes
}) {
  const decorative = hidden === true || hidden === "true"

  return (
    <Loader2Icon
      data-slot="spinner"
      data-size={size}
      size={sizes[size]}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className={cn(
        "shrink-0 motion-safe:animate-spin motion-reduce:animate-pulse",
        className
      )}
      {...props}
    />
  )
}

export { Spinner }
