import * as React from "react"
import {
  SegmentedControl as SegmentedControlPrimitive,
  SegmentedControlIndicator as SegmentedControlIndicatorPrimitive,
  SegmentedControlItem as SegmentedControlItemPrimitive,
  createSegmentedControlController,
} from "@ui-sdk/react/segmented-control"
import { cn } from "cn"

function SegmentedControl<T extends string = string>({
  className,
  size = "default",
  children,
  indicator = <SegmentedControlIndicator />,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlPrimitive<T>>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  size?: "sm" | "default"
  /** The marker behind the checked item. Pass your own, or `null` for none. */
  indicator?: React.ReactElement | null
}) {
  return (
    <SegmentedControlPrimitive<T>
      data-size={size}
      className={cn(
        "group/segmented-control relative isolate inline-flex h-9 w-fit items-center rounded-lg bg-muted p-0.5 text-muted-foreground aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=horizontal]:data-[size=sm]:h-8 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      {indicator}
      {children}
    </SegmentedControlPrimitive>
  )
}

function SegmentedControlIndicator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlIndicatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SegmentedControlIndicatorPrimitive
      className={cn(
        "absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) -z-1 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-md bg-background shadow-(--elevation-control) transition-[top,left,width,height] duration-(--duration-layout) ease-(--easing-move) not-data-visible:hidden group-has-focus-visible/segmented-control:transition-none data-[activation-direction=none]:transition-none motion-reduce:transition-none dark:bg-foreground/15",
        className
      )}
      {...props}
    />
  )
}

function SegmentedControlItem({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof SegmentedControlItemPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none group-data-[orientation=vertical]/segmented-control:h-8 group-data-[orientation=vertical]/segmented-control:flex-none group-data-[orientation=vertical]/segmented-control:justify-start not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 group-aria-invalid/segmented-control:focus-visible:ring-destructive/60 not-data-disabled:active:text-foreground dark:group-aria-invalid/segmented-control:focus-visible:ring-destructive/70 pointer-coarse:group-data-[orientation=vertical]/segmented-control:h-11 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5 pointer-coarse:group-data-[orientation=vertical]/segmented-control:after:inset-y-0 pointer-coarse:group-data-[orientation=horizontal]/segmented-control:group-data-[size=sm]/segmented-control:after:-inset-y-2 data-checked:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  createSegmentedControlController,
}
