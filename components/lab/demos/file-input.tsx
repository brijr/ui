"use client"

import * as React from "react"
import { ImageIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  formatFileSize,
} from "@/components/ui/file-input"

import { Case, Demo, Pattern } from "../demo"

const sample = [
  new File(["x".repeat(48_000)], "roadmap.pdf", { type: "application/pdf" }),
  new File(
    ["x".repeat(1_900_000)],
    "a-very-long-file-name-from-a-shared-drive-export-2026-11-30.csv",
    { type: "text/csv" }
  ),
]

const reasons: Record<string, string> = {
  "file-type": "Only images and PDFs are accepted.",
  "file-too-large": "Each file can be up to 1 MB.",
  "too-many-files": "Attach up to 3 files.",
}

export default function FileInputDemo() {
  const [error, setError] = React.useState<string | null>(null)
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full max-w-md">
          <FileInput multiple defaultValue={sample}>
            <FileInputTrigger />
            <FileInputList />
          </FileInput>
        </div>
      </Demo>
      <Demo
        title="Default"
        layout="compare"
        note="Drop, paste or choose files. Remove the first file with × or Delete, then remove the last to return focus to the trigger."
      >
        <Case label="multiple" className="w-full max-w-md">
          <FileInput multiple />
        </Case>
        <Case label="with files" className="w-full max-w-md">
          <FileInput multiple defaultValue={sample} />
        </Case>
        <Case label="one file" className="w-full max-w-md">
          <FileInput defaultValue={sample.slice(0, 1)} />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Parts" layout="stack">
          <Case label="trigger only" className="w-full max-w-md">
            <FileInput className="flex-row items-center">
              {(state) => (
                <>
                  <FileInputTrigger size="sm">Upload résumé</FileInputTrigger>
                  <span className="text-sm text-muted-foreground">
                    {state.value[0]?.name ?? "No file chosen"}
                  </span>
                </>
              )}
            </FileInput>
          </Case>
          <Case label="custom drop zone" className="w-full max-w-md">
            <FileInput multiple accept="image/*">
              <FileInputDropzone>
                <ImageIcon aria-hidden="true" />
                <p className="flex-1">PNG or JPG, up to 5 MB each.</p>
                <FileInputTrigger variant="secondary" size="sm">
                  Add photos
                </FileInputTrigger>
              </FileInputDropzone>
              <FileInputList aria-label="Photos" />
            </FileInput>
          </Case>
          <Case label="custom item" className="w-full max-w-md">
            <FileInput multiple defaultValue={sample}>
              <FileInputTrigger />
              <FileInputList>
                <FileInputItem>
                  {({ file }) => (
                    <>
                      <span className="min-w-0 flex-1 wrap-anywhere">
                        {file.name}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {formatFileSize(file.size)}
                      </span>
                      <FileInputItemRemove>
                        <Trash2Icon />
                      </FileInputItemRemove>
                    </>
                  )}
                </FileInputItem>
              </FileInputList>
            </FileInput>
          </Case>
          <Case label="disabled" className="w-full max-w-md">
            <FileInput disabled defaultValue={sample.slice(0, 1)} />
          </Case>
          <Case label="invalid" className="w-full max-w-md">
            <Field invalid className="w-full">
              <FieldLabel>Contract</FieldLabel>
              <FileInput />
              <FieldError>Attach the signed contract.</FieldError>
            </Field>
          </Case>
        </Pattern>
        <Pattern
          title="Form"
          layout="stack"
          note="onReject says why a file was left out. Images and PDFs, 1 MB each, 3 at most."
        >
          <form
            className="flex w-full max-w-md flex-col items-start gap-4"
            onReset={() => setError(null)}
            onSubmit={(event) => {
              event.preventDefault()
              const files = new FormData(event.currentTarget).getAll("proof")
              setSent(`Submitted ${files.length}.`)
            }}
          >
            <Field
              name="proof"
              invalid={error ? true : undefined}
              className="w-full"
            >
              <FieldLabel>Proof of address</FieldLabel>
              <FileInput
                multiple
                required
                maxFiles={3}
                maxSize={1_000_000}
                accept={["image/*", ".pdf"]}
                onValueChange={() => setError(null)}
                onReject={(rejected) => {
                  const [reason] = rejected[0].reasons
                  setError(reasons[reason] ?? "That file can’t be used.")
                }}
              />
              <FieldDescription>
                A utility bill or bank statement from the last 3 months.
              </FieldDescription>
              {error ? (
                <FieldError>{error}</FieldError>
              ) : (
                <FieldError match="valueMissing">
                  Add a scan to continue.
                </FieldError>
              )}
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Send
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">{sent}</output>
            </div>
          </form>
        </Pattern>
      </Demo>
    </>
  )
}
