import * as React from "react"
import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator"
import { cn } from "cn"

function Separator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof SeparatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <SeparatorPrimitive
      className={cn(
        "shrink-0 bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
