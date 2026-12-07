"use client"

import { useRouter, useSearchParams } from "next/navigation"

import { datasets, type Dataset } from "./types"

const labels: Record<Dataset, string> = {
  demo: "Demo data",
  worst: "Worst case",
  empty: "Empty",
  one: "One",
  huge: "1,000 rows",
}

/** Plain chrome, not part of the design under test. */
export function DatasetToggle({ value }: { value: Dataset }) {
  const router = useRouter()
  const params = useSearchParams()

  function select(next: Dataset) {
    const search = new URLSearchParams(params)
    search.set("data", next)
    router.replace(`?${search}`, { scroll: false })
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center font-sans">
      <div
        role="radiogroup"
        aria-label="Dataset"
        className="pointer-events-auto flex gap-0.5 rounded-full bg-muted p-0.75 shadow-sm"
      >
        {datasets.map((key) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={value === key}
            onClick={() => select(key)}
            className="cursor-pointer rounded-full px-3 py-1.5 text-xs text-foreground aria-checked:bg-background aria-checked:shadow-xs"
          >
            {labels[key]}
          </button>
        ))}
      </div>
    </div>
  )
}
