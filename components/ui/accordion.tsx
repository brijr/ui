import * as React from "react"
import {
  Accordion as AccordionPrimitive,
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel as AccordionPanelPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
  createAccordionController,
} from "@ui-sdk/react/accordion"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "cn"

function Accordion<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AccordionPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <AccordionPrimitive<T> className={cn("w-full", className)} {...props} />
  )
}

function AccordionItem<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AccordionItemPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <AccordionItemPrimitive<T>
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  header,
  ...props
}: Omit<
  React.ComponentProps<typeof AccordionTriggerPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  /** The heading around the trigger, an `h3` by default: `header={<h4 />}`. */
  header?: React.ReactElement
}) {
  return (
    <AccordionHeaderPrimitive className="flex" render={header}>
      <AccordionTriggerPrimitive
        className={cn(
          "group/accordion-trigger flex min-w-0 flex-1 items-center justify-between gap-4 rounded-md py-3.5 text-start text-sm wrap-anywhere underline-offset-4 outline-none select-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:underline data-disabled:pointer-events-none data-disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none mt-[calc((1lh-1rem)/2)] size-4 shrink-0 self-start text-muted-foreground duration-(--duration-layout-exit) ease-(--easing-move) group-data-[open]/accordion-trigger:rotate-180 group-data-[open]/accordion-trigger:duration-(--duration-layout) motion-safe:transition-[rotate]"
        />
      </AccordionTriggerPrimitive>
    </AccordionHeaderPrimitive>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof AccordionPanelPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <AccordionPanelPrimitive
      // The padding, taken back by the margin, keeps focus rings inside the clip.
      // The height travels on the move curve, like the chevron, and a taller
      // panel takes longer (see duration-panel in globals.css), so the rows
      // below glide instead of jumping. Under reduced motion it snaps and only
      // the fade is left.
      className="-mx-1 -mt-1 h-(--accordion-panel-height) overflow-hidden px-1 pt-1 text-sm transition-[opacity] duration-(--duration-state) ease-(--easing-state) data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-safe:transition-[height,opacity] motion-safe:duration-panel-(--accordion-panel-height) motion-safe:ease-(--easing-move) motion-safe:data-ending-style:duration-panel-exit-(--accordion-panel-height)"
      {...props}
    >
      <div className={cn("pt-0 pb-3.5 wrap-break-word", className)}>
        {children}
      </div>
    </AccordionPanelPrimitive>
  )
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  createAccordionController,
}
