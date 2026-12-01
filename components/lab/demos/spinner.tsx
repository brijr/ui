"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { Case, Demo } from "../demo"

const sizes = ["sm", "default", "lg"] as const

export default function SpinnerDemo() {
  return (
    <>
      <Demo title="Sizes" note="On its own it announces “Loading”.">
        {sizes.map((size) => (
          <Case key={size} label={size}>
            <Spinner size={size} />
          </Case>
        ))}
        <Case label="aria-label">
          <Spinner aria-label="Loading invoices" />
        </Case>
        <Case label="color from the text">
          <span className="text-muted-foreground">
            <Spinner />
          </span>
        </Case>
      </Demo>

      <Demo
        title="Beside text"
        note="aria-hidden makes it decorative, so the words are read once."
      >
        <Case label="loading row">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner aria-hidden />
            Loading invoices…
          </p>
        </Case>
        <Case label="badge">
          <Badge variant="info">
            <Spinner aria-hidden data-icon="inline-start" />
            Syncing
          </Badge>
        </Case>
      </Demo>

      <Demo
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
