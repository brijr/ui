"use client"

import * as React from "react"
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
import { buttonVariants } from "@/components/ui/button"

/** Empty, it renders a drop zone with a trigger, and the list of files. */
function FileInput({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof FileInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <FileInputPrimitive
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
  return (
    <FileInputTriggerPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? "Choose files"}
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
  return (
    <FileInputDropzonePrimitive
      className={cn(
        "flex w-full flex-wrap items-center gap-3 rounded-lg border border-dashed border-input p-3 text-sm text-muted-foreground transition-colors has-aria-invalid:border-destructive data-drag-reject:border-destructive data-drag-reject:bg-destructive/10 data-drag-reject:text-destructive data-dragging:border-ring data-dragging:bg-muted/50 dark:bg-input/30 data-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <UploadIcon aria-hidden="true" />
          <p className="min-w-0 flex-1 basis-32">Drop or paste files here.</p>
          <FileInputTrigger size="sm" />
        </>
      )}
    </FileInputDropzonePrimitive>
  )
}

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
        "flex w-full min-w-0 flex-col gap-1 not-has-data-[slot=file-input-item]:hidden",
        className
      )}
      {...props}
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
        "relative flex w-full min-w-0 items-center gap-2 rounded-lg bg-muted py-1 pr-1 pl-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ??
        (({ file }) => (
          <>
            <FileIcon aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate" title={file.name}>
              {file.name}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
              {formatFileSize(file.size)}
            </span>
            <FileInputItemRemove />
          </>
        ))}
    </FileInputItemPrimitive>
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
        "relative inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none not-data-disabled:hover:bg-foreground/10 not-data-disabled:hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
