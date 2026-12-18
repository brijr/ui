"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  Tabs as TabsPrimitive,
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
  createTabsController,
} from "@ui-sdk/react/tabs"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"

const moveTabs = layoutMotion("tabs-panel")

const revealed = new WeakSet<HTMLElement>()

function scrollToSelectedTab(list: HTMLElement) {
  const tab = list.querySelector('[role="tab"][aria-selected="true"]')
  if (!tab || list.scrollWidth <= list.clientWidth) return
  const edge = list.getBoundingClientRect()
  const box = tab.getBoundingClientRect()
  if (box.left < edge.left) list.scrollLeft -= edge.left - box.left
  else if (box.right > edge.right) list.scrollLeft += box.right - edge.right
}

/**
 * UI SDK scrolls a tab into view when it becomes selected. This does the same
 * for the tab selected when the list first lays out, and again once web fonts
 * have loaded and resized the tabs, unless someone has scrolled the list.
 */
function revealSelectedTab(list: HTMLElement | null) {
  if (!list || !list.clientWidth || revealed.has(list)) return
  revealed.add(list)
  scrollToSelectedTab(list)
  const left = list.scrollLeft
  if (!("fonts" in document)) return
  document.fonts.ready.then(() => {
    if (list.isConnected && list.scrollLeft === left) scrollToSelectedTab(list)
  })
}

function Tabs<T extends string = string>({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsPrimitive<T>>, "className"> & {
  className?: string
}) {
  return (
    <TabsPrimitive<T>
      className={cn(
        "flex max-w-full min-w-0 flex-col gap-2 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start",
        className
      )}
      {...mergeProps({ ref: moveTabs }, props)}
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
        // A row too long for its container scrolls, and clips at its edges. On
        // touch it grows, since a hit area can't reach past them.
        "group/tabs-list relative isolate inline-flex h-9 w-fit max-w-full items-center justify-center-safe rounded-lg bg-muted p-0.5 text-muted-foreground data-[orientation=horizontal]:[scrollbar-width:none] data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overscroll-x-contain data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch pointer-coarse:data-[orientation=horizontal]:h-11",
        className
      )}
      {...mergeProps({ ref: revealSelectedTab }, props)}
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
        // It slides by transform and resizes to the tab. It doesn't slide into
        // its first place, or after an arrow key: the marker lands with focus.
        "absolute top-0 left-0 z-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-md bg-card shadow-(--elevation-control) duration-(--duration-layout) ease-(--easing-move) not-data-visible:hidden group-has-focus-visible/tabs-list:duration-0 data-[activation-direction=none]:duration-0 motion-safe:transition-[translate,width,height] dark:bg-foreground/15",
        className
      )}
      {...props}
    />
  )
}

/** A vertical tab's label wraps, so a narrow list can't push its panel out. */
function TabsTrigger({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TabsTabPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TabsTabPrimitive
      className={cn(
        // A selected tab past the edge of a scrolling list is in view from the
        // first paint where the browser supports it, before revealSelectedTab.
        "data-[orientation=horizontal]:data-[selected]:snap-end data-[orientation=horizontal]:data-[selected]:[scroll-initial-target:nearest]",
        "relative z-1 inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors outline-none select-none group-has-focus-visible/tabs-list:duration-0 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:text-foreground data-[orientation=vertical]:h-auto data-[orientation=vertical]:min-h-8 data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start data-[orientation=vertical]:py-1.5 data-[orientation=vertical]:text-start data-[orientation=vertical]:wrap-anywhere data-[orientation=vertical]:whitespace-normal data-[selected]:text-foreground pointer-coarse:min-w-11 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5 pointer-coarse:data-[orientation=vertical]:min-h-11 pointer-coarse:data-[orientation=vertical]:after:inset-y-0 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
        "min-w-0 flex-1 rounded-md wrap-anywhere outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

export {
  Tabs,
  TabsList,
  TabsIndicator,
  TabsTrigger,
  TabsContent,
  createTabsController,
}
