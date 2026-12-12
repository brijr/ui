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

// The current page's link takes the outline look; the rest stay ghost.
const currentClassName =
  "data-current:border-border data-current:bg-card data-current:focus-visible:border-ring data-current:hover:bg-muted data-current:hover:text-foreground dark:data-current:border-input dark:data-current:bg-input/30 dark:data-current:hover:bg-input/50 dark:data-current:focus-visible:border-ring"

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
        (({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious />
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? (
                  <PaginationLink page={item} />
                ) : (
                  <PaginationEllipsis />
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext />
            </PaginationItem>
          </>
        ))}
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
      className={cn("flex size-9 items-center justify-center", className)}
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
