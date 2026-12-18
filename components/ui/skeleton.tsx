import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

/**
 * Holds the space of what is loading. It pulses in opacity only, so it keeps
 * pulsing under reduced motion.
 */
function Skeleton({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "skeleton",
      className: cn(
        "animate-pulse rounded-md bg-foreground/10 forced-colors:bg-[GrayText] forced-colors:forced-color-adjust-none",
        className
      ),
      ...props,
    },
    render
  )
}

export { Skeleton }
