"use client"

import * as React from "react"

import { CopyButton } from "@/components/ui/copy-button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

import { Case, Demo, Pattern } from "../demo"

const key = "acme_live_4f9a"

/** Makes the next copy fail, as a browser without permission does. */
function refuseOnce() {
  const { clipboard } = navigator
  // Without HTTPS there is no clipboard, and it fails by itself.
  if (!clipboard) return
  Object.defineProperty(clipboard, "writeText", {
    configurable: true,
    value: () => {
      Reflect.deleteProperty(clipboard, "writeText")
      return Promise.reject(new DOMException("Not allowed", "NotAllowedError"))
    },
  })
}

export default function CopyButtonDemo() {
  const [copied, setCopied] = React.useState("")
  const [error, setError] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full flex-col gap-2">
          <span className="text-sm">Project link</span>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <code className="font-mono text-xs text-muted-foreground">
              ui.bridger.to
            </code>
            <CopyButton
              value="https://ui.bridger.to"
              variant="outline"
              showStatus
              size="sm"
            >
              Copy link
            </CopyButton>
          </div>
        </div>
      </Demo>
      <Demo
        title="Icon"
        note="Copy needs HTTPS or localhost. Screen readers hear “Copied”. Reduced motion keeps the fade and removes the zoom and blur."
      >
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
          <Case key={size} label={size} className="self-end">
            <CopyButton value={key} size={size} />
          </Case>
        ))}
        <Case label="outline" className="self-end">
          <CopyButton value={key} variant="outline" />
        </Case>
        <Case label="disabled" className="self-end">
          <CopyButton value={key} disabled />
        </Case>
      </Demo>
      <Demo
        title="Status labels"
        note="The longest label sets the width. Press twice to restart the confirmation. The most recent press controls the result."
      >
        <Case label="showStatus">
          <CopyButton
            showStatus
            value={key}
            variant="outline"
            failedLabel="Copy failed"
          >
            Copy code
          </CopyButton>
        </Case>
        <Case label="failed · permission denied">
          <CopyButton
            showStatus
            value={key}
            variant="outline"
            onClick={refuseOnce}
            failedLabel="Copy failed"
          >
            Copy key
          </CopyButton>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Text" note="Children make it a text button.">
          <Case label="sm">
            <CopyButton value={key} variant="outline">
              Copy key
            </CopyButton>
          </Case>
        </Pattern>
        <Pattern title="Behavior">
          <Case label="value as a function · onCopied">
            <CopyButton
              variant="outline"
              value={() => new Date(0).toISOString()}
              onCopied={setCopied}
            >
              Copy time
            </CopyButton>
            <output className="text-sm text-muted-foreground">
              {copied ? `Copied ${copied}.` : null}
            </output>
          </Case>
          <Case label="failed · onCopyError">
            <CopyButton
              variant="outline"
              value={key}
              onClick={refuseOnce}
              onCopyError={(reason) =>
                setError(reason instanceof Error ? reason.name : "Error")
              }
            >
              Copy key
            </CopyButton>
            <output className="text-sm text-muted-foreground">
              {error ? `Failed: ${error}.` : null}
            </output>
          </Case>
          <Case label="copiedLabel · failedLabel">
            <CopyButton
              variant="outline"
              value={key}
              label="Copy API key"
              copiedLabel="API key copied"
              failedLabel="Couldn’t copy the API key"
            />
          </Case>
          <Case label="in an InputGroup" className="w-64">
            <InputGroup>
              <InputGroupInput aria-label="API key" readOnly value={key} />
              <InputGroupAddon align="inline-end">
                <CopyButton value={key} size="icon-xs" label="Copy API key" />
              </InputGroupAddon>
            </InputGroup>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
