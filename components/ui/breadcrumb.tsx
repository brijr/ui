import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import { cn } from "cn"

function Breadcrumb({
  render,
  ...props
}: Omit<PartProps<"nav">, "className"> & { className?: string }) {
  return renderElement(
    "nav",
    { "aria-label": "Breadcrumb", "data-slot": "breadcrumb", ...props },
    render
  )
}

function BreadcrumbList({
  className,
  render,
  ...props
}: Omit<PartProps<"ol">, "className"> & { className?: string }) {
  return renderElement(
    "ol",
    {
      "data-slot": "breadcrumb-list",
      className: cn(
        // On touch, wrapped rows sit far enough apart for the links' 44px areas.
        "flex flex-wrap items-center gap-1.5 text-sm wrap-anywhere text-muted-foreground sm:gap-2.5 pointer-coarse:gap-y-7",
        className
      ),
      ...props,
    },
    render
  )
}

function BreadcrumbItem({
  className,
  render,
  ...props
}: Omit<PartProps<"li">, "className"> & { className?: string }) {
  return renderElement(
    "li",
    {
      "data-slot": "breadcrumb-item",
      className: cn("inline-flex items-center gap-1.5", className),
      ...props,
    },
    render
  )
}

function BreadcrumbLink({
  className,
  render,
  ...props
}: Omit<PartProps<"a">, "className"> & { className?: string }) {
  return renderElement(
    "a",
    {
      "data-slot": "breadcrumb-link",
      className: cn(
        "relative rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:text-foreground pointer-coarse:min-w-10 pointer-coarse:after:absolute pointer-coarse:after:-inset-x-0.5 pointer-coarse:after:-inset-y-3.5",
        className
      ),
      ...props,
    },
    render
  )
}

function BreadcrumbPage({
  className,
  render,
  ...props
}: Omit<PartProps<"span">, "className"> & { className?: string }) {
  return renderElement(
    "span",
    {
      "data-slot": "breadcrumb-page",
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      className: cn("font-normal text-foreground", className),
      ...props,
    },
    render
  )
}

function BreadcrumbSeparator({
  className,
  children,
  render,
  ...props
}: Omit<PartProps<"li">, "className"> & { className?: string }) {
  return renderElement(
    "li",
    {
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("[&>svg]:size-3.5", className),
      ...props,
      children: children ?? <ChevronRightIcon className="rtl:rotate-180" />,
    },
    render
  )
}

function BreadcrumbEllipsis({
  className,
  render,
  ...props
}: Omit<PartProps<"span">, "className" | "children"> & {
  className?: string
}) {
  return renderElement(
    "span",
    {
      "data-slot": "breadcrumb-ellipsis",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("flex size-5 items-center justify-center", className),
      ...props,
      children: <MoreHorizontalIcon className="size-4" />,
    },
    render
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
