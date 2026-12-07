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
      className: cn(
        // A photo gets a faint inner edge, so a light one doesn't bleed into
        // the page; it follows the image's own rounding.
        "relative w-full *:[img,video]:outline-1 *:[img,video]:-outline-offset-1 *:[img,video]:outline-black/10 dark:*:[img,video]:outline-white/10",
        className
      ),
      ...props,
    },
    render
  )
}

export { AspectRatio }
