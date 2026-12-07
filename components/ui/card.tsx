import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  size?: "default" | "sm"
}) {
  return renderElement(
    "div",
    {
      "data-slot": "card",
      "data-size": size,
      className: cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm wrap-break-word text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:first-child]:outline-1 *:[img:first-child]:-outline-offset-1 *:[img:first-child]:outline-black/10 dark:*:[img:first-child]:outline-white/10 *:[img:last-child]:rounded-b-xl *:[img:last-child]:outline-1 *:[img:last-child]:-outline-offset-1 *:[img:last-child]:outline-black/10 dark:*:[img:last-child]:outline-white/10",
        className
      ),
      ...props,
    },
    render
  )
}

function CardHeader({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      ),
      ...props,
    },
    render
  )
}

function CardTitle({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-title",
      className: cn(
        "font-heading text-base leading-snug font-medium text-balance wrap-anywhere group-data-[size=sm]/card:text-sm",
        className
      ),
      ...props,
    },
    render
  )
}

function CardDescription({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-description",
      className: cn(
        "text-sm text-pretty wrap-anywhere text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

function CardAction({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-action",
      className: cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      ),
      ...props,
    },
    render
  )
}

function CardContent({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-(--card-spacing)", className),
      ...props,
    },
    render
  )
}

function CardFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "card-footer",
      className: cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)",
        className
      ),
      ...props,
    },
    render
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
