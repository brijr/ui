import * as React from "react"
import {
  Collapsible,
  CollapsiblePanel as CollapsiblePanelPrimitive,
  CollapsibleTrigger,
} from "@ui-sdk/react/collapsible"
import { cn } from "cn"

function CollapsibleContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CollapsiblePanelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CollapsiblePanelPrimitive
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
