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

type Limit = { label: string; used: number; of: number; unit: string }

const plan: Limit[] = [
  { label: "Projects", used: 4, of: 10, unit: "" },
  { label: "Storage", used: 46, of: 50, unit: " GB" },
  { label: "Emails", used: 1200, of: 5000, unit: "" },
]

export default function Usage({ limits = plan }: { limits?: Limit[] }) {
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
        {limits.length === 0 ? (
          <p className="text-muted-foreground">
            Nothing on this plan has a limit.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {limits.map(({ label, used, of, unit }) => {
              const amount = `${used.toLocaleString("en-US")} of ${of.toLocaleString("en-US")}${unit}`
              // Past the limit, at it, or within 10% of it.
              const state =
                used > of
                  ? "Over limit"
                  : used === of
                    ? "Full"
                    : used / of > 0.9
                      ? "Almost full"
                      : null
              return (
                <Progress
                  key={label}
                  value={used}
                  max={of}
                  getValueLabel={() =>
                    state ? `${amount}, ${state.toLowerCase()}` : amount
                  }
                >
                  <ProgressLabel>{label}</ProgressLabel>
                  {state ? (
                    <Badge
                      variant={
                        state === "Over limit" ? "destructive" : "warning"
                      }
                    >
                      {state}
                    </Badge>
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="ms-auto text-muted-foreground tabular-nums"
                  >
                    {amount}
                  </span>
                </Progress>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
