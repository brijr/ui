"use client"

import * as React from "react"
import { FlagIcon, GlobeIcon, MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxChipsOverflow,
  ComboboxClear,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxFieldLabel,
  ComboboxGroup,
  ComboboxInput,
  ComboboxInputTrigger,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
  ComboboxSelectAll,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxPopup,
} from "@/components/ui/combobox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const countries = [
  { value: "ar", label: "Argentina" },
  { value: "au", label: "Australia" },
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "br", label: "Brazil" },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "dk", label: "Denmark" },
  { value: "fi", label: "Finland" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "nl", label: "Netherlands" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
  { value: "ch", label: "Switzerland" },
]

const regions = [
  { label: "Americas", values: ["ar", "br", "ca", "cl"] },
  { label: "Europe", values: ["at", "be", "fr", "de"] },
]

const toLabel = (value: string) =>
  countries.find((country) => country.value === value)?.label ?? value

const sizes = ["sm", "default"] as const

function CountryContent() {
  return (
    <ComboboxContent>
      <ComboboxEmpty>No countries found.</ComboboxEmpty>
      <ComboboxList>
        {countries.map((country) => (
          <ComboboxItem
            key={country.value}
            value={country.value}
            label={country.label}
            disabled={country.value === "dk"}
          >
            <ComboboxItemText>{country.label}</ComboboxItemText>
          </ComboboxItem>
        ))}
      </ComboboxList>
    </ComboboxContent>
  )
}

const zones = [
  "(UTC−05:00) America/Indiana/Indianapolis",
  "(UTC−05:00) America/Indiana/Vincennes",
  "(UTC+14:00) Pacific/Kiritimati",
]

function ZoneContent() {
  return (
    <ComboboxContent>
      <ComboboxList>
        {zones.map((zone) => (
          <ComboboxItem key={zone} value={zone}>
            <ComboboxItemText>{zone}</ComboboxItemText>
          </ComboboxItem>
        ))}
      </ComboboxList>
    </ComboboxContent>
  )
}

function Chips() {
  return (
    <ComboboxValue>
      {(state) =>
        (state.value as string[]).map((value, index) => (
          <ComboboxChip key={value} value={value}>
            {state.labels[index]}
          </ComboboxChip>
        ))
      }
    </ComboboxValue>
  )
}

function PopupCombobox({
  label,
  icon,
  trigger,
  defaultValue,
  readOnly,
}: {
  label: string
  icon?: React.ReactElement | null
  trigger?: React.ComponentProps<typeof ComboboxTrigger>
  defaultValue?: string
  readOnly?: boolean
}) {
  const popup = useComboboxPopup()

  return (
    <Combobox
      defaultValue={defaultValue}
      readOnly={readOnly}
      itemToLabel={toLabel}
      {...popup.root}
    >
      <ComboboxTrigger
        {...popup.trigger}
        {...trigger}
        aria-label={label}
        className="w-56"
      >
        <ComboboxValue>
          {(state) => state.label || "Choose a country"}
        </ComboboxValue>
      </ComboboxTrigger>
      <ComboboxContent {...popup.content}>
        <ComboboxSearch
          icon={icon}
          aria-label="Search countries"
          placeholder="Search countries"
        />
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {countries.map((country) => (
            <ComboboxItem
              key={country.value}
              value={country.value}
              label={country.label}
            >
              {country.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function CreateCombobox() {
  const [labels, setLabels] = React.useState(["Bug", "Feature", "Design"])
  const [value, setValue] = React.useState<string[]>(["Bug"])

  return (
    <Combobox multiple value={value} onValueChange={setValue}>
      <ComboboxChips>
        <Chips />
        <ComboboxChipsInput
          aria-label="Labels"
          placeholder="Add or create a label"
        />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList>
          {labels.map((label) => (
            <ComboboxItem key={label} value={label}>
              {label}
            </ComboboxItem>
          ))}
          <ComboboxCreate
            onCreate={async (query) => {
              await new Promise((resolve) => setTimeout(resolve, 800))
              setLabels((list) => [...list, query])
              setValue((list) => [...list, query])
            }}
          >
            {(state) => (
              <>
                {state.pending ? <Spinner aria-hidden /> : <PlusIcon />}
                {state.pending ? "Creating" : "Create"} “{state.query}”
              </>
            )}
          </ComboboxCreate>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export default function ComboboxDemo() {
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo
        title="Example"
        anchor="parts"
        note="Use Pin open in the header to hold this list open. Type “an” to see matches marked. Filtered options keep their 44px minimum on touch."
        preview="card"
      >
        <div className="w-full in-data-room:mb-80">
          <Pinned>
            {(pin) => (
              <Combobox defaultValue="fr" itemToLabel={toLabel} {...pin}>
                <div className="flex w-full flex-col gap-1.5">
                  <ComboboxFieldLabel>Shipping country</ComboboxFieldLabel>
                  <ComboboxInput
                    placeholder="Search countries"
                    clear={<ComboboxClear aria-label="Clear country" />}
                  />
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>No countries found.</ComboboxEmpty>
                  <ComboboxList>
                    {regions.map((region, index) => (
                      <React.Fragment key={region.label}>
                        {index > 0 ? <ComboboxSeparator /> : null}
                        <ComboboxGroup>
                          <ComboboxLabel>{region.label}</ComboboxLabel>
                          {region.values.map((value) => (
                            <ComboboxItem
                              key={value}
                              value={value}
                              label={toLabel(value)}
                              disabled={value === "cl"}
                            >
                              <ComboboxItemIcon>
                                <GlobeIcon />
                              </ComboboxItemIcon>
                              <ComboboxItemText>
                                {toLabel(value)}
                              </ComboboxItemText>
                            </ComboboxItem>
                          ))}
                        </ComboboxGroup>
                      </React.Fragment>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            )}
          </Pinned>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Input"
          note="On touch screens the clear and open buttons each reserve 44px beside the value."
        >
          <Case label="placeholder" className="w-56">
            <Combobox>
              <ComboboxInput aria-label="Placeholder" placeholder="Search" />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="filled" className="w-56">
            <Combobox defaultValue="jp" itemToLabel={toLabel}>
              <ComboboxInput aria-label="Filled" />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="clear" className="w-56">
            <Combobox defaultValue="jp" itemToLabel={toLabel}>
              <ComboboxInput
                aria-label="With clear"
                clear={<ComboboxClear />}
              />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="trigger null" className="w-56">
            <Combobox>
              <ComboboxInput
                aria-label="No trigger"
                placeholder="Search"
                trigger={null}
              />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="trigger · ComboboxInputTrigger" className="w-56">
            <Combobox>
              <ComboboxInput
                aria-label="Own trigger"
                trigger={
                  <ComboboxInputTrigger aria-label="Show countries">
                    <GlobeIcon />
                  </ComboboxInputTrigger>
                }
              />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="autoHighlight" className="w-56">
            <Combobox autoHighlight>
              <ComboboxInput
                aria-label="Auto highlight"
                placeholder="Type, then Enter"
              />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="disabled" className="w-56">
            <Combobox disabled defaultValue="fr" itemToLabel={toLabel}>
              <ComboboxInput aria-label="Disabled" />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="readOnly" className="w-56">
            <Combobox readOnly defaultValue="fr" itemToLabel={toLabel}>
              <ComboboxInput aria-label="Read only" />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="aria-invalid" className="w-56">
            <Combobox>
              <ComboboxInput aria-label="Invalid" aria-invalid />
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="ComboboxStatus · loading" className="w-56">
            <Combobox status="loading" filter={false}>
              <ComboboxInput aria-label="Loading" placeholder="Search" />
              <ComboboxContent>
                <ComboboxStatus>
                  {(state) => (state.loading ? "Loading countries…" : null)}
                </ComboboxStatus>
                <ComboboxList />
              </ComboboxContent>
            </Combobox>
          </Case>
        </Pattern>
        <Pattern
          title="Search in the popup"
          note="A button shows the value. useComboboxPopup wires it: ComboboxTrigger, ComboboxContent and ComboboxSearch."
        >
          {sizes.map((size) => (
            <Case key={size} label={size}>
              <PopupCombobox
                label={`Country, ${size}`}
                defaultValue="jp"
                trigger={{ size }}
              />
            </Case>
          ))}
          <Case label="placeholder">
            <PopupCombobox label="Country, empty" />
          </Case>
          <Case label="icon">
            <PopupCombobox
              label="Country, own icon"
              icon={<FlagIcon aria-hidden="true" />}
            />
          </Case>
          <Case label="icon null">
            <PopupCombobox label="Country, no icon" icon={null} />
          </Case>
          <Case label="aria-invalid">
            <PopupCombobox
              label="Country, invalid"
              trigger={{ "aria-invalid": true }}
            />
          </Case>
          <Case label="readOnly">
            <PopupCombobox
              label="Country, read only"
              defaultValue="jp"
              readOnly
            />
          </Case>
          <Case label="disabled">
            <Combobox disabled defaultValue="jp" itemToLabel={toLabel}>
              <ComboboxTrigger aria-label="Disabled country" className="w-56">
                <ComboboxValue />
              </ComboboxTrigger>
            </Combobox>
          </Case>
        </Pattern>
        <Pattern
          title="Multiple"
          layout="stack"
          note="Choose enough options for a second line. Backspace removes the last chip. Arrow keys move between chips."
        >
          <Case label="chips" className="w-full max-w-sm">
            <Combobox
              multiple
              defaultValue={["fr", "jp"]}
              itemToLabel={toLabel}
            >
              <ComboboxChips>
                <Chips />
                <ComboboxChipsInput
                  aria-label="Countries"
                  placeholder="Add a country"
                />
              </ComboboxChips>
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="remove · ComboboxChipRemove" className="w-full max-w-sm">
            <Combobox multiple defaultValue={["fr"]} itemToLabel={toLabel}>
              <ComboboxChips>
                <ComboboxValue>
                  {(state) =>
                    (state.value as string[]).map((value, index) => (
                      <ComboboxChip
                        key={value}
                        value={value}
                        remove={
                          <ComboboxChipRemove
                            aria-label={`Remove ${state.labels[index]}`}
                          >
                            <MinusIcon />
                          </ComboboxChipRemove>
                        }
                      >
                        {state.labels[index]}
                      </ComboboxChip>
                    ))
                  }
                </ComboboxValue>
                <ComboboxChipsInput aria-label="Own remove button" />
              </ComboboxChips>
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="remove null" className="w-full max-w-sm">
            <Combobox multiple defaultValue={["fr"]} itemToLabel={toLabel}>
              <ComboboxChips>
                <ComboboxChip value="fr" remove={null}>
                  France
                </ComboboxChip>
                <ComboboxChipsInput aria-label="No remove button" />
              </ComboboxChips>
            </Combobox>
          </Case>
          <Case label="wrapping · select all" className="w-full max-w-sm">
            <Combobox
              multiple
              defaultValue={["fr", "jp", "de", "ch", "nl", "es", "se"]}
              itemToLabel={toLabel}
            >
              <ComboboxChips>
                <Chips />
                <ComboboxChipsInput aria-label="Many countries" />
              </ComboboxChips>
              <ComboboxContent>
                <ComboboxEmpty>No countries found.</ComboboxEmpty>
                <ComboboxList>
                  <ComboboxSelectAll>Select all</ComboboxSelectAll>
                  <ComboboxSeparator />
                  {countries.map((country) => (
                    <ComboboxItem
                      key={country.value}
                      value={country.value}
                      label={country.label}
                    >
                      {country.label}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Case>
          <Case label="ComboboxChipsOverflow" className="w-full max-w-sm">
            <Combobox
              multiple
              defaultValue={["fr", "jp", "de", "ch", "nl", "es", "se"]}
              itemToLabel={toLabel}
            >
              <ComboboxChips>
                <Chips />
                <ComboboxChipsOverflow />
                <ComboboxChipsInput aria-label="Collapsed countries" />
              </ComboboxChips>
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="every country · scrolls past 10rem" className="w-64">
            <Combobox
              multiple
              defaultValue={countries
                .filter((country) => country.value !== "dk")
                .map((country) => country.value)}
              itemToLabel={toLabel}
            >
              <ComboboxChips>
                <Chips />
                <ComboboxChipsInput aria-label="Every country" />
              </ComboboxChips>
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="create" className="w-full max-w-sm">
            <CreateCombobox />
          </Case>
          <Case label="disabled" className="w-full max-w-sm">
            <Combobox
              multiple
              disabled
              defaultValue={["fr", "jp"]}
              itemToLabel={toLabel}
            >
              <ComboboxChips>
                <Chips />
                <ComboboxChipsInput aria-label="Disabled countries" />
              </ComboboxChips>
              <CountryContent />
            </Combobox>
          </Case>
          <Case label="invalid" className="w-full max-w-sm">
            <Field invalid className="w-full">
              <FieldLabel>Countries</FieldLabel>
              <Combobox multiple defaultValue={["fr"]} itemToLabel={toLabel}>
                <ComboboxChips>
                  <Chips />
                  <ComboboxChipsInput />
                </ComboboxChips>
                <CountryContent />
              </Combobox>
              <FieldError>Choose at least two.</FieldError>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(
                `Submitted ${data.get("country")}, ${data.getAll("also").join(" ")}.`
              )
            }}
          >
            <Field name="country" className="w-full">
              <FieldLabel>Country</FieldLabel>
              <Combobox required autoHighlight itemToLabel={toLabel}>
                <ComboboxInput placeholder="Search countries" />
                <CountryContent />
              </Combobox>
              <FieldDescription>Where we ship your order.</FieldDescription>
              <FieldError match="valueMissing">Choose a country.</FieldError>
            </Field>
            <Field name="also" className="w-full">
              <FieldLabel>Also ship to</FieldLabel>
              <Combobox multiple defaultValue={["fr"]} itemToLabel={toLabel}>
                <ComboboxChips>
                  <Chips />
                  <ComboboxChipsInput />
                </ComboboxChips>
                <CountryContent />
              </Combobox>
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
        <Pattern
          title="Long labels"
          note="A long option wraps in the list, so options that differ at the end stay apart. On one line, a long chip truncates and leaves room for the count."
        >
          <Case
            label="ComboboxItemText · narrow"
            className="w-56 in-data-room:mb-60"
          >
            <Combobox>
              <ComboboxInput aria-label="Time zone" placeholder="Time zone" />
              <ZoneContent />
            </Combobox>
          </Case>
          <Case label="ComboboxChipsOverflow · long chip" className="w-72">
            <Combobox multiple defaultValue={zones}>
              <ComboboxChips>
                <Chips />
                <ComboboxChipsOverflow />
                <ComboboxChipsInput aria-label="Time zones" />
              </ComboboxChips>
              <ZoneContent />
            </Combobox>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
