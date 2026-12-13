"use client"

import * as React from "react"
import { CodeIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
          <DialogDescription>
            Choose a demonstration and copy its standalone file.
          </DialogDescription>
        </DialogHeader>
        <React.Suspense fallback={<p role="status">Loading code…</p>}>
          <Source key={name} name={name} />
        </React.Suspense>
      </DialogContent>
    </Dialog>
  )
}
