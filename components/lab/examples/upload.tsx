"use client"

import * as React from "react"
import { UploadIcon } from "lucide-react"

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

export default function UploadFiles() {
  const [uploads, setUploads] = React.useState<Upload[]>([
    { id: 1, name: "brand-guidelines.pdf", done: 62 },
  ])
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
            onValueChange={(files) =>
              setUploads((list) => [
                ...list,
                ...files.map((file) => ({
                  id: nextId++,
                  name: file.name,
                  done: 0,
                })),
              ])
            }
          >
            <FileInputDropzone>
              <UploadIcon aria-hidden="true" />
              <p className="min-w-0 flex-1 basis-32">Drop or paste files.</p>
              <FileInputTrigger size="sm" />
            </FileInputDropzone>
          </FileInput>
          {uploads.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {uploads.map((upload) => (
                <li key={upload.id} className="flex items-center gap-3">
                  <Progress value={upload.done} className="flex-1">
                    <ProgressLabel className="min-w-0 flex-1">
                      <span className="block truncate">{upload.name}</span>
                    </ProgressLabel>
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground tabular-nums"
                    >
                      {upload.done < 100 ? `${upload.done}%` : "Uploaded"}
                    </span>
                  </Progress>
                  <Button
                    size="xs"
                    variant="ghost"
                    aria-label={`${upload.done < 100 ? "Cancel" : "Remove"} ${upload.name}`}
                    onClick={() =>
                      setUploads((list) =>
                        list.filter((other) => other.id !== upload.id)
                      )
                    }
                  >
                    {upload.done < 100 ? "Cancel" : "Remove"}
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
