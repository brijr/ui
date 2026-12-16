"use client"

import * as React from "react"
import {
  Field as FieldPrimitive,
  FieldControl,
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  FieldSet as FieldSetPrimitive,
  useFieldControl,
} from "@ui-sdk/react/field"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"

function FieldSet({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldSetPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldSetPrimitive
      className={cn("group/field-set flex min-w-0 flex-col gap-4", className)}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldLegendPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldLegendPrimitive
      className={cn(
        // A legend is not a flex item, so the set's gap never reaches it.
        "mb-2 text-sm wrap-anywhere data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldGroupPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldGroupPrimitive
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

const moveField = layoutMotion("field-error")

function Field({
  className,
  orientation = "vertical",
  ...props
}: Omit<React.ComponentProps<typeof FieldPrimitive>, "className"> & {
  className?: string
  /** `horizontal` puts a checkbox, switch or radio beside its label. */
  orientation?: "vertical" | "horizontal"
}) {
  return (
    <FieldPrimitive
      data-orientation={orientation}
      className={cn(
        "group/field flex min-w-0 flex-col gap-1.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:items-start data-[orientation=horizontal]:gap-2 data-[orientation=horizontal]:[&>:is([data-slot=checkbox],[data-slot=radio],[data-slot=switch][data-size=sm])]:mt-px data-[orientation=horizontal]:has-[>[data-slot=switch][data-size=default]]:[&>:is([data-slot=field-label],[data-slot=field-content])]:pt-0.5",
        className
      )}
      {...mergeProps({ ref: moveField }, props)}
    />
  )
}

function FieldContent({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "field-content",
      className: cn("flex min-w-0 flex-1 flex-col gap-1.5", className),
      ...props,
    },
    render
  )
}

function FieldLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldLabelPrimitive
      className={cn(
        // Text around a link stays one line of text, and so does text alone, so a
        // wrapped label keeps its * after the last word. A control or an icon gets a gap.
        // Dims with a disabled Field, and when only its own control is disabled.
        "group/field-label flex w-fit max-w-full items-center gap-2 text-sm wrap-anywhere select-none not-has-[>:not(a,b,strong,em,code)]:block group-has-[[aria-labelledby][data-disabled]]/field:opacity-50 group-data-[orientation=horizontal]/field:grow group-data-[orientation=horizontal]/field:in-data-[slot=field-content]:w-full has-[>:is(a,b,strong,em,code)]:not-has-[>[data-slot]]:block data-invalid:text-destructive data-required:after:-ms-1.5 data-required:after:self-start data-required:after:text-destructive data-required:after:content-['*'/''] data-required:not-has-[>:not(a,b,strong,em,code)]:after:ms-0.5 data-required:has-[>:is(a,b,strong,em,code)]:not-has-[>[data-slot]]:after:ms-0.5 data-disabled:opacity-50",
        // Wrapping a whole Field makes a choice card, which draws the focus ring for the control inside.
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-input has-[>[data-slot=field]]:p-3 has-[>[data-slot=field]]:font-normal has-[>[data-slot=field]]:transition-colors has-[>[data-slot=field]]:after:hidden has-[>[data-slot=field]]:has-data-checked:border-brand has-[>[data-slot=field]]:has-data-checked:bg-brand/5 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldDescriptionPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldDescriptionPrimitive
      className={cn(
        "text-sm text-pretty wrap-anywhere text-muted-foreground data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldError({
  className,
  ...props
}: Omit<React.ComponentProps<typeof FieldErrorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FieldErrorPrimitive
      className={cn(
        "text-sm text-pretty wrap-anywhere text-destructive",
        className
      )}
      {...props}
    />
  )
}

export {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
}
