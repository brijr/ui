"use client"

import * as React from "react"

import { ShareButton } from "@/components/ui/share-button"

import { Case, Demo, Pattern } from "../demo"

const url = "https://ui.bridger.to/lab/share-button"

/** Hides the share sheet for one press, so it copies instead. */
function skipSheetOnce() {
  if (!("share" in navigator)) return
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: undefined,
  })
  setTimeout(() => Reflect.deleteProperty(navigator, "share"))
}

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

export default function ShareButtonDemo() {
  const [shared, setShared] = React.useState("")
  const [copied, setCopied] = React.useState("")
  const [error, setError] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="grid min-w-0 gap-1 wrap-anywhere">
            <span className="text-sm">Share Button</span>
            <span className="text-xs text-muted-foreground">ui.bridger.to</span>
          </div>
          <ShareButton url={url} variant="outline" size="sm">
            Share
          </ShareButton>
        </div>
      </Demo>
      <Demo
        title="Icon"
        note="On a phone it opens the share sheet. Where there is none, it copies the link and screen readers hear “Link copied”."
      >
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
          <Case key={size} label={size} className="self-end">
            <ShareButton url={url} size={size} />
          </Case>
        ))}
        <Case label="outline" className="self-end">
          <ShareButton url={url} variant="outline" />
        </Case>
        <Case label="disabled" className="self-end">
          <ShareButton url={url} disabled />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Text" note="Children make it a text button.">
          <Case label="sm">
            <ShareButton url={url} variant="outline">
              Share
            </ShareButton>
          </Case>
        </Pattern>
        <Pattern
          title="Behavior"
          note="The last two skip the share sheet. When copies overlap, the icon follows the latest press."
        >
          <Case label="title · text · onShared · onCopied">
            <ShareButton
              variant="outline"
              title="Share Button"
              text="Opens the share sheet, or copies the link."
              onShared={(data) => setShared(data.url ?? "")}
              onCopied={setCopied}
            >
              Share this page
            </ShareButton>
            <output className="text-sm text-muted-foreground">
              {shared
                ? `Shared ${shared}.`
                : copied
                  ? `Copied ${copied}.`
                  : null}
            </output>
          </Case>
          <Case label="copied">
            <ShareButton variant="outline" url={url} onClick={skipSheetOnce}>
              Share
            </ShareButton>
          </Case>
          <Case label="failed · onCopyError">
            <ShareButton
              variant="outline"
              url={url}
              onClick={() => {
                skipSheetOnce()
                refuseOnce()
              }}
              onCopyError={(reason) =>
                setError(reason instanceof Error ? reason.name : "Error")
              }
            >
              Share
            </ShareButton>
            <output className="text-sm text-muted-foreground">
              {error ? `Failed: ${error}.` : null}
            </output>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
