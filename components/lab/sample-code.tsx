"use client"

import * as React from "react"
import { CodeIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const Source = React.lazy(() => import("./sample-source"))

export function SampleCode({ name, title }: { name: string; title: string }) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Example code"
            title="Example code"
          />
        }
      >
        <CodeIcon aria-hidden />
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{title} code</DialogTitle>
        </DialogHeader>
        <React.Suspense
          fallback={
            <p role="status" className="min-h-64 text-sm text-muted-foreground">
              Loading code…
            </p>
          }
        >
          <Source key={name} name={name} />
        </React.Suspense>
      </DialogContent>
    </Dialog>
  )
}
