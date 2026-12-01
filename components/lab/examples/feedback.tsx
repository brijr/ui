"use client"

import * as React from "react"
import { FrownIcon, MehIcon, SmileIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const moods = [
  { value: "bad", label: "Bad", Icon: FrownIcon },
  { value: "okay", label: "Okay", Icon: MehIcon },
  { value: "good", label: "Good", Icon: SmileIcon },
]

export default function Feedback() {
  const [mood, setMood] = React.useState<string | null>(null)
  const [sent, setSent] = React.useState(false)
  const thanks = React.useRef<HTMLParagraphElement>(null)

  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) return
        setSent(false)
        setMood(null)
      }}
    >
      <PopoverTrigger
        render={<Button variant="outline" className="self-start" />}
      >
        Send feedback
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverTitle>How is the new editor?</PopoverTitle>
        <p
          ref={thanks}
          role="status"
          tabIndex={-1}
          className="outline-none not-empty:mt-1"
        >
          {sent ? "Thanks. We read every one." : null}
        </p>
        {sent ? null : (
          <form
            className="mt-3 flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              // The shortcut submits past the disabled button.
              if (mood === null) return
              thanks.current?.focus()
              setSent(true)
            }}
          >
            <ToggleGroup
              aria-label="Rating"
              variant="outline"
              value={mood ? [mood] : []}
              onValueChange={(next) => setMood(next[0] ?? null)}
            >
              {moods.map(({ value, label, Icon }) => (
                <ToggleGroupItem key={value} value={value} aria-label={label}>
                  <Icon />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <Field name="note">
              <FieldLabel>What would make it better?</FieldLabel>
              <Textarea submitShortcut="mod+enter" />
            </Field>
            <Button
              type="submit"
              size="sm"
              className="self-start"
              disabled={mood === null}
              focusableWhenDisabled
            >
              Send
            </Button>
          </form>
        )}
      </PopoverContent>
    </Popover>
  )
}
