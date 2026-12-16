import * as React from "react"
import { Input as InputPrimitive } from "@ui-sdk/react/input"
import { cn } from "cn"

const inputClassName =
  "h-9 w-full min-w-0 pointer-coarse:min-h-11 rounded-lg border border-input bg-transparent px-3 py-1 text-base text-ellipsis outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:text-foreground placeholder:text-muted-foreground user-invalid:not-in-data-[slot=field]:border-destructive user-invalid:not-in-data-[slot=field]:ring-3 user-invalid:not-in-data-[slot=field]:ring-destructive/20 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 user-invalid:not-in-data-[slot=field]:focus-visible:border-destructive user-invalid:not-in-data-[slot=field]:focus-visible:ring-destructive/60 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 dark:bg-input/30 dark:user-invalid:not-in-data-[slot=field]:ring-destructive/40 dark:user-invalid:not-in-data-[slot=field]:focus-visible:ring-destructive/70 dark:disabled:bg-input/80 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 pointer-fine:text-sm [[readonly]]:bg-muted/50"

/**
 * The same box, for a control made of several parts: the box draws the border
 * and the focus ring, and the bare input inside draws neither. Input Group,
 * Number Input, Password Input, Date Picker, Combobox chips and Prompt Input
 * use it.
 */
const inputGroupClassName =
  "relative flex h-9 w-full min-w-0 pointer-coarse:min-h-11 items-center rounded-lg border border-input bg-transparent text-base has-user-invalid:not-in-data-[slot=field]:border-destructive has-user-invalid:not-in-data-[slot=field]:ring-3 has-user-invalid:not-in-data-[slot=field]:ring-destructive/20 has-[:is(input,textarea):focus-visible]:border-ring has-[:is(input,textarea):focus-visible]:ring-3 has-[:is(input,textarea):focus-visible]:ring-ring/50 has-user-invalid:not-in-data-[slot=field]:has-[:is(input,textarea):focus-visible]:border-destructive has-user-invalid:not-in-data-[slot=field]:has-[:is(input,textarea):focus-visible]:ring-destructive/60 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-aria-invalid:has-[:is(input,textarea):focus-visible]:border-destructive has-aria-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/60 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 data-readonly:bg-muted/50 dark:bg-input/30 dark:has-user-invalid:not-in-data-[slot=field]:ring-destructive/40 dark:has-user-invalid:not-in-data-[slot=field]:has-[:is(input,textarea):focus-visible]:ring-destructive/70 dark:has-aria-invalid:ring-destructive/40 dark:has-aria-invalid:has-[:is(input,textarea):focus-visible]:ring-destructive/70 dark:data-readonly:bg-muted/50 dark:data-disabled:bg-input/80 data-disabled:**:data-disabled:opacity-100! has-autofill:bg-info/10 dark:has-autofill:bg-info/20 pointer-fine:text-sm"

/** The bare input inside an `inputGroupClassName` box. */
const inputGroupControlClassName =
  "h-full w-full min-w-0 flex-1 rounded-[inherit] bg-transparent px-3 text-base text-ellipsis outline-none placeholder:text-muted-foreground autofill:bg-clip-text autofill:[-webkit-text-fill-color:var(--foreground)] disabled:cursor-not-allowed pointer-fine:text-sm"

/** A 28px icon button. On touch its width reserves a separate 44px target. */
const inputGroupButtonClassName =
  "relative inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none select-none not-data-disabled:hover:bg-muted not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:active:bg-muted not-data-disabled:active:text-foreground pointer-coarse:after:absolute pointer-coarse:w-11 pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function Input({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof InputPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <InputPrimitive
      // A value lays out in the direction of its first letter, so an email in
      // a right-to-left form keeps its start in view. Empty, it follows the
      // page. So does a password, whose alignment would hint at its first letter.
      className={cn(
        inputClassName,
        "not-[[type=password]]:[unicode-bidi:plaintext]",
        className
      )}
      {...props}
    />
  )
}

export {
  Input,
  inputClassName,
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
}
