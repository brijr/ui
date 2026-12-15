"use client"

import * as React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ColorPicker,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@/components/ui/color-picker"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider, SliderValue } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

type Theme = "light" | "dark" | "system"
type Accent = { name: string; value: string }
type Settings = { theme: Theme; accent: string; size: number }

const themes: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

// Each one keeps 3:1 against the card, the page and a check mark on top of
// it, in both themes.
const defaultAccents: Accent[] = [
  { name: "Blue", value: "#2e79f5" },
  { name: "Violet", value: "#6e69f3" },
  { name: "Pink", value: "#d13d91" },
  { name: "Orange", value: "#cf5502" },
  { name: "Green", value: "#029b29" },
  { name: "Teal", value: "#0590a2" },
]

const defaultSettings: Settings = {
  theme: "system",
  accent: "#2e79f5",
  size: 14,
}

// A small window in each theme, drawn with the page's own colors so it holds
// up in light and dark.
function Window({ dark }: { dark?: boolean }) {
  return (
    <span
      className={
        dark
          ? "flex flex-1 flex-col gap-1.5 bg-foreground p-2 dark:bg-background"
          : "flex flex-1 flex-col gap-1.5 bg-background p-2 dark:bg-foreground"
      }
    >
      <span
        className={
          dark
            ? "h-1.5 w-3/4 rounded-full bg-background/30 dark:bg-foreground/25"
            : "h-1.5 w-3/4 rounded-full bg-foreground/20 dark:bg-background/30"
        }
      />
      <span
        className={
          dark
            ? "h-1.5 w-1/2 rounded-full bg-background/30 dark:bg-foreground/25"
            : "h-1.5 w-1/2 rounded-full bg-foreground/20 dark:bg-background/30"
        }
      />
    </span>
  )
}

export default function Appearance({
  accents = defaultAccents,
  settings = defaultSettings,
}: {
  accents?: Accent[]
  settings?: Settings
}) {
  const [theme, setTheme] = React.useState(settings.theme)
  const [accent, setAccent] = React.useState(settings.accent)
  const [size, setSize] = React.useState(settings.size)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Appearance</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel>Theme</FieldLabel>
            <RadioGroup<Theme>
              value={theme}
              onValueChange={(next) => next && setTheme(next)}
              className="grid-cols-3"
            >
              {themes.map((option) => (
                <Label
                  key={option.value}
                  className="group/theme min-w-0 flex-col items-stretch"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 overflow-hidden rounded-md border outline-offset-2 outline-brand group-has-data-checked/theme:outline-2"
                  >
                    {option.value === "system" ? (
                      <>
                        <Window />
                        <Window dark />
                      </>
                    ) : (
                      <Window dark={option.value === "dark"} />
                    )}
                  </span>
                  <span className="flex items-center gap-2">
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </Field>
          <Field>
            <FieldLabel>Accent</FieldLabel>
            <ColorPicker value={accent} onValueChange={setAccent}>
              <ColorPickerSwatches aria-label="Accent colors">
                {accents.map((color) => (
                  <ColorPickerSwatchItem
                    key={color.value}
                    value={color.value}
                    aria-label={color.name}
                  />
                ))}
              </ColorPickerSwatches>
            </ColorPicker>
          </Field>
          <Field>
            <Slider
              value={size}
              onValueChange={setSize}
              min={13}
              max={18}
              step={1}
              divisions={5}
              locale="en-US"
              format={(value) => `${value}px`}
            >
              <div className="flex items-center justify-between gap-4">
                <FieldLabel>Text size</FieldLabel>
                <SliderValue />
              </div>
            </Slider>
          </Field>
          {/* A preview only: it takes the accent and the size, so the controls
              above never move, and each line keeps the height of the largest
              size. The controls already say what changed. */}
          <div
            inert
            aria-hidden="true"
            style={
              {
                "--brand": accent,
                "--sample-size": `${size / 16}rem`,
              } as React.CSSProperties
            }
            className="flex flex-col rounded-lg border px-3 py-2 text-(length:--sample-size)"
          >
            <p className="truncate leading-7">
              Theo shared{" "}
              <span className="underline decoration-brand decoration-2 underline-offset-4">
                Q4 roadmap
              </span>
            </p>
            <div className="flex items-center justify-between gap-3">
              <span className="truncate leading-7">Notify me about edits</span>
              <Switch defaultChecked />
            </div>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
