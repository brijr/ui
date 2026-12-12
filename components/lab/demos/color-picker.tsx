"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@/components/ui/color-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { Case, Demo, Pattern } from "../demo"

const presets = [
  "#1c1917",
  "#78716c",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
  "#6366f1",
  "#ec4899",
]

export default function ColorPickerDemo() {
  const [value, setValue] = React.useState("#f97316")
  const [submitted, setSubmitted] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="plain">
        <ColorPicker aria-label="Brand" defaultValue="#0ea5e980">
          <ColorPickerArea />
          <div className="flex items-center gap-3">
            <div className="flex flex-1 flex-col gap-3">
              <ColorPickerSlider channel="hue" />
              <ColorPickerSlider channel="alpha" />
            </div>
            <ColorPickerSwatch />
          </div>
          <div className="flex gap-2">
            <ColorPickerInput aria-label="Hex" />
            <ColorPickerEyeDropper />
          </div>
          <ColorPickerSwatches aria-label="Presets">
            {presets.map((preset) => (
              <ColorPickerSwatchItem key={preset} value={preset} />
            ))}
          </ColorPickerSwatches>
        </ColorPicker>
      </Demo>
      <Demo
        title="Default"
        note="Left without children, the picker renders an area, a hue slider and a text field. Tab to a thumb and use the arrow keys, with Shift for ten steps."
      >
        <Case label="no children">
          <ColorPicker aria-label="Accent" defaultValue="#f97316" />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Spaces">
          <Case label='space="hsl"'>
            <ColorPicker
              aria-label="HSL"
              space="hsl"
              defaultValue="hsl(25 95% 53%)"
            />
          </Case>
          <Case label='space="oklch" · ColorPickerAreaCanvas'>
            <ColorPicker
              aria-label="OKLCH"
              space="oklch"
              defaultValue="oklch(0.68 0.21 41)"
            >
              <ColorPickerArea>
                <ColorPickerAreaCanvas />
                <ColorPickerAreaThumb />
              </ColorPickerArea>
              <ColorPickerSlider channel="hue" />
              <ColorPickerInput aria-label="OKLCH" />
            </ColorPicker>
          </Case>
          <Case label='space="srgb" · channel inputs'>
            <ColorPicker
              aria-label="RGB"
              space="srgb"
              format="hex"
              defaultValue="#22c55e"
            >
              <ColorPickerArea>
                <ColorPickerAreaCanvas />
                <ColorPickerAreaThumb />
              </ColorPickerArea>
              <ColorPickerSlider channel="blue" />
              <div className="grid grid-cols-3 gap-2">
                <ColorPickerChannelInput channel="red" />
                <ColorPickerChannelInput channel="green" />
                <ColorPickerChannelInput channel="blue" />
              </div>
            </ColorPicker>
          </Case>
          <Case label="vertical sliders">
            <ColorPicker
              aria-label="Vertical"
              defaultValue="#6366f1"
              className="max-w-none"
            >
              <div className="flex gap-3">
                <ColorPickerArea className="w-48" />
                <ColorPickerSlider channel="hue" orientation="vertical" />
                <ColorPickerSlider channel="alpha" orientation="vertical" />
              </div>
            </ColorPicker>
          </Case>
        </Pattern>
        <Pattern
          title="Presets"
          note="The 24px swatches have separate 44px touch targets. The presets are one tab stop. Arrow keys move between them and Enter picks one."
        >
          <Case label="swatches · channel inputs">
            <ColorPicker
              aria-label="Label color"
              space="srgb"
              format="hex"
              defaultValue="#0ea5e9"
            >
              <ColorPickerSwatches aria-label="Presets">
                {presets.map((preset) => (
                  <ColorPickerSwatchItem key={preset} value={preset} />
                ))}
              </ColorPickerSwatches>
              <div className="flex gap-2">
                <ColorPickerSwatch />
                <ColorPickerInput aria-label="Hex" />
              </div>
            </ColorPicker>
          </Case>
        </Pattern>
        <Pattern
          title="Popover"
          note="The popover sits inside the picker, so the swatch in the trigger shows the color the popup edits."
        >
          <Case label="controlled · Popover">
            <ColorPicker
              aria-label="Background"
              value={value}
              onValueChange={setValue}
            >
              <Popover>
                <PopoverTrigger render={<Button variant="outline" />}>
                  <ColorPickerSwatch size="sm" />
                  <span className="font-mono">{value}</span>
                </PopoverTrigger>
                <PopoverContent className="w-64">
                  <div className="flex flex-col gap-3">
                    <ColorPickerArea />
                    <ColorPickerSlider channel="hue" />
                    <div className="flex gap-2">
                      <ColorPickerInput aria-label="Hex" />
                      <ColorPickerEyeDropper />
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </ColorPicker>
          </Case>
        </Pattern>
        <Pattern title="States">
          <Case label="disabled">
            <ColorPicker
              aria-label="Disabled"
              defaultValue="#f97316"
              disabled
            />
          </Case>
          <Case label="readOnly">
            <ColorPicker
              aria-label="Read only"
              defaultValue="#0ea5e9"
              readOnly
            />
          </Case>
        </Pattern>
        <Pattern
          title="Form"
          note="The picker submits under its name and resets with the form. A Field's label names it."
        >
          <Case label="Field · name · reset">
            <form
              className="flex w-64 flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                setSubmitted(String(data.get("brand")))
              }}
              onReset={() => setSubmitted("")}
            >
              <Field>
                <FieldLabel>Brand color</FieldLabel>
                <ColorPicker name="brand" defaultValue="#f97316">
                  <ColorPickerArea />
                  <div className="flex items-center gap-3">
                    <ColorPickerSwatch />
                    <ColorPickerSlider channel="hue" />
                  </div>
                </ColorPicker>
                <FieldDescription>Used for buttons and links.</FieldDescription>
              </Field>
              <div className="flex gap-2">
                <Button type="submit">Save</Button>
                <Button type="reset" variant="outline">
                  Reset
                </Button>
              </div>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {submitted ? `Submitted brand=${submitted}` : ""}
              </p>
            </form>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
