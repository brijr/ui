import * as React from "react"
import {
  Checkbox as CheckboxPrimitive,
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator,
} from "@ui-sdk/react/checkbox"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "lucide-react"

function Checkbox({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof CheckboxPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <CheckboxPrimitive
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-xs border border-input transition-colors outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-3.75 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:not-data-checked:border-input aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 aria-invalid:aria-checked:border-primary data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-[indeterminate]:bg-primary data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[>[data-slot=field]]/field-label:focus-visible:data-checked:border-primary dark:data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxIndicator className="group/checkbox-indicator grid place-content-center text-current transition-none [&>svg]:size-3.5">
        <CheckIcon className="group-data-[indeterminate]/checkbox-indicator:hidden" />
        <MinusIcon className="hidden group-data-[indeterminate]/checkbox-indicator:block" />
      </CheckboxIndicator>
    </CheckboxPrimitive>
  )
}

function CheckboxGroup<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CheckboxGroupPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <CheckboxGroupPrimitive<T>
      className={cn("flex flex-col gap-3", className)}
      {...props}
    />
  )
}

export { Checkbox, CheckboxGroup }
