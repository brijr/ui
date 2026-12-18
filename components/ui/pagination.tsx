"use client"

import * as React from "react"
import {
  Pagination as PaginationPrimitive,
  PaginationEllipsis as PaginationEllipsisPrimitive,
  PaginationFirst as PaginationFirstPrimitive,
  PaginationItem,
  PaginationLast as PaginationLastPrimitive,
  PaginationLink as PaginationLinkPrimitive,
  PaginationList as PaginationListPrimitive,
  PaginationNext as PaginationNextPrimitive,
  PaginationPrevious as PaginationPreviousPrimitive,
  createPaginationController,
  paginationRange,
} from "@ui-sdk/react/pagination"
import { type VariantProps } from "class-variance-authority"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"

// Keep adjacent hit boxes disjoint. A six-digit page can still grow past 44px.
const touchTarget =
  "pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:after:hidden"

type RangeItem = ReturnType<typeof paginationRange>[number]

/**
 * Nine 44px touch targets don't fit across a phone, so below `sm` the
 * default row drops the pages beside the current one. Merges that shorter
 * range into `items`: each item comes once, in order, marked with the only
 * width it shows at, so neither row shifts as the page changes.
 */
type RangeEntry = { item: RangeItem; at: number; only?: "wide" | "phone" }

function phoneRange(
  items: RangeItem[],
  page: number,
  pageCount: number
): RangeEntry[] {
  const start = items.indexOf("ellipsis-start")
  const end = items.indexOf("ellipsis-end")
  const boundaries = Math.min(
    1,
    start >= 0 ? start : end >= 0 ? items.length - 1 - end : 1
  )
  const phone = paginationRange({ page, pageCount, siblings: 0, boundaries })
  if (phone.length >= items.length) {
    return items.map((item, index) => ({ item, at: index }))
  }

  // A gap sorts just after the page before it.
  const at = (range: RangeItem[], index: number) => {
    const item = range[index]
    if (typeof item === "number") return item
    const before = range[index - 1]
    return (typeof before === "number" ? before : 0) + 0.5
  }
  const merged = new Map<RangeItem, RangeEntry>()
  items.forEach((item, index) =>
    merged.set(item, { item, at: at(items, index), only: "wide" })
  )
  phone.forEach((item, index) => {
    const entry = merged.get(item)
    if (entry) entry.only = undefined
    else merged.set(item, { item, at: at(phone, index), only: "phone" })
  })
  return [...merged.values()].sort((a, b) => a.at - b.at)
}

// The current page's link takes the outline look; the rest stay ghost.
// Forced colors draws every link's border, so the current one fills instead,
// over the tints above in either theme.
const currentClassName =
  "data-current:border-border data-current:bg-card data-current:focus-visible:border-ring data-current:hover:bg-muted data-current:hover:text-foreground dark:data-current:border-input dark:data-current:bg-input/30 dark:data-current:hover:bg-input/50 dark:data-current:focus-visible:border-ring forced-colors:data-current:bg-[Highlight]! forced-colors:data-current:text-[HighlightText]! forced-colors:data-current:outline-[HighlightText]! forced-colors:data-current:forced-color-adjust-none"

function Pagination({
  className,
  "aria-label": ariaLabel = "Pagination",
  ...props
}: Omit<React.ComponentProps<typeof PaginationPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PaginationPrimitive
      aria-label={ariaLabel}
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

/**
 * With no children it renders the standard row: Previous, a link for each
 * page with an ellipsis for each gap, and Next.
 */
function PaginationContent({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof PaginationListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PaginationListPrimitive
      className={cn(
        "flex flex-row flex-wrap items-center justify-center gap-x-1 gap-y-2 max-sm:gap-x-0.5 pointer-coarse:gap-y-1",
        className
      )}
      {...props}
    >
      {children ??
        (({ items, page, pageCount }) => {
          const range = phoneRange(items, page, pageCount)
          // Nothing presses a gap, so on a phone it gives its width to the
          // links. The phone row shows a link and a gap, or two gaps, as the
          // page changes: two gaps split that width, so Next stays put.
          const paired =
            range.filter(
              ({ item, only }) => only !== "wide" && typeof item !== "number"
            ).length > 1
          return (
            <>
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
              {range.map(({ item, only }) => (
                <PaginationItem
                  key={item}
                  className={cn(
                    only === "wide" && "max-sm:hidden",
                    only === "phone" && "sm:hidden"
                  )}
                >
                  {typeof item === "number" ? (
                    <PaginationLink page={item} />
                  ) : (
                    <PaginationEllipsis
                      className={
                        paired
                          ? "max-sm:w-7.5 max-sm:pointer-coarse:w-8.5"
                          : "max-sm:w-6 max-sm:pointer-coarse:w-6"
                      }
                    />
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
            </>
          )
        })}
    </PaginationListPrimitive>
  )
}

function PaginationLink({
  className,
  size = "icon",
  ...props
}: Omit<React.ComponentProps<typeof PaginationLinkPrimitive>, "className"> & {
  className?: string
  size?: VariantProps<typeof buttonVariants>["size"]
}) {
  return (
    <PaginationLinkPrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size }),
        currentClassName,
        // A long page number, like 128400, widens the link instead of spilling out.
        "min-w-max px-2 tabular-nums pointer-coarse:w-max",
        touchTarget,
        className
      )}
      {...props}
    />
  )
}

function PaginationPrevious({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof PaginationPreviousPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <PaginationPreviousPrimitive
      aria-label={children == null ? "Go to previous page" : undefined}
      className={cn(
        buttonVariants({ variant: "ghost", size: "default" }),
        "gap-1 ps-2.5 pe-3",
        children == null && "max-sm:w-9 max-sm:px-0",
        touchTarget,
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon className="rtl:rotate-180" />
          <span className="hidden sm:block">Previous</span>
        </>
      )}
    </PaginationPreviousPrimitive>
  )
}

function PaginationNext({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof PaginationNextPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PaginationNextPrimitive
      aria-label={children == null ? "Go to next page" : undefined}
      className={cn(
        buttonVariants({ variant: "ghost", size: "default" }),
        "gap-1 ps-3 pe-2.5",
        children == null && "max-sm:w-9 max-sm:px-0",
        touchTarget,
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="hidden sm:block">Next</span>
          <ChevronRightIcon className="rtl:rotate-180" />
        </>
      )}
    </PaginationNextPrimitive>
  )
}

function PaginationFirst({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof PaginationFirstPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PaginationFirstPrimitive
      aria-label={children == null ? "Go to first page" : undefined}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        touchTarget,
        className
      )}
      {...props}
    >
      {children ?? <ChevronsLeftIcon className="rtl:rotate-180" />}
    </PaginationFirstPrimitive>
  )
}

function PaginationLast({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof PaginationLastPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PaginationLastPrimitive
      aria-label={children == null ? "Go to last page" : undefined}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        touchTarget,
        className
      )}
      {...props}
    >
      {children ?? <ChevronsRightIcon className="rtl:rotate-180" />}
    </PaginationLastPrimitive>
  )
}

function PaginationEllipsis({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof PaginationEllipsisPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <PaginationEllipsisPrimitive
      // As wide as a link, so a row keeps its width as gaps come and go.
      className={cn(
        "flex size-9 items-center justify-center pointer-coarse:w-11",
        className
      )}
      {...props}
    >
      {children ?? <MoreHorizontalIcon className="size-4" />}
    </PaginationEllipsisPrimitive>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
  createPaginationController,
}
