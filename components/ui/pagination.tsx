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

// The current page's link takes the outline look; the rest stay ghost.
const currentClassName =
  "data-current:border-border data-current:bg-background data-current:hover:bg-muted data-current:hover:text-foreground dark:data-current:border-input dark:data-current:bg-input/30 dark:data-current:hover:bg-input/50"

function Pagination({
  className,
  "aria-label": ariaLabel = "pagination",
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
      className={cn("flex flex-row items-center gap-1", className)}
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
      aria-label={children ? undefined : "Go to previous page"}
      className={cn(
        buttonVariants({ variant: "ghost", size: "default" }),
        "gap-1 px-3",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon />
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
      aria-label={children ? undefined : "Go to next page"}
      className={cn(
        buttonVariants({ variant: "ghost", size: "default" }),
        "gap-1 px-3",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="hidden sm:block">Next</span>
          <ChevronRightIcon />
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
      aria-label="Go to first page"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        className
      )}
      {...props}
    >
      {children ?? <ChevronsLeftIcon />}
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
      aria-label="Go to last page"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        className
      )}
      {...props}
    >
      {children ?? <ChevronsRightIcon />}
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
}
