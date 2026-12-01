"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress, ProgressLabel } from "@/components/ui/progress"

const limits = [
  { label: "Projects", used: 4, of: 10, unit: "" },
  { label: "Storage", used: 46, of: 50, unit: " GB" },
  { label: "Emails", used: 1200, of: 5000, unit: "" },
]

export default function Usage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Usage</CardTitle>
        <CardDescription>Emails reset November 1.</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Upgrade
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {limits.map(({ label, used, of, unit }) => (
            <Progress
              key={label}
              value={used}
              max={of}
              getValueLabel={() =>
                `${used.toLocaleString("en-US")} of ${of.toLocaleString("en-US")}${unit}${used / of > 0.9 ? ", almost full" : ""}`
              }
            >
              <ProgressLabel>{label}</ProgressLabel>
              {used / of > 0.9 ? (
                <Badge variant="warning">Almost full</Badge>
              ) : null}
              <span
                aria-hidden="true"
                className="ml-auto text-muted-foreground tabular-nums"
              >
                {used.toLocaleString("en-US")} of {of.toLocaleString("en-US")}
                {unit}
              </span>
            </Progress>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
