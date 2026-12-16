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
        // The side padding keeps focus rings inside the clip. Under reduced
        // motion the height snaps and only the fade is left.
        "-mx-1 h-(--collapsible-panel-height) overflow-hidden px-1 text-sm wrap-break-word transition-[opacity] duration-(--duration-state) ease-(--easing-state) data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-safe:transition-[height,opacity] motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-enter) motion-safe:data-ending-style:duration-(--duration-layout-exit)",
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
