"use client"

import * as React from "react"
import {
  Carousel as CarouselPrimitive,
  CarouselContent as CarouselContentPrimitive,
  CarouselIndicator as CarouselIndicatorPrimitive,
  CarouselIndicatorGroup as CarouselIndicatorGroupPrimitive,
  CarouselItem as CarouselItemPrimitive,
  CarouselNext as CarouselNextPrimitive,
  CarouselPlayToggle as CarouselPlayTogglePrimitive,
  CarouselPrevious as CarouselPreviousPrimitive,
  CarouselViewport as CarouselViewportPrimitive,
  createCarouselController,
} from "@ui-sdk/react/carousel"
import { type VariantProps } from "class-variance-authority"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"

type ButtonLook = Pick<VariantProps<typeof buttonVariants>, "variant" | "size">

function Carousel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CarouselPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CarouselPrimitive
      className={cn(
        "group/carousel relative flex w-full min-w-0 flex-col gap-3",
        className
      )}
      {...props}
    />
  )
}

function CarouselViewport({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CarouselViewportPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CarouselViewportPrimitive
      className={cn(
        // Slides carry half the gap on each side, and the viewport reaches out
        // by that much, so they line up with the carousel's edges.
        "min-w-0 [scrollbar-width:none] rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-dragging:cursor-grabbing data-horizontal:-mx-2 data-vertical:-my-2",
        className
      )}
      {...props}
    />
  )
}

function CarouselContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CarouselContentPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CarouselContentPrimitive
      className={cn(
        "flex data-vertical:h-full data-vertical:flex-col",
        className
      )}
      {...props}
    />
  )
}

function CarouselItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CarouselItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <CarouselItemPrimitive
      className={cn(
        // Half the gap on each side, so `basis-1/2` or `basis-1/3` fits that
        // many in view. A caption with no spaces, like a camera file name,
        // breaks inside its slide instead of running into the next.
        "min-w-0 shrink-0 grow-0 basis-full wrap-break-word data-horizontal:px-2 data-vertical:py-2",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  children,
  variant = "outline",
  size = "icon-sm",
  ...props
}: Omit<React.ComponentProps<typeof CarouselPreviousPrimitive>, "className"> &
  ButtonLook & { className?: string }) {
  return (
    <CarouselPreviousPrimitive
      aria-label={children == null ? "Previous slide" : undefined}
      data-variant={variant}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon
            aria-hidden="true"
            className="group-data-vertical/carousel:hidden rtl:rotate-180"
          />
          <ChevronUpIcon
            aria-hidden="true"
            className="hidden group-data-vertical/carousel:block"
          />
        </>
      )}
    </CarouselPreviousPrimitive>
  )
}

function CarouselNext({
  className,
  children,
  variant = "outline",
  size = "icon-sm",
  ...props
}: Omit<React.ComponentProps<typeof CarouselNextPrimitive>, "className"> &
  ButtonLook & { className?: string }) {
  return (
    <CarouselNextPrimitive
      aria-label={children == null ? "Next slide" : undefined}
      data-variant={variant}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? (
        <>
          <ChevronRightIcon
            aria-hidden="true"
            className="group-data-vertical/carousel:hidden rtl:rotate-180"
          />
          <ChevronDownIcon
            aria-hidden="true"
            className="hidden group-data-vertical/carousel:block"
          />
        </>
      )}
    </CarouselNextPrimitive>
  )
}

function CarouselIndicatorGroup({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof CarouselIndicatorGroupPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <CarouselIndicatorGroupPrimitive
      className={cn(
        "flex flex-wrap items-center gap-2 pointer-coarse:gap-9 pointer-coarse:p-4.5",
        className
      )}
      {...props}
    />
  )
}

function CarouselIndicator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof CarouselIndicatorPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <CarouselIndicatorPrimitive
      className={cn(
        // The dot has a 6px interior. The 19px inset on each edge reaches 44px.
        // The current page's dot stretches, so it reads without color too.
        // Under reduced motion it snaps to length and only the color fades.
        "relative h-2 w-2 shrink-0 cursor-pointer rounded-full border border-transparent bg-control transition-[background-color] duration-(--duration-state) ease-(--easing-state) outline-none after:absolute after:-inset-1 hover:bg-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted-foreground data-[selected]:w-5 data-[selected]:bg-primary motion-safe:transition-[width,background-color] motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-move) pointer-coarse:after:-inset-4.75",
        className
      )}
      {...props}
    />
  )
}

function CarouselPlayToggle({
  className,
  children,
  variant = "outline",
  size = "icon-sm",
  ...props
}: Omit<React.ComponentProps<typeof CarouselPlayTogglePrimitive>, "className"> &
  ButtonLook & { className?: string }) {
  return (
    <CarouselPlayTogglePrimitive
      data-variant={variant}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ??
        ((state) =>
          state.playing ? (
            <>
              <PauseIcon aria-hidden="true" />
              <span className="sr-only">Pause slides</span>
            </>
          ) : (
            <>
              <PlayIcon aria-hidden="true" />
              <span className="sr-only">Play slides</span>
            </>
          ))}
    </CarouselPlayTogglePrimitive>
  )
}

export {
  Carousel,
  CarouselViewport,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicatorGroup,
  CarouselIndicator,
  CarouselPlayToggle,
  createCarouselController,
}
