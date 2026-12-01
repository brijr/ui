import * as React from "react"
import { Input as InputPrimitive } from "@ui-sdk/react/input"
import { cn } from "cn"

const inputClassName =
  "h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-3 py-1 text-base transition-colors outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground user-invalid:border-destructive user-invalid:ring-3 user-invalid:ring-destructive/20 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 user-invalid:focus-visible:border-destructive user-invalid:focus-visible:ring-destructive/60 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 dark:bg-input/30 dark:user-invalid:border-destructive/50 dark:user-invalid:ring-destructive/40 dark:user-invalid:focus-visible:ring-destructive/70 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 md:pointer-fine:text-sm [[readonly]]:bg-muted/50"

/**
 * The same box, for a control made of several parts: the box draws the border
 * and the focus ring, and the bare input inside draws neither. Input Group,
 * Number Input, Password Input, Date Picker, Combobox chips and Prompt Input
 * use it.
 */
const inputGroupClassName =
  "relative flex h-9 w-full min-w-0 items-center rounded-lg border border-input bg-transparent text-base transition-colors has-user-invalid:border-destructive has-user-invalid:ring-3 has-user-invalid:ring-destructive/20 has-[:is(input,textarea):focus-visible]:border-ring has-[:is(input,textarea):focus-visible]:ring-3 has-[:is(input,textarea):focus-visible]:ring-ring/50 has-user-invalid:has-[:is(input,textarea):focus-visible]:border-destructive has-user-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/60 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-aria-invalid:has-[:is(input,textarea):focus-visible]:border-destructive has-aria-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/60 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 data-readonly:bg-muted/50 dark:bg-input/30 dark:has-user-invalid:border-destructive/50 dark:has-user-invalid:ring-destructive/40 dark:has-user-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/70 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40 dark:has-aria-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/70 dark:data-disabled:bg-input/80 md:pointer-fine:text-sm"

/** The bare input inside an `inputGroupClassName` box. */
const inputGroupControlClassName =
  "h-full w-full min-w-0 flex-1 rounded-[inherit] bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:pointer-fine:text-sm"

/** A 28px icon button inside an `inputGroupClassName` box. */
const inputGroupButtonClassName =
  "relative inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none select-none not-data-disabled:hover:bg-muted not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function Input({
  className,
  ...props
}: Omit<React.ComponentProps<typeof InputPrimitive>, "className"> & {
  className?: string
}) {
  return <InputPrimitive className={cn(inputClassName, className)} {...props} />
}

export {
  Input,
  inputClassName,
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
}
