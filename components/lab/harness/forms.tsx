"use client"

import * as React from "react"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { ColorPicker } from "@/components/ui/color-picker"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox"
import { DateInput } from "@/components/ui/date-input"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Listbox, ListboxItem } from "@/components/ui/listbox"
import { NumberInput } from "@/components/ui/number-input"
import { PasswordInput } from "@/components/ui/password-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Rating } from "@/components/ui/rating"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { TimeInput } from "@/components/ui/time-input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TokenInput } from "@/components/ui/token-input"

/**
 * Every kit control that holds a form value, three times over: in the Values
 * form with a default value under its Field's name, in the same form
 * controlled under its own name, and empty and required in the Required form.
 * The switches above the forms mark every Field invalid or disable it, the
 * controls, or the field set around them. tests/forms.spec.ts drives it.
 */

type Kind = "default" | "controlled" | "required"

type Mode = {
  invalid: boolean
  fieldDisabled: boolean
  controlDisabled: boolean
  readOnly: boolean
  setDisabled: boolean
}

const modes: { key: keyof Mode; label: string }[] = [
  { key: "invalid", label: "Mark fields invalid" },
  { key: "fieldDisabled", label: "Disable fields" },
  { key: "controlDisabled", label: "Disable controls" },
  { key: "readOnly", label: "Make controls read-only" },
  { key: "setDisabled", label: "Disable field sets" },
]

const ModeContext = React.createContext<Mode>({
  invalid: false,
  fieldDisabled: false,
  controlDisabled: false,
  readOnly: false,
  setDisabled: false,
})

const notes = new File(["Meeting notes"], "notes.txt", { type: "text/plain" })
const agenda = new File(["Agenda"], "agenda.txt", { type: "text/plain" })
const minutes = new File(["Minutes, final"], "minutes.txt", {
  type: "text/plain",
})

/** Each controlled control's first value, and the one the button sets. */
const controlledStart = {
  input: "Grace",
  "input-group": "grace",
  textarea: "Draft",
  otp: "5678",
  number: 10 as number | null,
  password: "battery",
  "date-input": "2026-07-04" as string | null,
  "date-picker": "2026-05-01" as string | null,
  "date-range": ["2026-05-01", "2026-05-03"] as [string, string] | null,
  "time-input": "14:00" as string | null,
  color: "#0ea5e9",
  file: [agenda],
  token: ["Draft"] as React.ComponentProps<typeof TokenInput>["value"],
  checkbox: false as boolean | "indeterminate",
  "checkbox-group": ["sms"],
  radio: "yearly" as string | null,
  switch: false,
  "toggle-group": ["sun"],
  segmented: "day" as string | null,
  select: "fr" as string | null,
  "select-multiple": ["sales"],
  combobox: "fr" as string | null,
  "combobox-multiple": ["es"],
  autocomplete: "Mango",
  listbox: "olive" as string | null,
  "listbox-multiple": ["cheese"],
  slider: 10,
  "slider-range": [30, 60],
  rating: 4 as number | null,
}

type Controlled = typeof controlledStart

const controlledNext: Controlled = {
  input: "Hopper",
  "input-group": "hopper",
  textarea: "Final",
  otp: "4321",
  number: 12,
  password: "staple",
  "date-input": "2026-12-25",
  "date-picker": "2026-06-15",
  "date-range": ["2026-06-01", "2026-06-05"],
  "time-input": "18:45",
  color: "#22c55e",
  file: [minutes],
  token: ["Final"],
  checkbox: true,
  "checkbox-group": ["email", "push"],
  radio: "monthly",
  switch: true,
  "toggle-group": ["sat", "sun"],
  segmented: "month",
  select: "jp",
  "select-multiple": ["design", "sales"],
  combobox: "jp",
  "combobox-multiple": ["ca", "jp"],
  autocomplete: "Pear",
  listbox: "basil",
  "listbox-multiple": ["basil", "olive"],
  slider: 70,
  "slider-range": [10, 90],
  rating: 2,
}

const ControlledContext = React.createContext<{
  values: Controlled
  set: <K extends keyof Controlled>(key: K, value: Controlled[K]) => void
}>({ values: controlledStart, set: () => undefined })

/** One controlled value and its setter. */
function useControlled<K extends keyof Controlled>(key: K) {
  const { values, set } = React.useContext(ControlledContext)
  return [values[key], (value: Controlled[K]) => set(key, value)] as const
}

/** What the mode switches pass to every control. */
function useControlProps() {
  const mode = React.useContext(ModeContext)
  return {
    disabled: mode.controlDisabled || undefined,
    readOnly: mode.readOnly || undefined,
  }
}

const countries = [
  { value: "ca", label: "Canada" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
  { value: "es", label: "Spain" },
]
const countryLabel = (value: string) =>
  countries.find((country) => country.value === value)?.label ?? value

const topics = [
  { value: "design", label: "Design" },
  { value: "research", label: "Research" },
  { value: "sales", label: "Sales" },
]
const fruits = ["Apple", "Mango", "Peach", "Pear"]

function CountryItems() {
  return (
    <SelectContent>
      {countries.map((country) => (
        <SelectItem key={country.value} value={country.value}>
          {country.label}
        </SelectItem>
      ))}
    </SelectContent>
  )
}

function ComboboxItems({ items }: { items: typeof countries }) {
  return (
    <ComboboxContent>
      <ComboboxList>
        {items.map((item) => (
          <ComboboxItem key={item.value} value={item.value} label={item.label}>
            {item.label}
          </ComboboxItem>
        ))}
      </ComboboxList>
    </ComboboxContent>
  )
}

function OtpSlots() {
  return (
    <InputOTPGroup>
      {[0, 1, 2, 3].map((index) => (
        <InputOTPSlot key={index} index={index} />
      ))}
    </InputOTPGroup>
  )
}

type Spec = {
  id: string
  label: string
  /** inline: beside its label, like a checkbox. inside: the label is a child. */
  layout?: "inline" | "inside"
  /** Can't be empty, so it has no place in the Required form. */
  alwaysValued?: boolean
  Render: (props: { kind: Kind; label: React.ReactNode }) => React.ReactNode
}

const specs: Spec[] = [
  {
    id: "input",
    label: "Text",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("input")
      return kind === "controlled" ? (
        <Input
          name="input-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <Input
          defaultValue={kind === "default" ? "Ada Lovelace" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "input-group",
    label: "Handle",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("input-group")
      return (
        <InputGroup>
          {kind === "controlled" ? (
            <InputGroupInput
              name="input-group-controlled"
              value={value}
              onValueChange={setValue}
              {...props}
            />
          ) : (
            <InputGroupInput
              defaultValue={kind === "default" ? "ada" : undefined}
              required={kind === "required" || undefined}
              {...props}
            />
          )}
        </InputGroup>
      )
    },
  },
  {
    id: "textarea",
    label: "Notes",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("textarea")
      return kind === "controlled" ? (
        <Textarea
          name="textarea-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <Textarea
          defaultValue={kind === "default" ? "First line" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "otp",
    label: "Code",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("otp")
      return kind === "controlled" ? (
        <InputOTP
          maxLength={4}
          name="otp-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          <OtpSlots />
        </InputOTP>
      ) : (
        <InputOTP
          maxLength={4}
          defaultValue={kind === "default" ? "1234" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          <OtpSlots />
        </InputOTP>
      )
    },
  },
  {
    id: "number",
    label: "Quantity",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("number")
      return kind === "controlled" ? (
        <NumberInput
          name="number-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <NumberInput
          defaultValue={kind === "default" ? 3 : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "password",
    label: "Password",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("password")
      return kind === "controlled" ? (
        <PasswordInput
          name="password-controlled"
          autoComplete="off"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <PasswordInput
          autoComplete="off"
          defaultValue={kind === "default" ? "correct horse" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "date-input",
    label: "Birthday",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("date-input")
      return kind === "controlled" ? (
        <DateInput
          name="date-input-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <DateInput
          defaultValue={kind === "default" ? "2026-03-14" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "date-picker",
    label: "Due date",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("date-picker")
      return kind === "controlled" ? (
        <DatePicker
          name="date-picker-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <DatePicker
          defaultValue={kind === "default" ? "2026-04-01" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "date-range",
    label: "Stay",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("date-range")
      return kind === "controlled" ? (
        <DatePicker
          mode="range"
          name="date-range-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <DatePicker
          mode="range"
          defaultValue={
            kind === "default" ? ["2026-04-01", "2026-04-07"] : undefined
          }
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "time-input",
    label: "Start time",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("time-input")
      return kind === "controlled" ? (
        <TimeInput
          name="time-input-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <TimeInput
          defaultValue={kind === "default" ? "09:30" : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "color",
    label: "Accent",
    alwaysValued: true,
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("color")
      return kind === "controlled" ? (
        <ColorPicker
          name="color-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <ColorPicker defaultValue="#f97316" {...props} />
      )
    },
  },
  {
    id: "file",
    label: "Attachments",
    Render: function Render({ kind }) {
      const { disabled } = useControlProps()
      const [value, setValue] = useControlled("file")
      return kind === "controlled" ? (
        <FileInput
          multiple
          name="file-controlled"
          value={value}
          onValueChange={setValue}
          disabled={disabled}
        />
      ) : (
        <FileInput
          multiple
          defaultValue={kind === "default" ? [notes] : undefined}
          required={kind === "required" || undefined}
          disabled={disabled}
        />
      )
    },
  },
  {
    id: "token",
    label: "Prompt",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("token")
      return kind === "controlled" ? (
        <TokenInput
          name="token-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <TokenInput
          defaultValue={
            kind === "default"
              ? [
                  "Ask ",
                  { type: "mention", value: "ada", label: "Ada" },
                  " first",
                ]
              : undefined
          }
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "checkbox",
    label: "Accept terms",
    layout: "inline",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [checked, setChecked] = useControlled("checkbox")
      return kind === "controlled" ? (
        <Checkbox
          name="checkbox-controlled"
          value="yes"
          checked={checked}
          onCheckedChange={setChecked}
          {...props}
        />
      ) : (
        <Checkbox
          value="yes"
          defaultChecked={kind === "default" || undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "checkbox-group",
    label: "Channels",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("checkbox-group")
      const boxes = ["email", "sms", "push"].map((channel) => (
        <Label key={channel}>
          <Checkbox value={channel} />
          {channel}
        </Label>
      ))
      return kind === "controlled" ? (
        <CheckboxGroup
          name="checkbox-group-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {boxes}
        </CheckboxGroup>
      ) : (
        <CheckboxGroup
          defaultValue={kind === "default" ? ["email", "push"] : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {boxes}
        </CheckboxGroup>
      )
    },
  },
  {
    id: "radio",
    label: "Plan",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("radio")
      const items = ["monthly", "yearly"].map((plan) => (
        <Label key={plan}>
          <RadioGroupItem value={plan} />
          {plan}
        </Label>
      ))
      return kind === "controlled" ? (
        <RadioGroup
          name="radio-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {items}
        </RadioGroup>
      ) : (
        <RadioGroup
          defaultValue={kind === "default" ? "monthly" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {items}
        </RadioGroup>
      )
    },
  },
  {
    id: "switch",
    label: "Two-factor",
    layout: "inline",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [checked, setChecked] = useControlled("switch")
      return kind === "controlled" ? (
        <Switch
          name="switch-controlled"
          checked={checked}
          onCheckedChange={setChecked}
          {...props}
        />
      ) : (
        <Switch
          defaultChecked={kind === "default" || undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
  {
    id: "toggle-group",
    label: "Days",
    // It has no required: a group of toggles, like checkboxes, needs none.
    alwaysValued: true,
    Render: function Render({ kind }) {
      const { disabled } = useControlProps()
      const [value, setValue] = useControlled("toggle-group")
      const items = ["sat", "sun", "mon"].map((day) => (
        <ToggleGroupItem key={day} value={day}>
          {day}
        </ToggleGroupItem>
      ))
      return kind === "controlled" ? (
        <ToggleGroup
          multiple
          variant="outline"
          name="toggle-group-controlled"
          value={value}
          onValueChange={setValue}
          disabled={disabled}
        >
          {items}
        </ToggleGroup>
      ) : (
        <ToggleGroup
          multiple
          variant="outline"
          defaultValue={["sat", "mon"]}
          disabled={disabled}
        >
          {items}
        </ToggleGroup>
      )
    },
  },
  {
    id: "segmented",
    label: "Range",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("segmented")
      const items = ["day", "week", "month"].map((range) => (
        <SegmentedControlItem key={range} value={range}>
          {range}
        </SegmentedControlItem>
      ))
      return kind === "controlled" ? (
        <SegmentedControl
          name="segmented-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {items}
        </SegmentedControl>
      ) : (
        <SegmentedControl
          defaultValue={kind === "default" ? "week" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {items}
        </SegmentedControl>
      )
    },
  },
  {
    id: "select",
    label: "Country",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("select")
      const parts = (
        <>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <CountryItems />
        </>
      )
      return kind === "controlled" ? (
        <Select
          items={countries}
          name="select-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {parts}
        </Select>
      ) : (
        <Select
          items={countries}
          placeholder="Choose a country"
          defaultValue={kind === "default" ? "ca" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {parts}
        </Select>
      )
    },
  },
  {
    id: "select-multiple",
    label: "Topics",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("select-multiple")
      const parts = (
        <>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {topics.map((topic) => (
              <SelectItem key={topic.value} value={topic.value}>
                {topic.label}
              </SelectItem>
            ))}
          </SelectContent>
        </>
      )
      return kind === "controlled" ? (
        <Select
          multiple
          items={topics}
          name="select-multiple-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {parts}
        </Select>
      ) : (
        <Select
          multiple
          items={topics}
          placeholder="Choose topics"
          defaultValue={kind === "default" ? ["design", "research"] : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {parts}
        </Select>
      )
    },
  },
  {
    id: "combobox",
    label: "Ship to",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("combobox")
      return kind === "controlled" ? (
        <Combobox
          itemToLabel={countryLabel}
          name="combobox-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          <ComboboxInput />
          <ComboboxItems items={countries} />
        </Combobox>
      ) : (
        <Combobox
          itemToLabel={countryLabel}
          defaultValue={kind === "default" ? "ca" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          <ComboboxInput />
          <ComboboxItems items={countries} />
        </Combobox>
      )
    },
  },
  {
    id: "combobox-multiple",
    label: "Also ship to",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("combobox-multiple")
      const parts = (
        <>
          <ComboboxChips>
            <ComboboxValue>
              {(state) =>
                (state.value as string[]).map((chip, index) => (
                  <ComboboxChip key={chip} value={chip}>
                    {state.labels[index]}
                  </ComboboxChip>
                ))
              }
            </ComboboxValue>
            <ComboboxChipsInput />
          </ComboboxChips>
          <ComboboxItems items={countries} />
        </>
      )
      return kind === "controlled" ? (
        <Combobox
          multiple
          itemToLabel={countryLabel}
          name="combobox-multiple-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {parts}
        </Combobox>
      ) : (
        <Combobox
          multiple
          itemToLabel={countryLabel}
          defaultValue={kind === "default" ? ["fr", "jp"] : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {parts}
        </Combobox>
      )
    },
  },
  {
    id: "autocomplete",
    label: "Fruit",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("autocomplete")
      const content = (
        <AutocompleteContent>
          <AutocompleteList>
            {fruits.map((fruit) => (
              <AutocompleteItem key={fruit} value={fruit}>
                {fruit}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      )
      return kind === "controlled" ? (
        <Autocomplete
          name="autocomplete-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          <AutocompleteInput />
          {content}
        </Autocomplete>
      ) : (
        <Autocomplete
          defaultValue={kind === "default" ? "Apple" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          <AutocompleteInput />
          {content}
        </Autocomplete>
      )
    },
  },
  {
    id: "listbox",
    label: "Topping",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("listbox")
      const items = ["basil", "cheese", "olive"].map((topping) => (
        <ListboxItem key={topping} value={topping}>
          {topping}
        </ListboxItem>
      ))
      return kind === "controlled" ? (
        <Listbox
          name="listbox-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {items}
        </Listbox>
      ) : (
        <Listbox
          defaultValue={kind === "default" ? "cheese" : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {items}
        </Listbox>
      )
    },
  },
  {
    id: "listbox-multiple",
    label: "Toppings",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("listbox-multiple")
      const items = ["basil", "cheese", "olive"].map((topping) => (
        <ListboxItem key={topping} value={topping}>
          {topping}
        </ListboxItem>
      ))
      return kind === "controlled" ? (
        <Listbox
          multiple
          name="listbox-multiple-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {items}
        </Listbox>
      ) : (
        <Listbox
          multiple
          defaultValue={kind === "default" ? ["basil", "olive"] : undefined}
          required={kind === "required" || undefined}
          {...props}
        >
          {items}
        </Listbox>
      )
    },
  },
  {
    id: "slider",
    label: "Volume",
    layout: "inside",
    alwaysValued: true,
    Render: function Render({ kind, label }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("slider")
      return kind === "controlled" ? (
        <Slider
          name="slider-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {label}
        </Slider>
      ) : (
        <Slider defaultValue={40} {...props}>
          {label}
        </Slider>
      )
    },
  },
  {
    id: "slider-range",
    label: "Price",
    layout: "inside",
    alwaysValued: true,
    Render: function Render({ kind, label }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("slider-range")
      const thumbLabels = ["Minimum price", "Maximum price"]
      return kind === "controlled" ? (
        <Slider
          name="slider-range-controlled"
          thumbLabels={thumbLabels}
          value={value}
          onValueChange={setValue}
          {...props}
        >
          {label}
        </Slider>
      ) : (
        <Slider defaultValue={[20, 80]} thumbLabels={thumbLabels} {...props}>
          {label}
        </Slider>
      )
    },
  },
  {
    id: "rating",
    label: "Score",
    Render: function Render({ kind }) {
      const props = useControlProps()
      const [value, setValue] = useControlled("rating")
      return kind === "controlled" ? (
        <Rating
          name="rating-controlled"
          value={value}
          onValueChange={setValue}
          {...props}
        />
      ) : (
        <Rating
          defaultValue={kind === "default" ? 3 : undefined}
          required={kind === "required" || undefined}
          {...props}
        />
      )
    },
  },
]

function HarnessField({ spec, kind }: { spec: Spec; kind: Kind }) {
  const mode = React.useContext(ModeContext)
  const label =
    kind === "controlled" ? spec.label + " (controlled)" : spec.label
  const fieldLabel = <FieldLabel>{label}</FieldLabel>
  const help = (
    <>
      <FieldDescription>{label} description</FieldDescription>
      <FieldError>{label} error</FieldError>
    </>
  )
  const control = <spec.Render kind={kind} label={fieldLabel} />

  return (
    <Field
      // The controlled copy names itself, so both ways of naming are covered.
      name={kind === "controlled" ? undefined : spec.id}
      invalid={mode.invalid || undefined}
      disabled={mode.fieldDisabled || undefined}
      orientation={spec.layout === "inline" ? "horizontal" : "vertical"}
      data-control={spec.id}
      data-kind={kind}
    >
      {spec.layout === "inline" ? (
        <>
          {control}
          <FieldContent>
            {fieldLabel}
            {help}
          </FieldContent>
        </>
      ) : spec.layout === "inside" ? (
        <>
          {control}
          {help}
        </>
      ) : (
        <>
          {fieldLabel}
          {control}
          {help}
        </>
      )}
    </Field>
  )
}

type Submission = { count: number; entries: [string, string][] }

/** Records what each submit sends, files by name and size. */
function useSubmission() {
  const [submission, setSubmission] = React.useState<Submission>({
    count: 0,
    entries: [],
  })
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const entries = Array.from(
      new FormData(event.currentTarget),
      ([key, value]): [string, string] => [
        key,
        typeof value === "string" ? value : `${value.name} (${value.size})`,
      ]
    )
    setSubmission((last) => ({ count: last.count + 1, entries }))
  }
  return [submission, onSubmit] as const
}

function HarnessForm({
  id,
  title,
  kinds,
}: {
  id: string
  title: string
  kinds: Kind[]
}) {
  const mode = React.useContext(ModeContext)
  const [submission, onSubmit] = useSubmission()

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-base">{title}</h2>
      <form
        id={id}
        aria-label={title}
        className="flex flex-col gap-6"
        onSubmit={onSubmit}
      >
        <FieldSet disabled={mode.setDisabled || undefined}>
          <div className="grid gap-8 sm:grid-cols-2">
            {specs.flatMap((spec) =>
              kinds
                .filter((kind) => kind !== "required" || !spec.alwaysValued)
                .map((kind) => (
                  <HarnessField key={spec.id + kind} spec={spec} kind={kind} />
                ))
            )}
          </div>
        </FieldSet>
        <div className="flex gap-2">
          <Button type="submit">Submit {title}</Button>
          <Button type="reset" variant="outline">
            Reset {title}
          </Button>
        </div>
      </form>
      <pre
        id={id + "-submission"}
        data-count={submission.count}
        className="font-mono text-xs whitespace-pre-wrap text-muted-foreground"
      >
        {JSON.stringify(submission.entries)}
      </pre>
    </section>
  )
}

export function FormsHarness() {
  const [mode, setMode] = React.useState<Mode>({
    invalid: false,
    fieldDisabled: false,
    controlDisabled: false,
    readOnly: false,
    setDisabled: false,
  })
  const [values, setValues] = React.useState(controlledStart)
  const controlled = React.useMemo(
    () => ({
      values,
      set: <K extends keyof Controlled>(key: K, value: Controlled[K]) =>
        setValues((last) => ({ ...last, [key]: value })),
    }),
    [values]
  )

  return (
    <ModeContext.Provider value={mode}>
      <ControlledContext.Provider value={controlled}>
        <div className="flex flex-col gap-12 px-4 py-8 sm:px-8">
          <div
            role="group"
            aria-label="Harness"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
          >
            {modes.map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={mode[key]}
                  onChange={(event) =>
                    setMode((last) => ({
                      ...last,
                      [key]: event.target.checked,
                    }))
                  }
                />
                {label}
              </label>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setValues(controlledNext)}
            >
              Change controlled values
            </Button>
          </div>
          <HarnessForm
            id="values"
            title="Values"
            kinds={["default", "controlled"]}
          />
          <HarnessForm id="required" title="Required" kinds={["required"]} />
        </div>
      </ControlledContext.Provider>
    </ModeContext.Provider>
  )
}
