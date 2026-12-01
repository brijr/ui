"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "@/components/ui/toast"

const start = [
  { name: "logo.svg", size: "4 KB" },
  { name: "contract.pdf", size: "182 KB" },
  { name: "team-photo.jpg", size: "2.4 MB" },
  { name: "notes.md", size: "6 KB" },
]

// The toast needs an OverlayHost on the page.
export default function BulkActions() {
  const [files, setFiles] = React.useState(start)
  const [selected, setSelected] = React.useState<string[]>(["contract.pdf"])
  const all = selected.length === files.length

  function remove() {
    const gone = selected
    const count = gone.length
    setFiles((list) => list.filter((file) => !gone.includes(file.name)))
    setSelected([])
    toast(count === 1 ? "1 file deleted" : `${count} files deleted`, {
      action: {
        label: "Undo",
        onAction: () => {
          setFiles((list) =>
            start.filter(
              (file) => gone.includes(file.name) || list.includes(file)
            )
          )
        },
      },
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Files</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span aria-live="polite" className="text-muted-foreground">
              {selected.length > 0
                ? `${selected.length} selected`
                : `${files.length} ${files.length === 1 ? "file" : "files"}`}
            </span>
            <Button
              size="sm"
              variant="destructive"
              disabled={selected.length === 0}
              focusableWhenDisabled
              onClick={remove}
            >
              Delete
            </Button>
          </div>
          {files.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No files</EmptyTitle>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Checkbox
                      aria-label="Select all files"
                      checked={
                        all
                          ? true
                          : selected.length > 0
                            ? "indeterminate"
                            : false
                      }
                      onCheckedChange={() =>
                        setSelected(all ? [] : files.map((file) => file.name))
                      }
                    />
                  </TableHead>
                  <TableHead className="w-full">Name</TableHead>
                  <TableHead className="text-right">Size</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {files.map(({ name, size }) => {
                  const checked = selected.includes(name)
                  return (
                    <TableRow
                      key={name}
                      data-state={checked ? "selected" : undefined}
                    >
                      <TableCell>
                        <Checkbox
                          aria-label={`Select ${name}`}
                          checked={checked}
                          onCheckedChange={() =>
                            setSelected(
                              checked
                                ? selected.filter((item) => item !== name)
                                : [...selected, name]
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>{name}</TableCell>
                      <TableCell className="text-right">
                        <span className="text-muted-foreground tabular-nums">
                          {size}
                        </span>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
