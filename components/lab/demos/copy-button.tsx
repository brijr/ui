"use client"

import * as React from "react"

import { CopyButton } from "@/components/ui/copy-button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

import { Case, Demo } from "../demo"

const key = "acme_live_4f9a"

export default function CopyButtonDemo() {
  const [copied, setCopied] = React.useState("")

  return (
    <>
      <Demo
        title="Icon"
        note="It needs HTTPS or localhost. Screen readers hear “Copied”."
      >
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
          <Case key={size} label={size}>
            <CopyButton value={key} size={size} />
          </Case>
        ))}
        <Case label="outline">
          <CopyButton value={key} variant="outline" />
        </Case>
        <Case label="disabled">
          <CopyButton value={key} disabled />
        </Case>
      </Demo>

      <Demo title="Text" note="Children make it a text button.">
        <Case label="sm">
          <CopyButton value={key} variant="outline">
            Copy key
          </CopyButton>
        </Case>
        <Case label="default">
          <CopyButton value={key} variant="secondary" size="default">
            Copy link
          </CopyButton>
        </Case>
      </Demo>

      <Demo title="Behavior">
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
        <Case label="in an InputGroup" className="w-64">
          <InputGroup>
            <InputGroupInput aria-label="API key" readOnly value={key} />
            <InputGroupAddon align="inline-end">
              <CopyButton value={key} size="icon-xs" label="Copy API key" />
            </InputGroupAddon>
          </InputGroup>
        </Case>
      </Demo>
    </>
  )
}
