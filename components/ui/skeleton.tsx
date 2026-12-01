import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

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
        "animate-pulse rounded-md bg-foreground/10 motion-reduce:animate-none",
        className
      ),
      ...props,
    },
    render
  )
}

export { Skeleton }
