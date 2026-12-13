"use client"

import * as React from "react"
import { InfoIcon, SettingsIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

import { Case, Demo, Pattern } from "../demo"
import { usePreviewForm } from "../use-preview-form"
import { Pinned } from "../pin"

// Room each side needs so a pinned popover covers neither its neighbors nor
// its own caption: `room` goes around the case, `pad` sits above the caption.
const sides = [
  { side: "top", room: "in-data-room:mt-24 in-data-room:ml-32", pad: "" },
  { side: "right", room: "in-data-room:my-4", pad: "" },
  { side: "bottom", room: "in-data-room:ml-32", pad: "in-data-room:pb-24" },
  { side: "left", room: "in-data-room:my-4 in-data-room:ml-80", pad: "" },
] as const

const aligns = ["start", "center", "end"] as const

const fields = [
  { id: "width", label: "Width", value: "100%" },
  { id: "max-width", label: "Max width", value: "300px" },
  { id: "height", label: "Height", value: "25px" },
]

export default function PopoverDemo() {
  const [dimensions, setDimensions] = React.useState(fields.map((f) => f.value))
  const { open, onOpenChange, formKey } = usePreviewForm()
  return (
    <>
      <Demo title="Example" preview="plain">
        <Popover open={open} onOpenChange={onOpenChange}>
          <PopoverTrigger render={<Button variant="outline" />}>
            Edit dimensions
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>
                  Set the dimensions for the layer.
                </PopoverDescription>
              </div>
              <form
                key={formKey}
                className="grid gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  const data = new FormData(event.currentTarget)
                  setDimensions(fields.map(({ id }) => String(data.get(id))))
                  onOpenChange(false)
                }}
              >
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="grid grid-cols-3 items-center gap-4"
                  >
                    <Label htmlFor={`popover-demo-${field.id}`}>
                      {field.label}
                    </Label>
                    <Input
                      id={`popover-demo-${field.id}`}
                      name={field.id}
                      required
                      maxLength={12}
                      defaultValue={dimensions[index]}
                      className="col-span-2"
                    />
                  </div>
                ))}
                <Button
                  type="submit"
                  size="sm"
                  className="mt-2 justify-self-end"
                >
                  Apply
                </Button>
              </form>
            </div>
          </PopoverContent>
        </Popover>
        <output className="max-w-full truncate text-sm text-muted-foreground tabular-nums">
          {dimensions[0]} × {dimensions[2]} · Max {dimensions[1]}
        </output>
      </Demo>
      <Demo
        title="Parts"
        note="align start, so each popover stays in its column."
      >
        <Case label="title · description · close" className="w-72">
          <div className="in-data-room:pb-28">
            <Pinned>
              {(pin) => (
                <Popover {...pin}>
                  <PopoverTrigger render={<Button variant="outline" />}>
                    Details
                  </PopoverTrigger>
                  <PopoverContent align="start">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <PopoverTitle>Share link</PopoverTitle>
                        <PopoverDescription>
                          Anyone with the link can view this file.
                        </PopoverDescription>
                      </div>
                      <PopoverClose
                        render={
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label="Close"
                          />
                        }
                      >
                        <XIcon />
                      </PopoverClose>
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </Pinned>
          </div>
        </Case>
        <Case label="actions" className="w-72">
          <div className="in-data-room:pb-36">
            <Pinned>
              {(pin) => (
                <Popover {...pin}>
                  <PopoverTrigger render={<Button variant="outline" />}>
                    Actions
                  </PopoverTrigger>
                  <PopoverContent align="start">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <PopoverTitle>Unsaved changes</PopoverTitle>
                        <PopoverDescription>
                          Your edits are kept until you close the tab.
                        </PopoverDescription>
                      </div>
                      <div className="flex justify-end gap-2">
                        <PopoverClose
                          render={<Button variant="ghost" size="sm" />}
                        >
                          Dismiss
                        </PopoverClose>
                        <PopoverClose render={<Button size="sm" />}>
                          Save
                        </PopoverClose>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </Pinned>
          </div>
        </Case>
        <Case label="title only" className="w-72">
          <div className="in-data-room:pb-20">
            <Pinned>
              {(pin) => (
                <Popover {...pin}>
                  <PopoverTrigger render={<Button variant="outline" />}>
                    Title
                  </PopoverTrigger>
                  <PopoverContent align="start">
                    <PopoverTitle>Saved to library</PopoverTitle>
                  </PopoverContent>
                </Popover>
              )}
            </Pinned>
          </div>
        </Case>
        <Case label="description only" className="w-72">
          <div className="in-data-room:pb-20">
            <Pinned>
              {(pin) => (
                <Popover {...pin}>
                  <PopoverTrigger render={<Button variant="outline" />}>
                    Description
                  </PopoverTrigger>
                  <PopoverContent align="start">
                    <PopoverDescription>
                      Changes sync to every device signed in to this account.
                    </PopoverDescription>
                  </PopoverContent>
                </Popover>
              )}
            </Pinned>
          </div>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Sides"
          layout="stack"
          note="Use Pin open in the header to hold the popovers in Sides, Align, Arrow and Parts open."
        >
          {sides.map(({ side, room, pad }) => (
            <Case key={side} label={side} className={room}>
              <div className={pad}>
                <Pinned>
                  {(pin) => (
                    <Popover {...pin}>
                      <PopoverTrigger render={<Button variant="outline" />}>
                        Open
                      </PopoverTrigger>
                      <PopoverContent side={side}>
                        <PopoverTitle>Dimensions</PopoverTitle>
                        <PopoverDescription>
                          Set the width and height of the layer.
                        </PopoverDescription>
                      </PopoverContent>
                    </Popover>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Align"
          layout="stack"
          note="side bottom, on a wide trigger."
        >
          {aligns.map((align) => (
            <Case key={align} label={align}>
              <div className="w-full in-data-room:pb-24">
                <Pinned>
                  {(pin) => (
                    <Popover {...pin}>
                      <PopoverTrigger
                        render={
                          <Button
                            variant="outline"
                            className="w-96 max-w-full"
                          />
                        }
                      >
                        A wide trigger
                      </PopoverTrigger>
                      <PopoverContent align={align} className="w-64">
                        <PopoverTitle>align {align}</PopoverTitle>
                        <PopoverDescription>
                          Lines up with the trigger’s {align}.
                        </PopoverDescription>
                      </PopoverContent>
                    </Popover>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Arrow" layout="stack" note="sideOffset 10.">
          {sides.map(({ side, room, pad }) => (
            <Case key={side} label={side} className={room}>
              <div className={pad}>
                <Pinned>
                  {(pin) => (
                    <Popover {...pin}>
                      <PopoverTrigger render={<Button variant="outline" />}>
                        Open
                      </PopoverTrigger>
                      <PopoverContent side={side} sideOffset={10}>
                        <PopoverArrow />
                        <PopoverTitle>Dimensions</PopoverTitle>
                        <PopoverDescription>
                          Set the width and height of the layer.
                        </PopoverDescription>
                      </PopoverContent>
                    </Popover>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Content">
          <Case label="very little · w-auto">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                Short
              </PopoverTrigger>
              <PopoverContent className="w-auto">Copied</PopoverContent>
            </Popover>
          </Case>
          <Case label="long text">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                Long
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>About version history</PopoverTitle>
                <PopoverDescription>
                  Every save creates a version you can return to. Versions older
                  than thirty days are merged into one snapshot per day, and
                  versions older than a year are merged into one per month.
                  Restoring a version keeps the current one, so nothing is lost.
                  Named versions are never merged and stay until you delete
                  them.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>
          <Case label="unbroken string">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                URL
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Link</PopoverTitle>
                <PopoverDescription>
                  https://example.com/files/0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>

          <Case label="className w-96">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                Wide
              </PopoverTrigger>
              <PopoverContent className="w-96">
                <PopoverTitle>Wider panel</PopoverTitle>
                <PopoverDescription>
                  Width is a layout class the caller sets.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="icon button">
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="outline" size="icon" aria-label="Settings" />
                }
              >
                <SettingsIcon />
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Settings</PopoverTitle>
              </PopoverContent>
            </Popover>
          </Case>
          <Case label="ghost · icon start">
            <Popover>
              <PopoverTrigger render={<Button variant="ghost" />}>
                <InfoIcon data-icon="inline-start" />
                About
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>About this file</PopoverTitle>
              </PopoverContent>
            </Popover>
          </Case>
          <Case label="disabled">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />} disabled>
                Disabled
              </PopoverTrigger>
              <PopoverContent>Never opens</PopoverContent>
            </Popover>
          </Case>
          <Case label="focusableWhenDisabled">
            <Popover>
              <PopoverTrigger
                render={<Button variant="outline" />}
                disabled
                focusableWhenDisabled
              >
                Focusable
              </PopoverTrigger>
              <PopoverContent>Never opens</PopoverContent>
            </Popover>
          </Case>
          <Case label="shortcut mod+i">
            <Popover>
              <PopoverTrigger
                shortcut="mod+i"
                render={<Button variant="outline" />}
              >
                Info
                <PopoverShortcut className="inline-flex min-w-10 justify-end" />
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Opened from the keyboard</PopoverTitle>
              </PopoverContent>
            </Popover>
          </Case>
          <Case label="openOnHover">
            <Popover openOnHover delay={200}>
              <PopoverTrigger render={<Button variant="outline" />}>
                Hover
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Opened on hover</PopoverTitle>
                <PopoverDescription>Pressing also opens it.</PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>
          <Case label="modal">
            <Popover modal>
              <PopoverTrigger render={<Button variant="outline" />}>
                Modal
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Modal popover</PopoverTitle>
                <PopoverDescription>
                  Focus is trapped and the page behind is inert.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>
        </Pattern>
        <Pattern
          title="Sheet"
          note={'presentation="auto" does this on small touch screens.'}
        >
          <Case label='presentation="sheet"'>
            <Popover presentation="sheet">
              <PopoverTrigger render={<Button variant="outline" />}>
                As a sheet
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Share this page</PopoverTitle>
                <PopoverDescription>
                  Anyone with the link can view it.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
