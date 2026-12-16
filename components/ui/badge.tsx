import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-5.5 w-fit max-w-full shrink-0 items-center justify-center-safe gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs whitespace-nowrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-destructive/60 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 [a]:relative [a]:overflow-visible [a]:pointer-coarse:after:absolute [a]:pointer-coarse:after:inset-x-0 [a]:pointer-coarse:after:-inset-y-3 [&>span]:min-w-0 [&>span]:truncate [&>svg]:pointer-events-none [&>svg]:size-3! [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground [a]:hover:bg-primary/80 [a]:active:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80 [a]:active:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/60 dark:bg-destructive/20 dark:focus-visible:ring-destructive/70 [a]:hover:bg-destructive/15 [a]:active:bg-destructive/15 dark:[a]:hover:bg-destructive/25 dark:[a]:active:bg-destructive/25",
        success:
          "bg-success/10 text-success dark:bg-success/20 [a]:hover:bg-success/15 [a]:active:bg-success/15 dark:[a]:hover:bg-success/25 dark:[a]:active:bg-success/25",
        warning:
          "bg-warning/10 text-warning dark:bg-warning/20 [a]:hover:bg-warning/15 [a]:active:bg-warning/15 dark:[a]:hover:bg-warning/25 dark:[a]:active:bg-warning/25",
        info: "bg-info/10 text-info dark:bg-info/20 [a]:hover:bg-info/15 [a]:active:bg-info/15 dark:[a]:hover:bg-info/25 dark:[a]:active:bg-info/25",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:active:bg-muted",
        ghost:
          "hover:bg-muted hover:text-foreground active:bg-muted active:text-foreground dark:hover:bg-muted/50 dark:active:bg-muted/50",
        link: "text-primary decoration-brand underline-offset-4 hover:underline active:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  children,
  ...props
}: Omit<PartProps<"span">, "className"> &
  VariantProps<typeof badgeVariants> & { className?: string }) {
  return renderElement(
    "span",
    {
      "data-slot": "badge",
      "data-variant": variant,
      className: cn(badgeVariants({ variant }), className),
      ...props,
      // Text goes in a span, so a label too long for the space ends in an
      // ellipsis instead of being cut off. `dir="auto"` keeps the start of
      // a Latin label visible on a right-to-left page, and the reverse.
      children:
        typeof children === "function"
          ? children
          : React.Children.map(children, (child) =>
              typeof child === "string" || typeof child === "number" ? (
                <span dir="auto">{child}</span>
              ) : (
                child
              )
            ),
    },
    render
  )
}

export { Badge, badgeVariants }
