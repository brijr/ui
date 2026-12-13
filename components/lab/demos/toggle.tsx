"use client"

import * as React from "react"
import {
  BoldIcon,
  BookmarkIcon,
  ItalicIcon,
  PinIcon,
  UnderlineIcon,
} from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

import { Case, Demo, Pattern } from "../demo"
import { StateTable } from "../state-table"

const styles = [
  { name: "Bold", Icon: BoldIcon },
  { name: "Italic", Icon: ItalicIcon },
  { name: "Underline", Icon: UnderlineIcon },
]
const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const

export default function ToggleDemo() {
  const [format, setFormat] = React.useState(["Bold", "Underline"])
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="grid w-full gap-4">
          <div
            role="group"
            aria-label="Text style"
            className="flex items-center gap-2 border-b pb-3"
          >
            {styles.map(({ name, Icon }) => (
              <Toggle
                key={name}
                aria-label={name}
                pressed={format.includes(name)}
                onPressedChange={(on) =>
                  setFormat((current) =>
                    on ? [...current, name] : current.filter((n) => n !== name)
                  )
                }
              >
                <Icon />
              </Toggle>
            ))}
          </div>
          <p
            className={[
              "text-base",
              format.includes("Bold") && "font-bold",
              format.includes("Italic") && "italic",
              format.includes("Underline") && "underline",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            Notes from the field
          </p>
        </div>
      </Demo>
      <Demo
        title="Variants"
        layout="stack"
        resettable
        note="Press a toggle to keep it selected. Press again to release it."
      >
        <StateTable
          label="Toggle variants"
          columns={["Off", "On"]}
          rows={variants.map((variant) => ({
            name: variant === "default" ? "Default" : "Outline",
            cells: [false, true].map((on) => (
              <Toggle
                key={String(on)}
                variant={variant}
                aria-label={variant + " bold " + (on ? "on" : "off")}
                defaultPressed={on}
              >
                <BoldIcon />
              </Toggle>
            )),
          }))}
        />
      </Demo>
      <Demo title="Sizes" layout="stack" resettable>
        <StateTable
          label="Toggle sizes"
          columns={["Default", "Outline"]}
          rows={sizes.map((size, i) => ({
            name: ["Small", "Default", "Large"][i],
            cells: variants.map((variant) => (
              <Toggle
                key={variant}
                variant={variant}
                size={size}
                aria-label={variant + " italic " + size}
              >
                <ItalicIcon />
              </Toggle>
            )),
          }))}
        />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="With text"
          note="The icon and label share the same 6px gap as a standard button."
        >
          {sizes.map((size) => (
            <Case key={size} label={`${size} · icon + text`}>
              <Toggle variant="outline" size={size}>
                <BookmarkIcon />
                Bookmark
              </Toggle>
            </Case>
          ))}
          <Case label="text only">
            <Toggle>Preview</Toggle>
          </Case>
          <Case label="text only · pressed">
            <Toggle defaultPressed>Preview</Toggle>
          </Case>
          <Case label="outline · pressed">
            <Toggle variant="outline" defaultPressed>
              <PinIcon />
              Pin
            </Toggle>
          </Case>
        </Pattern>
        <Pattern title="Disabled">
          {variants.map((variant) => (
            <Case key={variant} label={variant}>
              <Toggle variant={variant} aria-label="Underline" disabled>
                <UnderlineIcon />
              </Toggle>
            </Case>
          ))}
          {variants.map((variant) => (
            <Case key={`${variant}-pressed`} label={`${variant} · pressed`}>
              <Toggle
                variant={variant}
                aria-label="Underline"
                defaultPressed
                disabled
              >
                <UnderlineIcon />
              </Toggle>
            </Case>
          ))}
          <Case label="focusableWhenDisabled">
            <Toggle
              variant="outline"
              disabled
              focusableWhenDisabled
              aria-describedby="toggle-demo-pin-hint"
            >
              <PinIcon />
              Pin
            </Toggle>
            <p id="toggle-demo-pin-hint" className="sr-only">
              Only owners can pin messages.
            </p>
          </Case>
        </Pattern>
        <Pattern title="States">
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · aria-invalid`}>
              <Toggle variant={variant} aria-label="Bold" aria-invalid>
                <BoldIcon />
              </Toggle>
            </Case>
          ))}
          {variants.map((variant) => (
            <Case
              key={`${variant}-pressed`}
              label={`${variant} · aria-invalid · pressed`}
            >
              <Toggle
                variant={variant}
                aria-label="Bold"
                aria-invalid
                defaultPressed
              >
                <BoldIcon />
              </Toggle>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Content"
          note="Hold a toggle for an immediate tint. Release to settle into its new state."
        >
          <Case label="long identifier" className="w-48">
            <Toggle variant="outline">workspace_notifications_billing</Toggle>
          </Case>
          <Case label="long label">
            <Toggle variant="outline">
              <BookmarkIcon />
              Save to reading list for later
            </Toggle>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
