"use client"

import * as React from "react"

import { LabPageFrame } from "@/components/lab/page-frame"
import { Button } from "@/components/ui/button"

export default function ErrorPage({
  error,
  unstable_retry: retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <LabPageFrame title="This page didn’t load">
      <div className="py-8">
        <Button variant="outline" size="sm" onClick={() => retry()}>
          Try again
        </Button>
      </div>
    </LabPageFrame>
  )
}
