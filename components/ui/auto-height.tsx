"use client"

import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"

const followContent = layoutMotion(null)

/** Keep this wrapper mounted while editing the rows or text inside it. */
function AutoHeight({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "auto-height",
      ...mergeProps({ ref: followContent }, props),
      className: cn("flow-root min-w-0", className),
    },
    render
  )
}

export { AutoHeight }
