import * as React from "react"
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio"
import { cn } from "cn"

function RadioGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <RadioGroupPrimitive className={cn("grid gap-3", className)} {...props} />
  )
}

function RadioGroupItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof RadioPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <RadioPrimitive
      className={cn(
        "peer aspect-square size-4 shrink-0 rounded-full border border-input text-primary transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioIndicator className="relative flex size-full items-center justify-center after:size-2 after:rounded-full after:bg-primary after:content-['']" />
    </RadioPrimitive>
  )
}

export { RadioGroup, RadioGroupItem }
