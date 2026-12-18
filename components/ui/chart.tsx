"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import {
  Area,
  Bar,
  Funnel,
  Legend,
  Line,
  Pie,
  Radar,
  RadialBar,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  usePlotArea,
  type LegendPayload,
  type TooltipPayloadEntry,
} from "recharts"

/**
 * Each series by its data key: the name people read, and its color. Leave
 * `color` out to take the next of `--chart-1` to `--chart-5`. Past five they
 * repeat, so give a sixth series its own `color` or group the rest as "Other".
 */
type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
    color?: string
  }
>

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("Chart parts must be inside a <ChartContainer />")
  }
  return context
}

const series = new Set<unknown>([
  Area,
  Bar,
  Funnel,
  Line,
  Pie,
  Radar,
  RadialBar,
  Scatter,
])

/** Every data set the chart draws: its own, then each series' own, like a Pie's. */
function dataOf(chart: React.ReactElement<Record<string, unknown>>) {
  return [
    chart.props.data,
    ...(React.Children.map(chart.props.children as React.ReactNode, (child) =>
      React.isValidElement<{ data?: unknown }>(child) ? child.props.data : null
    ) ?? []),
  ]
}

/** The layout tokens, in the form Recharts takes. Reduced motion makes the duration 0. */
function layoutMotion() {
  const style = getComputedStyle(document.documentElement)
  const duration = style.getPropertyValue("--duration-layout").trim()
  return {
    // Recharts takes milliseconds; the token may be written in either unit.
    animationDuration:
      (parseFloat(duration) || 0) * (duration.endsWith("ms") ? 1 : 1000),
    animationEasing: style.getPropertyValue("--easing-move").trim() as
      `cubic-bezier(${string})` | undefined,
  }
}

/**
 * Sizes a Recharts chart to its box and gives each series in `config` a
 * `--color-<key>` variable, so the chart fills with `var(--color-desktop)`.
 * `aria-label` names the chart, which takes focus and steps through its
 * points with the arrow keys.
 *
 * The chart draws in place when it mounts. Once its data changes, its series
 * move to the new values over `--duration-layout` with `--easing-move`. The
 * tooltip follows the pointer and arrow keys without lag. A series or tooltip
 * that sets its own `isAnimationActive` keeps it.
 */
function ChartContainer({
  className,
  config,
  style,
  children,
  render,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: Omit<PartProps<"div">, "className" | "style" | "children"> & {
  className?: string
  style?: React.CSSProperties
  config: ChartConfig
  /** One Recharts chart, like `<BarChart>`. */
  children: React.ReactElement<Record<string, unknown>>
}) {
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, item], index) => [
      `--color-${key}`,
      item.color ?? `var(--chart-${(index % 5) + 1})`,
    ])
  )

  // The data it mounted with. Animation starts once any of it is replaced.
  const [initial] = React.useState(() => dataOf(children))
  const data = dataOf(children)
  const changed =
    data.length !== initial.length ||
    data.some((value, index) => value !== initial[index])
  const motion = React.useMemo(
    () => (changed ? layoutMotion() : null),
    [changed]
  )

  // Recharts puts the name on its focusable surface, the element the
  // accessibility layer moves through with the keyboard.
  const chart = React.cloneElement(children, {
    accessibilityLayer: children.props.accessibilityLayer ?? true,
    "aria-label": ariaLabel ?? children.props["aria-label"],
    "aria-labelledby": ariaLabelledBy ?? children.props["aria-labelledby"],
    "aria-describedby": ariaDescribedBy ?? children.props["aria-describedby"],
    children: React.Children.map(
      children.props.children as React.ReactNode,
      (child) => {
        if (!React.isValidElement<Record<string, unknown>>(child)) return child
        if (child.type === Tooltip) {
          return React.cloneElement(child, {
            isAnimationActive: child.props.isAnimationActive ?? false,
          })
        }
        if (!series.has(child.type)) return child
        return React.cloneElement(child, {
          isAnimationActive:
            child.props.isAnimationActive ?? (motion ? "auto" : false),
          animationDuration:
            child.props.animationDuration ?? motion?.animationDuration,
          animationEasing:
            child.props.animationEasing ?? motion?.animationEasing,
        })
      }
    ),
  })

  return renderElement(
    "div",
    {
      "data-slot": "chart",
      style: { ...colors, ...style },
      className: cn(
        // The initial 320px plot can exceed its column before hydration.
        // Use the chart container because Recharts gives the immediate parent zero width.
        // Recharts places tick labels for left-to-right text, so the plot keeps
        // that direction on a right-to-left page; the tooltip and legend follow the page.
        "@container flex aspect-video w-full min-w-0 justify-center text-xs [&_.recharts-active-dot_.recharts-dot]:stroke-background [&_.recharts-cartesian-axis-line]:stroke-border [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-axis-tick-line]:stroke-border [&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-layer]:outline-none [&_.recharts-polar-angle-axis-tick_text]:fill-muted-foreground [&_.recharts-polar-grid_line]:stroke-border [&_.recharts-polar-grid_path]:stroke-border [&_.recharts-polar-radius-axis-tick_text]:fill-muted-foreground [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_line]:stroke-border [&_.recharts-sector]:stroke-background [&_.recharts-sector]:outline-none [&_.recharts-surface]:rounded-md [&_.recharts-surface]:outline-none [&_.recharts-surface]:[direction:ltr] [&_.recharts-surface:focus-visible]:ring-3 [&_.recharts-surface:focus-visible]:ring-ring/50 [&_.recharts-wrapper]:max-w-[100cqi]",
        className
      ),
      ...props,
      children: (
        <ChartContext.Provider value={{ config }}>
          <ResponsiveContainer initialDimension={{ width: 320, height: 180 }}>
            {chart}
          </ResponsiveContainer>
        </ChartContext.Provider>
      ),
    },
    render
  )
}

/** Recharts' `Tooltip`. Pass `content={<ChartTooltipContent />}`. */
const ChartTooltip = Tooltip

/** Recharts' `Legend`. Pass `content={<ChartLegendContent />}`. */
const ChartLegend = Legend

function configFor(
  config: ChartConfig,
  item: TooltipPayloadEntry | LegendPayload,
  key: string
) {
  const payload =
    typeof item.payload === "object" && item.payload !== null
      ? (item.payload as Record<string, unknown>)
      : {}
  const fromItem = (item as unknown as Record<string, unknown>)[key]
  const name =
    typeof payload[key] === "string"
      ? (payload[key] as string)
      : typeof fromItem === "string"
        ? fromItem
        : key
  return config[name] ?? config[key]
}

function ChartTooltipContent({
  active,
  payload,
  label,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  labelFormatter,
  formatter,
  nameKey,
  labelKey,
}: {
  active?: boolean
  payload?: ReadonlyArray<TooltipPayloadEntry>
  label?: React.ReactNode
  className?: string
  /** How each series is marked beside its value. */
  indicator?: "dot" | "line" | "dashed"
  hideLabel?: boolean
  hideIndicator?: boolean
  labelFormatter?: (
    label: React.ReactNode,
    payload: ReadonlyArray<TooltipPayloadEntry>
  ) => React.ReactNode
  formatter?: (
    value: TooltipPayloadEntry["value"],
    name: TooltipPayloadEntry["name"],
    item: TooltipPayloadEntry,
    index: number
  ) => React.ReactNode
  /** The data field that names each series, when it isn't the data key. */
  nameKey?: string
  /** The data field the label comes from, when it isn't the axis value. */
  labelKey?: string
}) {
  const { config } = useChart()
  const plot = usePlotArea()

  if (!active || !payload?.length) return null

  const [first] = payload
  const labelConfig = configFor(
    config,
    first,
    labelKey ?? String(first.dataKey ?? first.name ?? "value")
  )
  const labelText =
    !labelKey && typeof label === "string"
      ? (config[label]?.label ?? label)
      : (labelConfig?.label ?? label)
  const heading = hideLabel
    ? null
    : labelFormatter
      ? labelFormatter(labelText, payload)
      : labelText
  const inline = payload.length === 1 && indicator !== "dot"

  return (
    // Recharts never starts the tooltip left of the plot, so it leaves room
    // for the y-axis: 64px, or more when the axis is wider.
    <div
      data-slot="chart-tooltip"
      style={
        plot
          ? ({ "--chart-plot-x": `${plot.x}px` } as React.CSSProperties)
          : undefined
      }
      className={cn(
        "grid max-w-[min(18rem,calc(100cqi-max(64px,var(--chart-plot-x,0px))))] min-w-[min(8rem,calc(100cqi-max(64px,var(--chart-plot-x,0px))))] grid-cols-[minmax(0,1fr)] items-start gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-(--elevation-popup) forced-colors:border",
        className
      )}
    >
      {heading != null && !inline ? (
        <div className="wrap-break-word">{heading}</div>
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = nameKey ?? String(item.name ?? item.dataKey ?? "value")
            const itemConfig = configFor(config, item, key)
            const color =
              (typeof item.payload === "object" &&
              item.payload !== null &&
              "fill" in item.payload
                ? String(item.payload.fill)
                : undefined) ?? item.color

            return (
              <div
                key={`${String(item.dataKey)}-${index}`}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:size-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : hideIndicator ? null : (
                      <span
                        aria-hidden="true"
                        data-indicator={indicator}
                        style={{ "--indicator": color } as React.CSSProperties}
                        className="shrink-0 rounded-[2px] border-(--indicator) bg-(--indicator) data-[indicator=dashed]:my-0.5 data-[indicator=dashed]:w-0 data-[indicator=dashed]:border-[1.5px] data-[indicator=dashed]:border-dashed data-[indicator=dashed]:bg-transparent data-[indicator=dot]:size-2.5 data-[indicator=line]:w-1 forced-colors:forced-color-adjust-none"
                      />
                    )}
                    {/* The name wraps beside the value until its longest word
                    no longer fits; then the value goes under it. */}
                    <div
                      className={cn(
                        "flex min-w-0 flex-1 flex-wrap justify-between gap-x-4 gap-y-1 leading-none",
                        inline ? "items-end" : "items-center"
                      )}
                    >
                      <div className="flex min-w-0 grow basis-[min-content] flex-col gap-1.5 leading-tight wrap-break-word">
                        {inline ? <div>{heading}</div> : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label ?? item.name}
                        </span>
                      </div>
                      {item.value != null ? (
                        // A minus sign stays before the number on a
                        // right-to-left page. Not `dir`, which would turn
                        // `ms-auto` around.
                        <span className="ms-auto font-mono text-foreground tabular-nums [unicode-bidi:plaintext]">
                          {typeof item.value === "number"
                            ? item.value.toLocaleString()
                            : String(item.value)}
                        </span>
                      ) : null}
                    </div>
                  </>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

function ChartLegendContent({
  className,
  payload,
  verticalAlign = "bottom",
  hideIcon = false,
  nameKey,
}: {
  className?: string
  payload?: ReadonlyArray<LegendPayload>
  verticalAlign?: "top" | "middle" | "bottom"
  hideIcon?: boolean
  /** The data field that names each series, when it isn't the data key. */
  nameKey?: string
}) {
  const { config } = useChart()

  if (!payload?.length) return null

  return (
    <ul
      data-slot="chart-legend"
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-1",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item) => {
          const key = nameKey ?? String(item.dataKey ?? "value")
          const itemConfig = configFor(config, item, key)

          return (
            <li
              key={String(item.value)}
              className="flex items-center gap-1.5 wrap-anywhere text-muted-foreground [&>svg]:size-3 [&>svg]:shrink-0"
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <span
                  aria-hidden="true"
                  style={{ "--indicator": item.color } as React.CSSProperties}
                  className="size-2.5 shrink-0 rounded-[2px] bg-(--indicator) forced-colors:forced-color-adjust-none"
                />
              )}
              {itemConfig?.label ?? item.value}
            </li>
          )
        })}
    </ul>
  )
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
}
