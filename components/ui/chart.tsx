"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import {
  Legend,
  ResponsiveContainer,
  Tooltip,
  type LegendPayload,
  type TooltipPayloadEntry,
} from "recharts"

/**
 * Each series by its data key: the name people read, and its color. Leave
 * `color` out to take the next of `--chart-1` to `--chart-5`.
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

/**
 * Sizes a Recharts chart to its box and gives each series in `config` a
 * `--color-<key>` variable, so the chart fills with `var(--color-desktop)`.
 * `aria-label` names the chart, which takes focus and steps through its
 * points with the arrow keys.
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

  // Recharts puts the name on its focusable surface, the element the
  // accessibility layer moves through with the keyboard.
  const chart = React.cloneElement(children, {
    accessibilityLayer: children.props.accessibilityLayer ?? true,
    "aria-label": ariaLabel ?? children.props["aria-label"],
    "aria-labelledby": ariaLabelledBy ?? children.props["aria-labelledby"],
    "aria-describedby": ariaDescribedBy ?? children.props["aria-describedby"],
  })

  return renderElement(
    "div",
    {
      "data-slot": "chart",
      style: { ...colors, ...style },
      className: cn(
        "flex aspect-video w-full justify-center text-xs [&_.recharts-active-dot_.recharts-dot]:stroke-background [&_.recharts-cartesian-axis-line]:stroke-border [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-axis-tick-line]:stroke-border [&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-layer]:outline-none [&_.recharts-polar-angle-axis-tick_text]:fill-muted-foreground [&_.recharts-polar-grid_line]:stroke-border [&_.recharts-polar-grid_path]:stroke-border [&_.recharts-polar-radius-axis-tick_text]:fill-muted-foreground [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_line]:stroke-border [&_.recharts-sector]:stroke-background [&_.recharts-sector]:outline-none [&_.recharts-surface]:rounded-md [&_.recharts-surface]:outline-none [&_.recharts-surface:focus-visible]:ring-3 [&_.recharts-surface:focus-visible]:ring-ring/50",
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
    <div
      data-slot="chart-tooltip"
      className={cn(
        "grid min-w-32 items-start gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-(--elevation-popup)",
        className
      )}
    >
      {heading != null && !inline ? (
        <div className="font-medium">{heading}</div>
      ) : null}
      <div className="grid gap-1.5">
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
                        className="shrink-0 rounded-[2px] border-(--indicator) bg-(--indicator) data-[indicator=dashed]:my-0.5 data-[indicator=dashed]:w-0 data-[indicator=dashed]:border-[1.5px] data-[indicator=dashed]:border-dashed data-[indicator=dashed]:bg-transparent data-[indicator=dot]:size-2.5 data-[indicator=line]:w-1"
                      />
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between gap-4 leading-none",
                        inline ? "items-end" : "items-center"
                      )}
                    >
                      <div className="grid gap-1.5">
                        {inline ? (
                          <div className="font-medium">{heading}</div>
                        ) : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label ?? item.name}
                        </span>
                      </div>
                      {item.value != null ? (
                        <span className="font-mono font-medium text-foreground tabular-nums">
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
              className="flex items-center gap-1.5 text-muted-foreground [&>svg]:size-3"
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <span
                  aria-hidden="true"
                  style={{ "--indicator": item.color } as React.CSSProperties}
                  className="size-2.5 shrink-0 rounded-[2px] bg-(--indicator)"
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
