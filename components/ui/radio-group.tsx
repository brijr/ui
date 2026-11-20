import * as React from "react"
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio"
import { cn } from "cn"

function RadioGroup<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <RadioGroupPrimitive<T>
      className={cn("group/radio-group grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof RadioPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <RadioPrimitive
      className={cn(
        "peer relative aspect-square size-4 shrink-0 rounded-full border border-input text-primary transition-colors outline-none group-aria-invalid/radio-group:border-destructive after:absolute after:-inset-3.75 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:not-data-checked:border-input aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 dark:bg-input/30 data-checked:border-primary group-has-[>[data-slot=field]]/field-label:focus-visible:data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioIndicator className="relative flex size-full items-center justify-center after:size-2 after:rounded-full after:bg-primary after:content-['']" />
    </RadioPrimitive>
  )
}

export { RadioGroup, RadioGroupItem }
