"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { Case, Demo } from "../demo"

const visits = [
  { month: "Jan", desktop: 186, mobile: 80, tablet: 42 },
  { month: "Feb", desktop: 305, mobile: 200, tablet: 61 },
  { month: "Mar", desktop: 237, mobile: 120, tablet: 55 },
  { month: "Apr", desktop: 173, mobile: 190, tablet: 70 },
  { month: "May", desktop: 209, mobile: 130, tablet: 48 },
  { month: "Jun", desktop: 264, mobile: 140, tablet: 66 },
]

const visitsConfig = {
  desktop: { label: "Desktop" },
  mobile: { label: "Mobile" },
  tablet: { label: "Tablet" },
} satisfies ChartConfig

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-3)" },
} satisfies ChartConfig

const indicators = ["dot", "line", "dashed"] as const

export default function ChartDemo() {
  return (
    <>
      <Demo
        title="Bar"
        layout="stack"
        note="Each series in the config gets a --color-<key> variable, from --chart-1 on unless it names a color. Tab to a chart and use the arrow keys to step through its points."
      >
        <Case label="one series · color" className="w-full max-w-xl">
          <ChartContainer
            config={revenueConfig}
            aria-label="Revenue by month"
            className="h-56"
          >
            <BarChart
              data={visits.map((row) => ({
                month: row.month,
                revenue: row.desktop * 12,
              }))}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Case>
        <Case label="two series · legend" className="w-full max-w-xl">
          <ChartContainer
            config={visitsConfig}
            aria-label="Visits by device and month"
            className="h-56"
          >
            <BarChart data={visits}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
              <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Case>
      </Demo>

      <Demo title="Area and line" layout="stack">
        <Case label="area · three series · stacked" className="w-full max-w-xl">
          <ChartContainer
            config={visitsConfig}
            aria-label="Visits by device, stacked"
            className="h-56"
          >
            <AreaChart data={visits} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip
                content={<ChartTooltipContent indicator="line" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              {(["tablet", "mobile", "desktop"] as const).map((key) => (
                <Area
                  key={key}
                  dataKey={key}
                  type="natural"
                  stackId="visits"
                  fill={`var(--color-${key})`}
                  fillOpacity={0.4}
                  stroke={`var(--color-${key})`}
                />
              ))}
            </AreaChart>
          </ChartContainer>
        </Case>
        <Case label="line · two series" className="w-full max-w-xl">
          <ChartContainer
            config={{
              desktop: { label: "Desktop", color: "var(--chart-2)" },
              mobile: { label: "Mobile", color: "var(--chart-5)" },
            }}
            aria-label="Desktop and mobile visits by month"
            className="h-56"
          >
            <LineChart data={visits} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <ChartLegend
                verticalAlign="top"
                content={<ChartLegendContent verticalAlign="top" />}
              />
              <Line
                dataKey="desktop"
                type="monotone"
                stroke="var(--color-desktop)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="mobile"
                type="monotone"
                stroke="var(--color-mobile)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </Case>
      </Demo>

      <Demo
        title="Tooltip"
        note="Each chart opens its tooltip on the fourth month with defaultIndex, to show the indicators."
      >
        {indicators.map((indicator) => (
          <Case
            key={indicator}
            label={`indicator="${indicator}"`}
            className="w-full max-w-64"
          >
            <ChartContainer
              config={visitsConfig}
              aria-label={`Visits, ${indicator} indicator`}
              className="h-44"
            >
              <BarChart data={visits}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip
                  defaultIndex={3}
                  content={<ChartTooltipContent indicator={indicator} />}
                />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={2} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={2} />
              </BarChart>
            </ChartContainer>
          </Case>
        ))}
        <Case label="hideLabel · hideIndicator" className="w-full max-w-64">
          <ChartContainer
            config={visitsConfig}
            aria-label="Visits, no label"
            className="h-44"
          >
            <BarChart data={visits}>
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <ChartTooltip
                defaultIndex={3}
                content={<ChartTooltipContent hideLabel hideIndicator />}
              />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={2} />
              <Bar dataKey="mobile" fill="var(--color-mobile)" radius={2} />
            </BarChart>
          </ChartContainer>
        </Case>
      </Demo>
    </>
  )
}
