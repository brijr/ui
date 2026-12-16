import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

// A URL or an email as the text breaks where it has to, inline or in a flex row.
const linkVariants = cva(
  "group/link rounded-sm wrap-anywhere transition-[color] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default:
          "underline decoration-brand underline-offset-4 hover:text-muted-foreground focus-visible:text-muted-foreground active:text-muted-foreground",
        muted:
          "text-muted-foreground hover:text-foreground focus-visible:text-foreground active:text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/**
 * A text link, with an optional ↗ after it. It sits in a line of text, so it
 * takes no larger touch area. Render a router's link through `render`.
 */
function Link({
  className,
  variant = "default",
  external = false,
  arrow = external,
  newTabLabel = "opens in a new tab",
  render,
  children,
  ...props
}: Omit<PartProps<"a">, "className"> &
  VariantProps<typeof linkVariants> & {
    className?: string
    /** Opens in a new tab and shows ↗. */
    external?: boolean
    /** Shows ↗ after the text. Defaults to `external`. */
    arrow?: boolean
    /** Read after the text of an `external` link. */
    newTabLabel?: string
  }) {
  const extra = (
    <>
      {arrow && (
        // The word joiner keeps the arrow on the line with the last word.
        <span aria-hidden className="whitespace-nowrap">
          {"\u2060"}
          <ArrowUpRightIcon
            data-icon="inline-end"
            strokeWidth={1.5}
            // The glyph fills the middle of its box; the margins trim the rest.
            className="ms-[0.04em] -me-[0.2em] inline size-[1em] align-[-0.125em] motion-safe:transition-[translate] motion-safe:group-hover/link:-translate-y-px motion-safe:group-focus-visible/link:-translate-y-px motion-safe:group-hover/link:ltr:translate-x-px motion-safe:group-focus-visible/link:ltr:translate-x-px rtl:-scale-x-100 motion-safe:group-hover/link:rtl:-translate-x-px motion-safe:group-focus-visible/link:rtl:-translate-x-px"
          />
        </span>
      )}
      {external && newTabLabel && (
        <span className="sr-only"> ({newTabLabel})</span>
      )}
    </>
  )

  return renderElement(
    "a",
    {
      "data-slot": "link",
      "data-variant": variant,
      "data-external": external || undefined,
      className: cn(linkVariants({ variant }), className),
      ...(external && { target: "_blank", rel: "noopener noreferrer" }),
      ...props,
      children:
        typeof children === "function" ? (
          children
        ) : (
          <>
            {children}
            {extra}
          </>
        ),
    },
    render
  )
}

export { Link, linkVariants }
