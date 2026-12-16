import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/** One section of a ledger: an optional `LedgerTitle` over a `LedgerList`. */
function Ledger({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "ledger",
      className: cn("flex min-w-0 flex-col gap-2 text-sm", className),
      ...props,
    },
    render
  )
}

/** The section label, with a hairline under it. Render a heading with `render`. */
function LedgerTitle({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "ledger-title",
      className: cn(
        "border-b pb-1.5 text-sm text-pretty wrap-break-word text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

function LedgerList({
  className,
  render,
  ...props
}: Omit<PartProps<"dl">, "className"> & { className?: string }) {
  return renderElement(
    "dl",
    {
      "data-slot": "ledger-list",
      className: cn("flex min-w-0 flex-col gap-1 text-sm", className),
      ...props,
    },
    render
  )
}

const ledgerItemVariants = cva(
  // Baseline, so a value in a larger size or a badge still reads on the
  // label's line.
  "flex min-w-0 items-baseline justify-between gap-4",
  {
    variants: {
      variant: {
        default: "",
        // The sum under the lines above it: a hairline, and a label as strong
        // as its value.
        total: "mt-1 border-t pt-2 *:data-[slot=ledger-label]:text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/**
 * A row: a `LedgerLabel` at the start and a `LedgerValue` at the end.
 * `variant="total"` sets off a sum under the rows before it.
 */
function LedgerItem({
  className,
  variant = "default",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> &
  VariantProps<typeof ledgerItemVariants> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "ledger-item",
      "data-variant": variant,
      className: cn(ledgerItemVariants({ variant }), className),
      ...props,
    },
    render
  )
}

function LedgerLabel({
  className,
  render,
  ...props
}: Omit<PartProps<"dt">, "className"> & { className?: string }) {
  return renderElement(
    "dt",
    {
      "data-slot": "ledger-label",
      className: cn(
        // It keeps its width up to half the row, and wraps past that, so a
        // long value takes the room instead of squeezing a short label.
        "max-w-1/2 shrink-0 wrap-break-word text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

function LedgerValue({
  className,
  render,
  children,
  ...props
}: Omit<PartProps<"dd">, "className"> & { className?: string }) {
  return renderElement(
    "dd",
    {
      "data-slot": "ledger-value",
      className: cn(
        // A long value wraps under itself, still flush to the end.
        "ms-auto min-w-0 text-end text-pretty wrap-break-word tabular-nums",
        className
      ),
      ...props,
      // Text keeps its own direction, so "−$1,284.50" or an address still
      // reads left to right on a right-to-left page, and the reverse.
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

export { Ledger, LedgerItem, LedgerLabel, LedgerList, LedgerTitle, LedgerValue }
