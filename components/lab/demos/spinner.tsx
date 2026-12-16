"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { Case, Demo, Pattern } from "../demo"

const sizes = ["sm", "default", "lg"] as const

export default function SpinnerDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner aria-hidden />
          Loading invoices…
        </p>
      </Demo>
      <Demo title="Sizes" note="On its own it announces “Loading”.">
        {sizes.map((size) => (
          <Case key={size} label={size} className="self-end">
            <Spinner size={size} />
          </Case>
        ))}
        <Case label="aria-label" className="self-end">
          <Spinner aria-label="Loading invoices" />
        </Case>
        <Case label="color from the text" className="self-end">
          <span className="text-muted-foreground">
            <Spinner />
          </span>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Beside text"
          note="aria-hidden makes it decorative, so the words are read once."
        >
          <Case label="badge">
            <Badge variant="info">
              <Spinner aria-hidden data-icon="inline-start" />
              Syncing
            </Badge>
          </Case>
        </Pattern>
        <Pattern
          title="In a Button"
          note="The button sizes it. Press one: a pending Button shows the second label and keeps its width."
        >
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <Case key={size} label={size}>
              <PendingButton size={size} />
            </Case>
          ))}
          <Case label="icon · disabled">
            <Button size="icon" variant="outline" disabled aria-label="Saving">
              <Spinner aria-hidden />
            </Button>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}

function PendingButton({ size }: { size: "xs" | "sm" | "default" | "lg" }) {
  return (
    <Button
      size={size}
      onClick={() => new Promise((resolve) => setTimeout(resolve, 2000))}
    >
      <span data-show="idle">Save changes</span>
      <span data-show="pending">
        <span className="inline-flex items-center gap-1.5">
          <Spinner aria-hidden />
          Saving…
        </span>
      </span>
    </Button>
  )
}
