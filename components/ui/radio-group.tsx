import * as React from "react"
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
  createRadioGroupController,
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
      className={cn(
        "group/radio-group grid gap-3 pointer-coarse:not-has-[>[data-slot=field-label]]:gap-6",
        className
      )}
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
        "peer relative aspect-square size-4 shrink-0 rounded-full border border-control text-primary outline-none [--primary:var(--brand)] group-aria-invalid/radio-group:border-destructive group-aria-invalid/radio-group:ring-3 group-aria-invalid/radio-group:ring-destructive/20 after:absolute after:-inset-x-3 after:-inset-y-1.5 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:not-data-checked:border-control group-aria-invalid/radio-group:focus-visible:border-destructive group-aria-invalid/radio-group:focus-visible:ring-destructive/60 not-data-disabled:not-data-readonly:not-focus-visible:active:ring-3 not-data-disabled:not-data-readonly:not-focus-visible:active:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-readonly:[--primary:var(--muted-foreground)] dark:bg-input/30 dark:group-aria-invalid/radio-group:ring-destructive/40 dark:group-aria-invalid/radio-group:focus-visible:ring-destructive/70 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 pointer-coarse:after:-inset-3.75 data-checked:border-primary group-has-[>[data-slot=field]]/field-label:focus-visible:data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioIndicator className="relative flex size-full items-center justify-center transition-[opacity,scale] ease-(--easing-enter) after:size-2 after:rounded-full after:bg-primary after:content-[''] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:scale-90" />
    </RadioPrimitive>
  )
}

export { RadioGroup, RadioGroupItem, createRadioGroupController }
