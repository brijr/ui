"use client"

import * as React from "react"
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

import { Button } from "@/components/ui/button"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { Case, Demo, Pattern } from "../demo"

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
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig

const indicators = ["dot", "line", "dashed"] as const

const weeks = [
  [12, 18, 9, 22, 15, 20, 11],
  [20, 9, 16, 12, 24, 8, 18],
  [8, 14, 21, 17, 10, 23, 13],
]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function Weeks() {
  const [week, setWeek] = React.useState(0)

  return (
    <>
      <ChartContainer
        config={revenueConfig}
        aria-label={`Orders by day, week ${week + 1}`}
        className="h-56"
      >
        <BarChart
          data={days.map((day, index) => ({
            day,
            revenue: weeks[week][index],
          }))}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={32} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
        </BarChart>
      </ChartContainer>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setWeek((n) => (n + 1) % weeks.length)}
      >
        Next week
      </Button>
    </>
  )
}

export default function ChartDemo() {
  return (
    <>
      <Demo title="Example" preview="paper">
        <div className="w-full max-w-xl">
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
        </div>
      </Demo>
      <Demo
        title="Bar"
        layout="stack"
        note="Tab to a chart and use the arrow keys to inspect each point. Series colors use --color-<key>, starting with --chart-1."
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
              <YAxis
                tickLine={false}
                axisLine={false}
                width={40}
                niceTicks="snap125"
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Area and line" layout="stack">
          <Case
            label="area · three series · stacked"
            className="w-full max-w-xl"
          >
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
                desktop: { label: "Desktop", color: "var(--chart-1)" },
                mobile: { label: "Mobile", color: "var(--chart-2)" },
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
        </Pattern>
        <Pattern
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
                  <Bar
                    dataKey="desktop"
                    fill="var(--color-desktop)"
                    radius={2}
                  />
                  <Bar dataKey="mobile" fill="var(--color-mobile)" radius={2} />
                </BarChart>
              </ChartContainer>
            </Case>
          ))}
          <Case label="long series name · wraps" className="w-full max-w-64">
            <ChartContainer
              config={{
                desktop: {
                  label: "Desktop visits, excluding bots and internal traffic",
                },
              }}
              aria-label="Visits, long series name"
              className="h-44"
            >
              <BarChart data={visits}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip
                  defaultIndex={3}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={2} />
              </BarChart>
            </ChartContainer>
          </Case>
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
        </Pattern>
        <Pattern
          title="Data changes"
          layout="stack"
          note="A chart draws in place when the page loads. When its data changes, the bars move to the new values over --duration-layout, and at once under reduced motion."
        >
          <Case label="new data · bars move" className="w-full max-w-xl">
            <Weeks />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
