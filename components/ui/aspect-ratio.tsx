import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

function AspectRatio({
  className,
  ratio = 1,
  style,
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "style"> & {
  className?: string
  ratio?: number
  style?: React.CSSProperties
}) {
  return renderElement(
    "div",
    {
      "data-slot": "aspect-ratio",
      style: { aspectRatio: ratio, ...style },
      className: cn("relative w-full", className),
      ...props,
    },
    render
  )
}

export { AspectRatio }
