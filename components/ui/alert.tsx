import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "relative grid w-full grid-cols-[0_minmax(0,1fr)] items-start gap-y-0.5 rounded-lg border px-3.5 py-3 text-sm wrap-break-word has-[>svg]:grid-cols-[calc(var(--spacing)*4)_minmax(0,1fr)] has-[>svg]:gap-x-3 [&>svg]:mt-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "bg-card text-destructive *:data-[slot=alert-description]:text-destructive [&>svg]:text-current",
        success:
          "bg-card text-success *:data-[slot=alert-description]:text-success",
        warning:
          "bg-card text-warning *:data-[slot=alert-description]:text-warning",
        info: "bg-card text-info *:data-[slot=alert-description]:text-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant = "default",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> &
  VariantProps<typeof alertVariants> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "alert",
      "data-variant": variant,
      role: "alert",
      className: cn(alertVariants({ variant }), className),
      ...props,
    },
    render
  )
}

function AlertTitle({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "alert-title",
      // An empty title collapses instead of leaving a blank line.
      className: cn("col-start-2 min-h-4 text-balance empty:hidden", className),
      ...props,
    },
    render
  )
}

function AlertDescription({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "alert-description",
      className: cn(
        "col-start-2 text-sm text-pretty text-muted-foreground [&_p]:leading-relaxed [&>:is(p,ul,ol,div):not(:last-child)]:mb-1",
        className
      ),
      ...props,
    },
    render
  )
}

export { Alert, AlertTitle, AlertDescription, alertVariants }
