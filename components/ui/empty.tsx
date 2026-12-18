import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Left-aligned on purpose: an empty state sits where the content will be and
// reads like it, so it starts on the same edge.
const emptyVariants = cva(
  "flex w-full min-w-0 flex-col items-start gap-4 text-start text-sm",
  {
    variants: {
      variant: {
        default: "",
        outline: "rounded-xl border border-dashed p-6",
        muted: "rounded-xl bg-muted p-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Empty({
  className,
  variant = "default",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> &
  VariantProps<typeof emptyVariants> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty",
      "data-variant": variant,
      className: cn(emptyVariants({ variant }), className),
      ...props,
    },
    render
  )
}

function EmptyHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty-header",
      className: cn("flex max-w-prose flex-col items-start gap-1", className),
      ...props,
    },
    render
  )
}

/** An icon above the title. It is decorative, so the title has to say it all. */
function EmptyMedia({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty-media",
      "aria-hidden": true,
      className: cn(
        "mb-2 text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      ),
      ...props,
    },
    render
  )
}

function EmptyTitle({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty-title",
      className: cn("text-balance wrap-anywhere text-foreground", className),
      ...props,
    },
    render
  )
}

function EmptyDescription({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty-description",
      className: cn(
        "text-pretty wrap-anywhere text-muted-foreground [&_a]:rounded-sm [&_a]:text-foreground [&_a]:underline [&_a]:decoration-brand [&_a]:underline-offset-4 [&_a]:outline-none [&_a]:focus-visible:ring-3 [&_a]:focus-visible:ring-ring/50",
        className
      ),
      ...props,
    },
    render
  )
}

/** The way out: usually one button, sometimes a link beside it. */
function EmptyContent({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "empty-content",
      className: cn("flex flex-wrap items-center gap-2", className),
      ...props,
    },
    render
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  emptyVariants,
}
