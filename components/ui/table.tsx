import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { TableContainer } from "@/components/ui/table-container"

function Table({
  className,
  render,
  ...props
}: Omit<PartProps<"table">, "className"> & { className?: string }) {
  return (
    <TableContainer
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
    >
      {renderElement(
        "table",
        {
          "data-slot": "table",
          className: cn(
            "w-full caption-bottom text-sm tabular-nums",
            className
          ),
          ...props,
        },
        render
      )}
    </TableContainer>
  )
}

function TableHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"thead">, "className"> & { className?: string }) {
  return renderElement(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props,
    },
    render
  )
}

function TableBody({
  className,
  render,
  ...props
}: Omit<PartProps<"tbody">, "className"> & { className?: string }) {
  return renderElement(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props,
    },
    render
  )
}

function TableFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"tfoot">, "className"> & { className?: string }) {
  return renderElement(
    "tfoot",
    {
      "data-slot": "table-footer",
      className: cn("border-t bg-muted/50 [&>tr]:last:border-b-0", className),
      ...props,
    },
    render
  )
}

function TableRow({
  className,
  render,
  ...props
}: Omit<PartProps<"tr">, "className"> & { className?: string }) {
  return renderElement(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "border-b hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props,
    },
    render
  )
}

function TableHead({
  className,
  render,
  ...props
}: Omit<PartProps<"th">, "className"> & { className?: string }) {
  return renderElement(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "h-10 px-2.5 text-start align-middle font-normal whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:pe-0 pointer-coarse:[&:has([role=checkbox])]:h-11",
        className
      ),
      ...props,
    },
    render
  )
}

function TableCell({
  className,
  render,
  ...props
}: Omit<PartProps<"td">, "className"> & { className?: string }) {
  return renderElement(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2.5 align-middle font-normal whitespace-nowrap [&:has([role=checkbox])]:pe-0 pointer-coarse:[&:has([role=checkbox])]:py-3.5",
        className
      ),
      ...props,
    },
    render
  )
}

function TableCaption({
  className,
  render,
  ...props
}: Omit<PartProps<"caption">, "className"> & { className?: string }) {
  return renderElement(
    "caption",
    {
      "data-slot": "table-caption",
      className: cn("mt-4 text-sm text-muted-foreground", className),
      ...props,
    },
    render
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
