import * as React from "react"
import {
  Checkbox as CheckboxPrimitive,
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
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
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-xs border border-control transition-[background-color] outline-none [--primary-foreground:var(--brand-foreground)] [--primary:var(--brand)] group-has-disabled/field:opacity-50 group-aria-invalid/checkbox-group:border-destructive group-aria-invalid/checkbox-group:ring-3 group-aria-invalid/checkbox-group:ring-destructive/20 after:absolute after:-inset-x-3 after:-inset-y-1.5 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:not-data-checked:border-control group-aria-invalid/checkbox-group:focus-visible:border-destructive group-aria-invalid/checkbox-group:focus-visible:ring-destructive/60 not-data-disabled:not-data-readonly:not-focus-visible:active:ring-3 not-data-disabled:not-data-readonly:not-focus-visible:active:ring-ring/20 group-aria-invalid/checkbox-group:aria-checked:border-primary aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 aria-invalid:aria-checked:border-primary data-readonly:[--primary:var(--muted-foreground)] data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground dark:bg-input/30 dark:group-aria-invalid/checkbox-group:ring-destructive/40 dark:group-aria-invalid/checkbox-group:focus-visible:ring-destructive/70 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-[indeterminate]:bg-primary pointer-coarse:after:-inset-3.75 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[>[data-slot=field]]/field-label:focus-visible:data-checked:border-primary dark:data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxIndicator className="group/checkbox-indicator grid place-content-center text-current transition-[opacity,scale] ease-(--easing-enter) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:scale-90 [&>svg]:size-3.5">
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
      className={cn(
        "group/checkbox-group flex flex-col gap-3 pointer-coarse:not-has-[>[data-slot=field-label]]:gap-6",
        className
      )}
      {...props}
    />
  )
}

export {
  Checkbox,
  CheckboxGroup,
  createCheckboxController,
  createCheckboxGroupController,
}
