import {
  BoldIcon,
  BookmarkIcon,
  ItalicIcon,
  PinIcon,
  UnderlineIcon,
} from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

import { Case, Demo, Pattern } from "../demo"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const

export default function ToggleDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex items-center gap-1">
          <Toggle aria-label="Bold" defaultPressed>
            <BoldIcon />
          </Toggle>
          <Toggle aria-label="Italic">
            <ItalicIcon />
          </Toggle>
          <Toggle aria-label="Underline" defaultPressed>
            <UnderlineIcon />
          </Toggle>
        </div>
      </Demo>
      <Demo
        title="Variants"
        note="Hover a selected toggle, hold the press, then release. Tab through the row and use Space to toggle."
      >
        {variants.map((variant) => (
          <Case key={variant} label={variant}>
            <Toggle variant={variant} aria-label="Bold">
              <BoldIcon />
            </Toggle>
          </Case>
        ))}
        {variants.map((variant) => (
          <Case key={`${variant}-pressed`} label={`${variant} · pressed`}>
            <Toggle variant={variant} aria-label="Bold" defaultPressed>
              <BoldIcon />
            </Toggle>
          </Case>
        ))}
      </Demo>
      <Demo
        title="Sizes"
        note="An outline and a selected fill follow the same curve as a button."
      >
        {variants.map((variant) =>
          sizes.map((size) => (
            <Case key={`${variant}-${size}`} label={`${variant} · ${size}`}>
              <Toggle variant={variant} size={size} aria-label="Italic">
                <ItalicIcon />
              </Toggle>
            </Case>
          ))
        )}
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
        <Pattern title="Content">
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
