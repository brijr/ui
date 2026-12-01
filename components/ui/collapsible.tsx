import * as React from "react"
import {
  Collapsible,
  CollapsiblePanel as CollapsiblePanelPrimitive,
  CollapsibleTrigger,
  createCollapsibleController,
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
        // The side padding keeps focus rings inside the clip.
        "-mx-1 h-(--collapsible-panel-height) overflow-hidden px-1 text-sm transition-[height] duration-(--duration-layout) ease-(--easing-move) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  createCollapsibleController,
}
