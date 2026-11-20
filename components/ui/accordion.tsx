import * as React from "react"
import {
  Accordion as AccordionPrimitive,
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel as AccordionPanelPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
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
          "group/accordion-trigger flex flex-1 items-center justify-between gap-4 rounded-md py-3.5 text-left text-sm font-medium transition-[color,box-shadow] outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none size-4 shrink-0 text-muted-foreground transition-transform duration-(--duration-layout) ease-(--easing-move) group-data-[open]/accordion-trigger:rotate-180"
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
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-(--duration-layout) ease-(--easing-move) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn("pt-0 pb-3.5", className)}>{children}</div>
    </AccordionPanelPrimitive>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
