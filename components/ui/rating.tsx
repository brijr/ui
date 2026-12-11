import * as React from "react"
import {
  Rating as RatingPrimitive,
  RatingItem as RatingItemPrimitive,
  createRatingController,
} from "@ui-sdk/react/rating"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { StarIcon } from "lucide-react"
import { cn } from "cn"

/**
 * A row of stars. Put one `RatingItem` inside it; it renders once per star.
 * Left empty, Rating renders `<RatingItem />`, a star.
 */
function Rating({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof RatingPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <RatingPrimitive
      className={cn(
        // On touch the gap grows so each star's 44px hit area reaches its neighbour's without covering it.
        "group/rating flex w-fit max-w-full items-center gap-1 pointer-coarse:flex-wrap pointer-coarse:gap-6 data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children ?? <RatingItem />}
    </RatingPrimitive>
  )
}

/**
 * One star. Its children are the icon, `<RatingStar />` when left out, or a
 * function of the star's state. The radios that pick the score sit over it.
 */
function RatingItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof RatingItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <RatingItemPrimitive
      className={cn(
        "relative size-5 shrink-0 rounded-sm has-focus-visible:ring-3 has-focus-visible:ring-ring/50 group-aria-invalid/rating:has-focus-visible:ring-destructive/60 dark:group-aria-invalid/rating:has-focus-visible:ring-destructive/70 [&>[data-slot=rating-radio]]:cursor-pointer [&>[data-slot=rating-radio]]:outline-none pointer-coarse:[&>[data-slot=rating-radio]]:after:absolute pointer-coarse:[&>[data-slot=rating-radio]]:after:inset-x-0 pointer-coarse:[&>[data-slot=rating-radio]]:after:-inset-y-3 data-disabled:[&>[data-slot=rating-radio]]:cursor-not-allowed pointer-coarse:[&>[data-slot=rating-radio]:first-of-type]:after:-start-3 pointer-coarse:[&>[data-slot=rating-radio]:last-of-type]:after:-end-3",
        className
      )}
      {...props}
    >
      {children ?? <RatingStar />}
    </RatingItemPrimitive>
  )
}

/**
 * The icon inside a `RatingItem`, drawn twice: an outline, and a filled copy
 * clipped to how much of the star the score covers, so half stars and
 * averages like 4.2 show. `icon` swaps the star for another icon.
 */
function RatingStar({
  className,
  icon = <StarIcon />,
  render,
  ...props
}: Omit<PartProps<"span">, "className" | "children"> & {
  className?: string
  icon?: React.ReactElement
}) {
  return renderElement(
    "span",
    {
      "data-slot": "rating-star",
      "aria-hidden": true,
      className: cn(
        "pointer-events-none absolute inset-0 [&_svg]:size-full",
        className
      ),
      children: (
        <>
          <span className="absolute inset-0 text-control group-aria-invalid/rating:text-destructive forced-colors:text-[GrayText]">
            {icon}
          </span>
          <span className="absolute inset-0 text-brand [clip-path:inset(0_calc((1_-_var(--rating-fill))_*_100%)_0_0)] rtl:[clip-path:inset(0_0_0_calc((1_-_var(--rating-fill))_*_100%))] forced-colors:text-[CanvasText] [&_svg]:fill-current">
            {icon}
          </span>
        </>
      ),
      ...props,
    },
    render
  )
}

export { Rating, RatingItem, RatingStar, createRatingController }
