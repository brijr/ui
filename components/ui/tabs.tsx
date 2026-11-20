import * as React from "react"
import {
  Tabs as TabsPrimitive,
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs"
import { cn } from "cn"

function Tabs<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <TabsPrimitive<T>
      className={cn(
        "flex flex-col gap-2 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start",
        className
      )}
      {...props}
    />
  )
}

function TabsList({
  className,
  children,
  indicator = <TabsIndicator />,
  ...props
}: Omit<
  React.ComponentProps<typeof TabsListPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  /** The marker behind the selected tab. Pass your own, or `null` for none. */
  indicator?: React.ReactElement | null
}) {
  return (
    <TabsListPrimitive
      className={cn(
        "relative inline-flex h-9 w-fit items-center justify-center rounded-lg bg-muted p-0.5 text-muted-foreground data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className
      )}
      {...props}
    >
      {children}
      {indicator}
    </TabsListPrimitive>
  )
}

function TabsIndicator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsIndicatorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TabsIndicatorPrimitive
      className={cn(
        "absolute top-(--active-tab-top) left-(--active-tab-left) z-0 h-(--active-tab-height) w-(--active-tab-width) rounded-md bg-background shadow-(--elevation-control) transition-[top,left,width,height] duration-(--duration-layout) ease-(--easing-move) data-[activation-direction=none]:transition-none motion-reduce:transition-none dark:bg-foreground/15",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsTabPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TabsTabPrimitive
      className={cn(
        "relative z-1 inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-[orientation=vertical]:h-8 data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start data-[selected]:text-foreground pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsPanelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TabsPanelPrimitive
      className={cn(
        "flex-1 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsIndicator, TabsTrigger, TabsContent }
