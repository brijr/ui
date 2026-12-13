"use client"

import * as React from "react"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

const toolbar = [
  { label: "Bold", shortcut: "mod+b", Icon: BoldIcon },
  { label: "Italic", shortcut: "mod+i", Icon: ItalicIcon },
  { label: "Underline", shortcut: "mod+u", Icon: UnderlineIcon },
]

export default function TooltipDemo() {
  const [saved, setSaved] = React.useState(false)
  return (
    <>
      <Demo title="Example" preview="plain">
        <Tooltip shortcut="mod+s">
          <TooltipTrigger
            render={
              <Button
                variant="outline"
                className="min-w-20"
                aria-pressed={saved}
                onClick={() => setSaved((current) => !current)}
              />
            }
          >
            {saved ? "Saved" : "Save"}
          </TooltipTrigger>
          <TooltipContent>
            {saved ? "Remove from saved" : "Save to library"}
            <TooltipShortcut />
          </TooltipContent>
        </Tooltip>
      </Demo>
      <Demo
        title="Sides"
        note="Use Pin open in the header to hold these four open."
      >
        {sides.map((side) => (
          <Case
            key={side}
            label={side}
            className="in-data-room:mx-24 in-data-room:my-10"
          >
            <Pinned>
              {(pin) => (
                <Tooltip open={pin.open}>
                  <TooltipTrigger render={<Button variant="outline" />}>
                    Hover
                  </TooltipTrigger>
                  <TooltipContent side={side}>Add to library</TooltipContent>
                </Tooltip>
              )}
            </Pinned>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Align">
          {aligns.map((align) => (
            <Case key={align} label={align}>
              <Tooltip>
                <TooltipTrigger render={<Button variant="outline" />}>
                  A wider trigger
                </TooltipTrigger>
                <TooltipContent side="bottom" align={align}>
                  Aligned
                </TooltipContent>
              </Tooltip>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Arrow">
          {sides.map((side) => (
            <Case key={side} label={side} className="mx-24 my-10">
              <Tooltip>
                <TooltipTrigger render={<Button variant="outline" />}>
                  Hover
                </TooltipTrigger>
                <TooltipContent side={side}>
                  Add to library
                  <TooltipArrow />
                </TooltipContent>
              </Tooltip>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Content">
          <Case label="long text">
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Details
              </TooltipTrigger>
              <TooltipContent className="max-w-56">
                Anyone with the link can view this file, but only members of the
                workspace can leave comments.
              </TooltipContent>
            </Tooltip>
          </Case>
          <Case label="delay 600">
            <Tooltip delay={600}>
              <TooltipTrigger render={<Button variant="outline" />}>
                Slow
              </TooltipTrigger>
              <TooltipContent>Opens after 600ms</TooltipContent>
            </Tooltip>
          </Case>
          <Case label="disabled trigger">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="outline" disabled focusableWhenDisabled />
                }
              >
                Publish
              </TooltipTrigger>
              <TooltipContent>You need edit access to publish</TooltipContent>
            </Tooltip>
          </Case>
        </Pattern>
        <Pattern
          title="Toolbar"
          note="Once one tooltip is open, its neighbors open without a delay or animation."
        >
          <div className="flex items-center gap-1">
            {toolbar.map(({ label, shortcut, Icon }) => (
              <Tooltip key={label} delay={400} shortcut={shortcut}>
                <TooltipTrigger
                  render={
                    <Button variant="ghost" size="icon" aria-label={label} />
                  }
                >
                  <Icon />
                </TooltipTrigger>
                <TooltipContent>
                  {label}
                  <TooltipShortcut />
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </Pattern>
      </Demo>
    </>
  )
}
