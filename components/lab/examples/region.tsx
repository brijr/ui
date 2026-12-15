"use client"

import * as React from "react"
import { CircleCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxList,
} from "@/components/ui/combobox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Language = { value: string; label: string }
type Zone = { id: string; city: string; offset: string }
type DateFormat = "month" | "day" | "iso"
type Settings = { language: string; zone: string; format: DateFormat }

const defaultLanguages: Language[] = [
  { value: "en-US", label: "English (US)" },
  { value: "de-DE", label: "Deutsch" },
  { value: "es-ES", label: "Español" },
  { value: "fr-FR", label: "Français" },
  { value: "ja-JP", label: "日本語" },
]

// Offsets on November 14, 2026, after daylight saving time ends in the north.
const defaultZones: Zone[] = [
  { id: "Pacific/Honolulu", city: "Honolulu", offset: "UTC−10" },
  { id: "America/Anchorage", city: "Anchorage", offset: "UTC−9" },
  { id: "America/Los_Angeles", city: "Los Angeles", offset: "UTC−8" },
  { id: "America/Denver", city: "Denver", offset: "UTC−7" },
  { id: "America/Phoenix", city: "Phoenix", offset: "UTC−7" },
  { id: "America/Chicago", city: "Chicago", offset: "UTC−6" },
  { id: "America/Mexico_City", city: "Mexico City", offset: "UTC−6" },
  { id: "America/New_York", city: "New York", offset: "UTC−5" },
  { id: "America/Halifax", city: "Halifax", offset: "UTC−4" },
  { id: "America/Sao_Paulo", city: "São Paulo", offset: "UTC−3" },
  {
    id: "America/Argentina/Buenos_Aires",
    city: "Buenos Aires",
    offset: "UTC−3",
  },
  { id: "Atlantic/Reykjavik", city: "Reykjavík", offset: "UTC" },
  { id: "Europe/London", city: "London", offset: "UTC" },
  { id: "Africa/Lagos", city: "Lagos", offset: "UTC+1" },
  { id: "Europe/Berlin", city: "Berlin", offset: "UTC+1" },
  { id: "Europe/Paris", city: "Paris", offset: "UTC+1" },
  { id: "Europe/Athens", city: "Athens", offset: "UTC+2" },
  { id: "Africa/Johannesburg", city: "Johannesburg", offset: "UTC+2" },
  { id: "Africa/Nairobi", city: "Nairobi", offset: "UTC+3" },
  { id: "Asia/Dubai", city: "Dubai", offset: "UTC+4" },
  { id: "Asia/Kolkata", city: "Kolkata", offset: "UTC+5:30" },
  { id: "Asia/Singapore", city: "Singapore", offset: "UTC+8" },
  { id: "Asia/Tokyo", city: "Tokyo", offset: "UTC+9" },
  { id: "Australia/Sydney", city: "Sydney", offset: "UTC+11" },
  { id: "Pacific/Auckland", city: "Auckland", offset: "UTC+13" },
]

const defaultSettings: Settings = {
  language: "en-US",
  zone: "America/Los_Angeles",
  format: "month",
}

// Every preview shows the same day. The first format follows the language.
const day = "2026-11-14"
const formats: DateFormat[] = ["month", "day", "iso"]

function preview(format: DateFormat, language: string) {
  const [year, month, date] = day.split("-")
  if (format === "day") return `${date}/${month}/${year}`
  if (format === "iso") return day
  return new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`))
}

export default function Region({
  languages = defaultLanguages,
  zones = defaultZones,
  settings = defaultSettings,
}: {
  languages?: Language[]
  zones?: Zone[]
  settings?: Settings
}) {
  const [saved, setSaved] = React.useState(settings)
  const [draft, setDraft] = React.useState(settings)
  const [done, setDone] = React.useState(false)
  const changed =
    draft.language !== saved.language ||
    draft.zone !== saved.zone ||
    draft.format !== saved.format

  const update = (change: Partial<Settings>) => {
    setDraft({ ...draft, ...change })
    setDone(false)
  }
  const zoneLabel = (id: string) => {
    const zone = zones.find((item) => item.id === id)
    return zone ? `${zone.city} (${zone.offset})` : id
  }

  return (
    <Card
      render={
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setSaved(draft)
            setDone(true)
          }}
        />
      }
    >
      <CardHeader>
        <CardTitle render={<h3 />}>Language and region</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel>Language</FieldLabel>
            <Select
              items={languages}
              value={draft.language}
              onValueChange={(next) => next && update({ language: next })}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    <span lang={item.value}>{item.label}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel>Time zone</FieldLabel>
            <Combobox
              autoHighlight
              value={draft.zone}
              onValueChange={(next) => next && update({ zone: next })}
              itemToLabel={zoneLabel}
            >
              <ComboboxInput />
              <ComboboxContent>
                <ComboboxEmpty>No time zones match.</ComboboxEmpty>
                <ComboboxList>
                  {zones.map((zone) => (
                    <ComboboxItem
                      key={zone.id}
                      value={zone.id}
                      label={zoneLabel(zone.id)}
                      keywords={[zone.id, zone.offset.replace("−", "-")]}
                    >
                      <ComboboxItemText>{zone.city}</ComboboxItemText>
                      <span className="ms-auto text-muted-foreground tabular-nums">
                        {zone.offset}
                      </span>
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <Field>
            <FieldLabel>Date format</FieldLabel>
            <RadioGroup<DateFormat>
              value={draft.format}
              onValueChange={(next) => next && update({ format: next })}
            >
              {formats.map((format) => (
                <Label key={format}>
                  <RadioGroupItem value={format} />
                  <span className="tabular-nums">
                    {preview(format, draft.language)}
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-end gap-3">
        <p
          aria-live="polite"
          className="me-auto flex min-w-0 items-center gap-1.5 text-muted-foreground"
        >
          {done ? (
            <>
              <CircleCheckIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-success"
              />
              Saved
            </>
          ) : null}
        </p>
        <Button type="submit" disabled={!changed} focusableWhenDisabled>
          Save changes
        </Button>
      </CardFooter>
    </Card>
  )
}
