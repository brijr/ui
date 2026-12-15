"use client"

import * as React from "react"
import {
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  TextAlignCenterIcon,
  TextAlignEndIcon,
  TextAlignStartIcon,
  UnderlineIcon,
  UnlinkIcon,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Kbd } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/components/ui/toolbar"
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type Mark = "bold" | "italic" | "underline"
type Align = "start" | "center" | "end"

const marks = [
  { value: "bold", label: "Bold", key: "b", Icon: BoldIcon },
  { value: "italic", label: "Italic", key: "i", Icon: ItalicIcon },
  { value: "underline", label: "Underline", key: "u", Icon: UnderlineIcon },
] as const

const alignments = [
  { value: "start", label: "Align start", Icon: TextAlignStartIcon },
  { value: "center", label: "Align center", Icon: TextAlignCenterIcon },
  { value: "end", label: "Align end", Icon: TextAlignEndIcon },
] as const

const defaultText = {
  before: "Ines shared the ",
  link: "October report",
  after: " with the team. Read it before Friday’s review.",
}

export default function Formatting({
  text = defaultText,
}: {
  text?: typeof defaultText
}) {
  const [pressed, setPressed] = React.useState<Mark[]>([])
  const [align, setAlign] = React.useState<Align>("start")
  const [linked, setLinked] = React.useState(false)
  // Only shortcuts are announced: a pressed toggle already says its state.
  const [announcement, setAnnouncement] = React.useState("")

  function toggle(mark: Mark, on: boolean) {
    setPressed((list) =>
      on ? [...list, mark] : list.filter((item) => item !== mark)
    )
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) {
      return
    }
    const mark = marks.find((item) => item.key === event.key.toLowerCase())
    if (!mark) return
    event.preventDefault()
    const on = !pressed.includes(mark.value)
    toggle(mark.value, on)
    setAnnouncement(`${mark.label} ${on ? "on" : "off"}`)
  }

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-3" onKeyDown={onKeyDown}>
          <Toolbar
            size="sm"
            aria-label="Formatting"
            className="-mx-2 max-w-none"
          >
            {marks.map(({ value, label, key, Icon }) => (
              <Tooltip key={value} shortcut={`mod+${key}`}>
                <TooltipTrigger
                  render={
                    <Toggle
                      size="sm"
                      aria-label={label}
                      pressed={pressed.includes(value)}
                      onPressedChange={(on) => toggle(value, on)}
                    />
                  }
                >
                  <Icon />
                </TooltipTrigger>
                <TooltipContent>
                  {label}
                  <TooltipShortcut render={<Kbd />} />
                </TooltipContent>
              </Tooltip>
            ))}
            {/* On touch the 44px buttons wrap, and a separator would end a row. */}
            <ToolbarSeparator className="pointer-coarse:hidden" />
            <ToggleGroup
              size="sm"
              aria-label="Alignment"
              deselectable={false}
              value={[align]}
              onValueChange={(next) => {
                if (next[0]) setAlign(next[0] as Align)
              }}
            >
              {alignments.map(({ value, label, Icon }) => (
                <Tooltip key={value}>
                  <TooltipTrigger
                    render={
                      <ToggleGroupItem value={value} aria-label={label} />
                    }
                  >
                    <Icon className="rtl:-scale-x-100" />
                  </TooltipTrigger>
                  <TooltipContent>{label}</TooltipContent>
                </Tooltip>
              ))}
            </ToggleGroup>
            <ToolbarSeparator className="pointer-coarse:hidden" />
            <Tooltip>
              <TooltipTrigger
                render={
                  <ToolbarButton
                    aria-label={linked ? "Remove link" : "Add link"}
                    onClick={() => setLinked(!linked)}
                  />
                }
              >
                {linked ? <UnlinkIcon /> : <LinkIcon />}
              </TooltipTrigger>
              <TooltipContent>
                {linked ? "Remove link" : `Link “${text.link}”`}
              </TooltipContent>
            </Tooltip>
          </Toolbar>
          <Separator />
          <p
            role="textbox"
            aria-label="Sample text"
            aria-readonly="true"
            aria-multiline="true"
            tabIndex={0}
            data-bold={pressed.includes("bold") || undefined}
            data-italic={pressed.includes("italic") || undefined}
            data-underline={pressed.includes("underline") || undefined}
            data-align={align}
            className="-mx-2 rounded-md px-2 py-1 text-start text-base text-pretty outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-bold:font-semibold data-italic:italic data-underline:underline data-underline:underline-offset-4 data-[align=center]:text-center data-[align=end]:text-end"
          >
            {text.before}
            <span
              data-linked={linked || undefined}
              className="data-linked:underline data-linked:decoration-brand data-linked:underline-offset-4"
            >
              {text.link}
            </span>
            {text.after}
          </p>
          <p aria-live="polite" className="sr-only">
            {announcement}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
