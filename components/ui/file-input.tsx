"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  FileInput as FileInputPrimitive,
  FileInputDropzone as FileInputDropzonePrimitive,
  FileInputItem as FileInputItemPrimitive,
  FileInputItemRemove as FileInputItemRemovePrimitive,
  FileInputList as FileInputListPrimitive,
  FileInputTrigger as FileInputTriggerPrimitive,
  createFileInputController,
  formatFileSize,
  relativePath,
} from "@ui-sdk/react/file-input"
import { type VariantProps } from "class-variance-authority"
import { FileIcon, UploadIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"
import { buttonVariants } from "@/components/ui/button"

/** Whether the input around a part takes several files. The SDK's state leaves it out. */
const MultipleContext = React.createContext(true)

/** Empty, it renders a drop zone with a trigger, and the list of files. */
function FileInput({
  className,
  children,
  multiple = false,
  directory = false,
  ...props
}: Omit<React.ComponentProps<typeof FileInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <MultipleContext.Provider value={multiple || directory}>
      <FileInputPrimitive
        multiple={multiple}
        directory={directory}
        className={cn(
          "flex w-full min-w-0 flex-col items-start gap-2",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <FileInputDropzone />
            <FileInputList />
          </>
        )}
      </FileInputPrimitive>
    </MultipleContext.Provider>
  )
}

/** Opens the file picker. Takes a Button's `variant` and `size`. */
function FileInputTrigger({
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}: Omit<React.ComponentProps<typeof FileInputTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string }) {
  const multiple = React.useContext(MultipleContext)

  return (
    <FileInputTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? (multiple ? "Choose files" : "Choose file")}
    </FileInputTriggerPrimitive>
  )
}

/** Takes dropped and pasted files. Keep a trigger in it, for the keyboard. */
function FileInputDropzone({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof FileInputDropzonePrimitive>,
  "className"
> & {
  className?: string
}) {
  const multiple = React.useContext(MultipleContext)

  return (
    <FileInputDropzonePrimitive
      className={cn(
        "flex w-full flex-wrap items-center gap-3 rounded-lg border border-dashed border-input p-3 text-sm text-muted-foreground transition-colors has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-drag-accept:border-ring data-drag-accept:bg-muted/50 data-drag-reject:border-destructive data-drag-reject:bg-destructive/10 data-drag-reject:text-destructive dark:bg-input/30 dark:has-aria-invalid:ring-destructive/40 dark:data-drag-accept:bg-muted/50 dark:data-drag-reject:bg-destructive/20 data-disabled:opacity-50 data-disabled:**:data-disabled:opacity-100! [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <UploadIcon aria-hidden="true" />
          <p className="min-w-0 flex-1 basis-32">
            {multiple
              ? "Drop or paste files here."
              : "Drop or paste a file here."}
          </p>
          <FileInputTrigger size="sm" />
        </>
      )}
    </FileInputDropzonePrimitive>
  )
}

const moveFileInputList = layoutMotion("file-input-item", {
  parent: true,
  moving:
    "[data-slot=file-input-item], :scope > [data-slot=textarea], :scope > [data-slot=prompt-input-footer]",
})

/** One item for each file. Its child is the item, rendered once per file. */
function FileInputList({
  className,
  children,
  "aria-label": label = "Files",
  ...props
}: Omit<React.ComponentProps<typeof FileInputListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FileInputListPrimitive
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-1 not-has-data-[slot=file-input-item]:hidden pointer-coarse:gap-2",
        className
      )}
      {...mergeProps({ ref: moveFileInputList }, props)}
    >
      {children ?? <FileInputItem />}
    </FileInputListPrimitive>
  )
}

function FileInputItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof FileInputItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FileInputItemPrimitive
      className={cn(
        "relative flex w-full min-w-0 items-center gap-2 rounded-lg bg-muted py-1 ps-2.5 pe-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ??
        (({ file }) => (
          <>
            <FileIcon aria-hidden="true" />
            <FileName name={file.name} />
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
              {formatFileSize(file.size)}
            </span>
            <FileInputItemRemove />
          </>
        ))}
    </FileInputItemPrimitive>
  )
}

/**
 * Truncates a file name in the middle: its end, with the extension, stays, so
 * `report-v12.pdf` and `report-v13.pdf` don't both read `report-v1…`.
 */
function FileName({ name }: { name: string }) {
  const chars = Array.from(name)
  const dot = name.lastIndexOf(".")
  const extension = dot > 0 ? Array.from(name.slice(dot)).length : 0
  // The extension and a few characters before it, but never most of the name,
  // starting at a word when one starts nearby.
  let split =
    chars.length - Math.min(extension + 8, 20, Math.floor(chars.length / 2))
  for (let back = 1; back <= 6 && split - back > 0; back++) {
    if (/[\s_.-]/.test(chars[split - back])) {
      split -= back - 1
      break
    }
  }
  const head = chars.slice(0, split).join("")
  const tail = chars.slice(split).join("")

  return (
    <span dir="auto" title={name} className="flex min-w-0 flex-1">
      {/* The halves are flex items, which would read as two words. */}
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="truncate whitespace-pre">
        {head}
      </span>
      <span
        aria-hidden="true"
        className="max-w-full shrink-0 truncate whitespace-pre"
      >
        {tail}
      </span>
    </span>
  )
}

/** Named for its file, and out of the tab order: Delete on the item does the same. */
function FileInputItemRemove({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof FileInputItemRemovePrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <FileInputItemRemovePrimitive
      className={cn(
        "relative inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none not-data-disabled:hover:bg-foreground/10 not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 not-data-disabled:active:bg-foreground/10 not-data-disabled:active:text-foreground pointer-coarse:after:absolute pointer-coarse:after:-inset-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </FileInputItemRemovePrimitive>
  )
}

export {
  FileInput,
  FileInputTrigger,
  FileInputDropzone,
  FileInputList,
  FileInputItem,
  FileInputItemRemove,
  createFileInputController,
  formatFileSize,
  relativePath,
}
