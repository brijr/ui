import * as React from "react"
import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const toggleVariants = cva(
  "ui-action relative inline-flex max-w-full shrink-0 items-center justify-center gap-1.5 rounded-[calc(var(--radius)*var(--action-radius-scale,1))] text-center text-sm text-balance wrap-anywhere transition-[color,background-color] outline-none select-none not-data-disabled:hover:bg-muted not-data-disabled:hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:active:bg-foreground/[0.08] not-data-disabled:active:transition-[color] disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 data-pressed:bg-foreground/[0.07] data-pressed:text-foreground not-data-disabled:data-pressed:hover:bg-foreground/10 not-data-disabled:data-pressed:active:bg-foreground/[0.13] dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-pressed:bg-foreground/15 dark:not-data-disabled:data-pressed:hover:bg-foreground/20 dark:not-data-disabled:data-pressed:active:bg-foreground/25 pointer-coarse:after:absolute data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-border bg-card shadow-(--elevation-control) dark:border-input dark:bg-input/30 dark:not-data-disabled:hover:bg-input/50 dark:focus-visible:border-ring dark:not-data-disabled:active:bg-foreground/10",
      },
      size: {
        default:
          "min-h-9 min-w-9 px-2.5 py-1.5 pointer-coarse:after:-inset-1.25",
        sm: "min-h-8 min-w-8 px-2 py-1.5 pointer-coarse:after:-inset-1.75",
        lg: "min-h-10 min-w-10 px-3 py-2 pointer-coarse:after:-inset-0.75",
      },
    },
    // The insets above reach 44px from inside the outline's border. Without
    // it the area starts 1px further out, so it reaches 1px less far.
    compoundVariants: [
      {
        variant: "default",
        size: "default",
        className: "pointer-coarse:after:-inset-1",
      },
      {
        variant: "default",
        size: "sm",
        className: "pointer-coarse:after:-inset-1.5",
      },
      {
        variant: "default",
        size: "lg",
        className: "pointer-coarse:after:-inset-0.5",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// A toggle is a button, so it submits nothing: `name` is left out of the props
// on purpose. To submit pressed values, use a ToggleGroup with a `name`.
function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: Omit<React.ComponentProps<typeof TogglePrimitive>, "className" | "name"> &
  VariantProps<typeof toggleVariants> & { className?: string }) {
  return (
    <TogglePrimitive
      data-variant={variant}
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
