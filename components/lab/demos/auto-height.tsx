"use client"
import * as React from "react"
import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import { Demo } from "../demo"

export default function AutoHeightDemo() {
  const [count, setCount] = React.useState(2)
  return (
    <Demo
      title="Example"
      anchor="changing-rows"
      note="Remove a row and add it back before the list settles. The total follows the current height."
      preview="card"
    >
      <div className="flex w-full max-w-sm flex-col gap-4">
        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            variant="outline"
            disabled={!count}
            onClick={() => setCount((n) => n - 1)}
          >
            Remove row
          </Button>
          <Button
            size="sm"
            disabled={count === 3}
            onClick={() => setCount((n) => n + 1)}
          >
            Add row
          </Button>
        </div>
        <div>
          <AutoHeight>
            <ul className="divide-y text-sm">
              {["Salt flats", "Dolomites", "Oceanside"]
                .slice(0, count)
                .map((name) => (
                  <li key={name} className="py-3">
                    {name}
                  </li>
                ))}
            </ul>
          </AutoHeight>
          <p
            role="status"
            className="border-t pt-3 text-sm text-muted-foreground tabular-nums"
          >
            {count} {count === 1 ? "photo" : "photos"}
          </p>
        </div>
      </div>
    </Demo>
  )
}
