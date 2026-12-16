"use client"

import * as React from "react"
import { ClockIcon, MapPinIcon } from "lucide-react"

import {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteFieldLabel,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
} from "@/components/ui/autocomplete"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const fruits = [
  "Apple",
  "Apricot",
  "Avocado",
  "Banana",
  "Blackberry",
  "Blueberry",
  "Cherry",
  "Grape",
  "Lemon",
  "Mango",
  "Orange",
  "Peach",
  "Pear",
  "Pineapple",
  "Strawberry",
]

const recent = ["Lisbon", "Kyoto"]
const cities = ["Amsterdam", "Berlin", "Copenhagen", "Kyoto", "Lisbon", "Oslo"]

function FruitContent() {
  return (
    <AutocompleteContent>
      <AutocompleteEmpty>
        No fruits found. Keep what you typed.
      </AutocompleteEmpty>
      <AutocompleteList>
        {fruits.map((fruit) => (
          <AutocompleteItem key={fruit} value={fruit}>
            <AutocompleteItemText>{fruit}</AutocompleteItemText>
          </AutocompleteItem>
        ))}
      </AutocompleteList>
    </AutocompleteContent>
  )
}

export default function AutocompleteDemo() {
  const [value, setValue] = React.useState("Mango")
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full in-data-room:mb-80">
          <Pinned>
            {(pin) => (
              <Autocomplete defaultValue="Pe" {...pin}>
                <div className="flex w-full flex-col gap-1.5">
                  <AutocompleteFieldLabel>Fruit</AutocompleteFieldLabel>
                  <AutocompleteInput
                    placeholder="e.g. Mango"
                    clear={<AutocompleteClear />}
                    trigger={<AutocompleteTrigger aria-label="Show fruits" />}
                  />
                </div>
                <FruitContent />
              </Autocomplete>
            )}
          </Pinned>
        </div>
      </Demo>
      <Demo layout="compare" title="States" resettable>
        <div className="w-48 max-w-full">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <Autocomplete defaultValue="Banana">
              <AutocompleteInput clear={<AutocompleteClear />} />
              <FruitContent />
            </Autocomplete>
          </Field>
        </div>
        <div className="w-48 max-w-full">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <Autocomplete readOnly defaultValue="Cherry">
              <AutocompleteInput clear={<AutocompleteClear />} />
              <FruitContent />
            </Autocomplete>
          </Field>
        </div>
        <div className="w-48 max-w-full">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <Autocomplete defaultValue="Durian">
              <AutocompleteInput
                trigger={<AutocompleteTrigger aria-label="Show fruits" />}
              />
              <FruitContent />
            </Autocomplete>
            <FieldError>We don’t stock that one.</FieldError>
          </Field>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Parts"
          note="Pin open holds the suggestions open. Type any value or tap a suggestion in the taller touch list."
        >
          <Case label="groups · icons · separator" className="w-64">
            <Autocomplete openOnFocus>
              <div className="flex w-full flex-col gap-1.5">
                <AutocompleteFieldLabel>Destination</AutocompleteFieldLabel>
                <AutocompleteInput placeholder="Search cities" />
              </div>
              <AutocompleteContent>
                <AutocompleteEmpty>No cities found.</AutocompleteEmpty>
                <AutocompleteList>
                  <AutocompleteGroup>
                    <AutocompleteLabel>Recent</AutocompleteLabel>
                    {recent.map((city) => (
                      <AutocompleteItem key={city} value={city}>
                        <AutocompleteItemIcon>
                          <ClockIcon aria-hidden="true" />
                        </AutocompleteItemIcon>
                        <AutocompleteItemText>{city}</AutocompleteItemText>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                  <AutocompleteSeparator />
                  <AutocompleteGroup>
                    <AutocompleteLabel>All cities</AutocompleteLabel>
                    {cities.map((city) => (
                      <AutocompleteItem
                        key={`all-${city}`}
                        value={`all-${city}`}
                        label={city}
                        disabled={city === "Oslo"}
                      >
                        <AutocompleteItemIcon>
                          <MapPinIcon aria-hidden="true" />
                        </AutocompleteItemIcon>
                        <AutocompleteItemText>{city}</AutocompleteItemText>
                      </AutocompleteItem>
                    ))}
                  </AutocompleteGroup>
                </AutocompleteList>
                <AutocompleteStatus />
              </AutocompleteContent>
            </Autocomplete>
          </Case>
          <Case label="inlineComplete · arrow" className="w-64">
            <Autocomplete inlineComplete autoHighlight>
              <div className="flex w-full flex-col gap-1.5">
                <AutocompleteFieldLabel>
                  Inline completion
                </AutocompleteFieldLabel>
                <AutocompleteInput placeholder="Type “bl”" />
              </div>
              <AutocompleteContent sideOffset={8}>
                <AutocompleteArrow />
                <AutocompleteList>
                  {fruits.map((fruit) => (
                    <AutocompleteItem key={fruit} value={fruit}>
                      {fruit}
                    </AutocompleteItem>
                  ))}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          </Case>
        </Pattern>
        <Pattern title="In a Field">
          <Case label="default · placeholder" className="w-56">
            <Field className="w-full">
              <FieldLabel>Favorite fruit</FieldLabel>
              <Autocomplete>
                <AutocompleteInput placeholder="e.g. Mango" />
                <FruitContent />
              </Autocomplete>
              <FieldDescription>Any fruit, listed or not.</FieldDescription>
            </Field>
          </Case>
          <Case label="items as data" className="w-56">
            <Field className="w-full">
              <FieldLabel>City</FieldLabel>
              <Autocomplete items={cities}>
                <AutocompleteInput
                  placeholder="Search cities"
                  clear={<AutocompleteClear />}
                />
                <AutocompleteContent>
                  <AutocompleteEmpty>No cities found.</AutocompleteEmpty>
                  <AutocompleteList>
                    {(state) =>
                      (state.items as string[]).map((city) => (
                        <AutocompleteItem key={city} value={city}>
                          <AutocompleteItemText>{city}</AutocompleteItemText>
                        </AutocompleteItem>
                      ))
                    }
                  </AutocompleteList>
                </AutocompleteContent>
              </Autocomplete>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Controlled">
          <Case label="value · onValueChange" className="w-56">
            <Field className="w-full">
              <FieldLabel>Fruit</FieldLabel>
              <Autocomplete value={value} onValueChange={setValue}>
                <AutocompleteInput clear={<AutocompleteClear />} />
                <FruitContent />
              </Autocomplete>
              <FieldDescription>
                <code className="font-mono">{JSON.stringify(value)}</code>
              </FieldDescription>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(`Submitted ${data.get("fruit")}.`)
            }}
            onReset={() => setSent("")}
          >
            <Field name="fruit" className="w-56">
              <FieldLabel>Fruit</FieldLabel>
              <Autocomplete required defaultValue="Apple">
                <AutocompleteInput />
                <FruitContent />
              </Autocomplete>
              <FieldError match="valueMissing">Name a fruit.</FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Save
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">{sent}</output>
            </div>
          </form>
        </Pattern>
      </Demo>
    </>
  )
}
