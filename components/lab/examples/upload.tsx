"use client"

import * as React from "react"
import { UploadIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  FileInput,
  FileInputDropzone,
  FileInputTrigger,
} from "@/components/ui/file-input"
import { Progress, ProgressLabel } from "@/components/ui/progress"

type Upload = { id: number; name: string; done: number }

let nextId = 2

export default function UploadFiles({
  uploads: initialUploads = [{ id: 1, name: "brand-guidelines.pdf", done: 62 }],
}: {
  uploads?: Upload[]
}) {
  const [uploads, setUploads] = React.useState<Upload[]>(initialUploads)
  const [rejected, setRejected] = React.useState<string[]>([])
  const trigger = React.useRef<HTMLButtonElement>(null)
  const busy = uploads.some((upload) => upload.done < 100)

  // Stands in for a real upload.
  React.useEffect(() => {
    if (!busy) return
    const timer = setInterval(
      () =>
        setUploads((list) =>
          list.map((upload) => ({
            ...upload,
            done: Math.min(upload.done + 4, 100),
          }))
        ),
      300
    )
    return () => clearInterval(timer)
  }, [busy])

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Upload files</CardTitle>
        <CardDescription>PDFs and images, up to 10 MB each.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <FileInput
            multiple
            accept={["image/*", ".pdf"]}
            maxSize={10_000_000}
            value={[]}
            onValueChange={(files) => {
              const added = files.map(({ name }) => ({
                id: nextId++,
                name,
                done: 0,
              }))
              setUploads((list) => [...list, ...added])
              setRejected([])
            }}
            onReject={(list) => setRejected(list.map(({ file }) => file.name))}
          >
            <FileInputDropzone>
              <UploadIcon aria-hidden="true" />
              <p className="min-w-0 flex-1 basis-32">Drop or paste files.</p>
              <FileInputTrigger ref={trigger} size="sm" />
            </FileInputDropzone>
          </FileInput>
          {rejected.length > 0 ? (
            <ul className="text-destructive">
              {rejected.map((name, index) => (
                <li key={index} className="wrap-anywhere">
                  {name} is not a PDF or image under 10 MB.
                </li>
              ))}
            </ul>
          ) : null}
          {uploads.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {uploads.map((upload) => (
                <li key={upload.id} className="flex items-center gap-3">
                  <Progress value={upload.done} className="min-w-0 flex-1">
                    <ProgressLabel className="min-w-0 flex-1">
                      {/* Wraps, so two names that differ near the end stay apart. */}
                      <span className="block wrap-anywhere" dir="auto">
                        {upload.name}
                      </span>
                    </ProgressLabel>
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground tabular-nums"
                    >
                      {upload.done < 100 ? `${upload.done}%` : "Uploaded"}
                    </span>
                  </Progress>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`${upload.done < 100 ? "Cancel" : "Remove"} ${upload.name}`}
                    onClick={(event) => {
                      const row = event.currentTarget.closest("li")
                      const next =
                        row?.nextElementSibling ?? row?.previousElementSibling
                      const target = next?.querySelector("button")
                      ;(target ?? trigger.current)?.focus()
                      setUploads((list) =>
                        list.filter((other) => other.id !== upload.id)
                      )
                    }}
                  >
                    <XIcon />
                  </Button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}
