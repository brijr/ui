"use client"

import * as React from "react"
import {
  BoldIcon,
  BuildingIcon,
  GlobeIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  StrikethroughIcon,
  UnderlineIcon,
  UserIcon,
} from "lucide-react"

import InvitePeople from "@/components/lab/examples/invite-people"
import FilterList from "@/components/lab/examples/filter-list"
import PlanPicker from "@/components/lab/examples/plan-picker"
import NotificationSettings from "@/components/lab/examples/notification-settings"
import UploadFiles from "@/components/lab/examples/upload"
import Schedule from "@/components/lab/examples/schedule"
import SignIn from "@/components/lab/examples/sign-in"
import VerifyCode from "@/components/lab/examples/verify-code"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteList,
} from "@/components/ui/autocomplete"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { ColorPicker } from "@/components/ui/color-picker"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemText,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxPopup,
} from "@/components/ui/combobox"
import { CopyButton } from "@/components/ui/copy-button"
import { DateInput } from "@/components/ui/date-input"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Listbox, ListboxItem, ListboxItemIcon } from "@/components/ui/listbox"
import { NumberInput } from "@/components/ui/number-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider, SliderValue } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { TimeInput } from "@/components/ui/time-input"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/components/ui/toolbar"
import {
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
} from "@/components/ui/token-input"

import type { Dataset, StressFixture } from "./types"

/* ------------------------------------------------------------------------ */
/* Data                                                                     */
/* ------------------------------------------------------------------------ */

type Option = { value: string; label: string }

function by<T>(data: Dataset, sets: Record<Dataset, T>): T {
  return sets[data]
}

// A real time zone list: the longest IANA names, as an app shows them.
const demoOptions: Option[] = [
  { value: "lis", label: "Lisbon" },
  { value: "ber", label: "Berlin" },
  { value: "tok", label: "Tokyo" },
]

const worstOptions: Option[] = [
  {
    value: "ind",
    label:
      "(UTC−05:00) America/Indiana/Indianapolis, Eastern Time (US & Canada)",
  },
  { value: "j", label: "Jo" },
  {
    value: "kir",
    label: "(UTC+14:00) Pacific/Kiritimati, Line Islands Time",
  },
  {
    value: "de",
    label: "Benachrichtigungseinstellungen für Arbeitsbereichsadministratoren",
  },
  { value: "vn", label: "Đặng Thị Ngọc Hân" },
  { value: "cn", label: "王秀英" },
  { value: "ar", label: "نور الهدى عبد الرحمن" },
  {
    value: "email",
    label: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
  },
]

const hugeOptions: Option[] = Array.from({ length: 1000 }, (_, index) => ({
  value: `project-${index}`,
  label: `Project ${(index + 1).toLocaleString("en-US")}: ${
    worstOptions[index % worstOptions.length].label
  }`,
}))

function options(data: Dataset) {
  return by(data, {
    demo: demoOptions,
    worst: worstOptions,
    empty: [],
    one: worstOptions.slice(0, 1),
    huge: hugeOptions,
  })
}

/** The value a control starts with: the longest label in the worst case. */
function firstValue(data: Dataset) {
  const list = options(data)
  return list[0]?.value ?? null
}

function labelOf(list: Option[], value: string) {
  return list.find((option) => option.value === value)?.label ?? value
}

function Row({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className ?? "flex flex-col gap-2"}>
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

/** Each fixture shows the component at its common width and at 320px. */
function Widths({
  children,
}: {
  children: (width: string) => React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <Row label="w-80 (320px)" className="flex w-80 max-w-full flex-col gap-2">
        {children("320")}
      </Row>
      <Row
        label="w-full max-w-md"
        className="flex w-full max-w-md flex-col gap-2"
      >
        {children("md")}
      </Row>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Select, Combobox, Autocomplete, Listbox                                  */
/* ------------------------------------------------------------------------ */

function SelectFixture({ data }: { data: Dataset }) {
  const list = options(data)
  const first = firstValue(data)
  const icons = [GlobeIcon, UserIcon, BuildingIcon]
  return (
    <Widths>
      {(width) => (
        <>
          <Field>
            <FieldLabel>Time zone</FieldLabel>
            <Select
              items={list}
              defaultValue={first}
              placeholder="Choose a time zone"
            >
              <SelectTrigger className="w-full" data-stress-open={width}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {list.map((option, index) => {
                  const Icon = icons[index % icons.length]
                  return (
                    <SelectItem key={option.value} value={option.value}>
                      <SelectItemIcon>
                        <Icon />
                      </SelectItemIcon>
                      {option.label}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </Field>
          <div className="flex gap-2">
            <Select items={list} defaultValue={first} placeholder="Role">
              <SelectTrigger size="sm" aria-label="Role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {list.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button size="sm">Send invite</Button>
          </div>
          <Select
            multiple
            items={list}
            defaultValue={list.slice(0, 4).map((option) => option.value)}
            placeholder="Languages"
          >
            <SelectTrigger className="w-full" aria-label="Languages">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {list.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      )}
    </Widths>
  )
}

function ComboboxFixture({ data }: { data: Dataset }) {
  const list = options(data)
  const first = firstValue(data)
  const toLabel = (value: string) => labelOf(list, value)
  const chips = by(data, {
    demo: ["Design", "Frontend", "Q3"],
    worst: [
      "customer-feedback-from-enterprise-onboarding",
      "design",
      "frontend",
      "q3",
      "urgent",
      "needs-review",
      "Benachrichtigungseinstellungen",
      "accessibility",
      "performance",
      "mobile",
      "billing",
      "i18n",
    ],
    empty: [],
    one: ["design"],
    huge: Array.from({ length: 60 }, (_, index) => `label-${index + 1}`),
  })
  return (
    <Widths>
      {(width) => (
        <>
          <Field>
            <FieldLabel>Time zone</FieldLabel>
            <Combobox defaultValue={first} itemToLabel={toLabel}>
              <ComboboxInput placeholder="Search time zones" />
              <ComboboxContent>
                <ComboboxEmpty>No time zones found.</ComboboxEmpty>
                <ComboboxList>
                  {list.map((option) => (
                    <ComboboxItem
                      key={option.value}
                      value={option.value}
                      label={option.label}
                    >
                      <ComboboxItemIcon>
                        <GlobeIcon />
                      </ComboboxItemIcon>
                      <ComboboxItemText>{option.label}</ComboboxItemText>
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <PopupCombobox list={list} first={first} width={width} />
          <Combobox multiple defaultValue={chips}>
            <ComboboxChips>
              <ComboboxValue>
                {(state) =>
                  (state.value as string[]).map((value, index) => (
                    <ComboboxChip key={value} value={value}>
                      {state.labels[index]}
                    </ComboboxChip>
                  ))
                }
              </ComboboxValue>
              <ComboboxChipsInput
                aria-label="Labels"
                placeholder="Add a label"
              />
            </ComboboxChips>
            <ComboboxContent>
              <ComboboxList>
                {chips.map((chip) => (
                  <ComboboxItem key={chip} value={chip}>
                    {chip}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </>
      )}
    </Widths>
  )
}

function PopupCombobox({
  list,
  first,
  width,
}: {
  list: Option[]
  first: string | null
  width: string
}) {
  const popup = useComboboxPopup()
  return (
    <Combobox
      defaultValue={first}
      itemToLabel={(value: string) => labelOf(list, value)}
      {...popup.root}
    >
      <ComboboxTrigger
        {...popup.trigger}
        aria-label="Country"
        className="w-full"
        data-stress-open={`combo-${width}`}
      >
        <span className="truncate">
          <ComboboxValue>
            {(state) => state.label || "Choose a time zone"}
          </ComboboxValue>
        </span>
      </ComboboxTrigger>
      <ComboboxContent {...popup.content}>
        <ComboboxSearch aria-label="Search" placeholder="Search" />
        <ComboboxEmpty>No time zones found.</ComboboxEmpty>
        <ComboboxList>
          {list.map((option) => (
            <ComboboxItem
              key={option.value}
              value={option.value}
              label={option.label}
            >
              {option.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function AutocompleteFixture({ data }: { data: Dataset }) {
  const list = options(data)
  return (
    <Widths>
      {(width) => (
        <Field>
          <FieldLabel>Search</FieldLabel>
          <Autocomplete defaultValue={list[0]?.label ?? ""} openOnFocus>
            <AutocompleteInput
              placeholder="Type a place"
              data-stress-open={`auto-${width}`}
            />
            <AutocompleteContent>
              <AutocompleteEmpty>
                Nothing found. Keep what you typed.
              </AutocompleteEmpty>
              <AutocompleteList>
                {list.map((option) => (
                  <AutocompleteItem key={option.value} value={option.label}>
                    <AutocompleteItemText>{option.label}</AutocompleteItemText>
                  </AutocompleteItem>
                ))}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
        </Field>
      )}
    </Widths>
  )
}

function ListboxFixture({ data }: { data: Dataset }) {
  const list = options(data)
  const first = firstValue(data)
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Time zone</FieldLabel>
            <Listbox
              defaultValue={first}
              className="max-h-64"
              aria-label="Time zone"
            >
              {list.map((option, index) => (
                <ListboxItem key={option.value} value={option.value}>
                  {index % 2 === 0 ? (
                    <ListboxItemIcon>
                      <GlobeIcon />
                    </ListboxItemIcon>
                  ) : null}
                  {option.label}
                </ListboxItem>
              ))}
            </Listbox>
          </Field>
          <Listbox
            multiple
            orientation="horizontal"
            aria-label="Days"
            defaultValue={list.slice(0, 2).map((option) => option.value)}
          >
            {list.slice(0, 6).map((option) => (
              <ListboxItem key={option.value} value={option.value}>
                {option.label}
              </ListboxItem>
            ))}
          </Listbox>
        </>
      )}
    </Widths>
  )
}

function TokenInputFixture({ data }: { data: Dataset }) {
  const value: TokenInputValue = by<TokenInputValue>(data, {
    demo: [
      "Ask ",
      { type: "mention", value: "ines", label: "Inès Moreau" },
      " to review this before Friday.",
    ],
    worst: [
      "Ask ",
      {
        type: "mention",
        value: "a",
        label: "Aleksandra Wiśniewska-Kowalczyk",
      },
      ", ",
      {
        type: "mention",
        value: "c",
        label: "Christopher Alexander Montgomery III",
      },
      ", ",
      { type: "mention", value: "j", label: "Jo" },
      " and ",
      {
        type: "mention",
        value: "b",
        label:
          "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      },
      " to review ",
      {
        type: "file",
        value: "deck",
        label: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
      },
      " and ",
      {
        type: "file",
        value: "img",
        label: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
      },
      " before Friday. ",
      { type: "mention", value: "v", label: "Đặng Thị Ngọc Hân" },
      " ",
      { type: "mention", value: "n", label: "نور الهدى عبد الرحمن" },
    ],
    empty: [],
    one: [{ type: "mention", value: "j", label: "Jo" }],
    huge: Array.from({ length: 80 }, (_, index) => [
      { type: "mention", value: `p${index}`, label: `Person ${index + 1}` },
      " ",
    ]).flat() as TokenInputValue,
  })
  return (
    <Widths>
      {() => (
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TokenInput defaultValue={value}>
            <TokenInputEditor placeholder="Type @ to mention someone…" />
          </TokenInput>
        </Field>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Tabs, Segmented Control, Toggle Group, Toggle, Toolbar                   */
/* ------------------------------------------------------------------------ */

function choiceLabels(data: Dataset) {
  return by(data, {
    demo: ["Overview", "Activity", "Settings"],
    worst: [
      "Übersicht",
      "Benachrichtigungseinstellungen",
      "Paramètres de confidentialité et de sécurité",
      "Abrechnung",
      "Mitglieder (1.284)",
      "API",
    ],
    empty: ["All"],
    one: ["Overview"],
    huge: Array.from({ length: 24 }, (_, index) => `Week ${index + 1}`),
  })
}

function TabsFixture({ data }: { data: Dataset }) {
  const labels = choiceLabels(data)
  return (
    <Widths>
      {() => (
        <>
          <Tabs defaultValue={labels[1] ?? labels[0]}>
            <TabsList>
              {labels.map((label) => (
                <TabsTrigger key={label} value={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {labels.map((label) => (
              <TabsContent key={label} value={label}>
                {label}
              </TabsContent>
            ))}
          </Tabs>
          <Tabs defaultValue={labels[1] ?? labels[0]} orientation="vertical">
            <TabsList className="max-w-1/2">
              {labels.slice(0, 5).map((label) => (
                <TabsTrigger key={label} value={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {labels.slice(0, 5).map((label) => (
              <TabsContent key={label} value={label}>
                {label}
              </TabsContent>
            ))}
          </Tabs>
        </>
      )}
    </Widths>
  )
}

function SegmentedControlFixture({ data }: { data: Dataset }) {
  const labels = choiceLabels(data)
  const two = by(data, {
    demo: ["Monthly", "Yearly"],
    worst: ["Monatlich", "Jährlich, 2 Monate kostenlos"],
    empty: ["Monthly", "Yearly"],
    one: ["Monthly", "Yearly"],
    huge: ["Monthly", "Yearly"],
  })
  return (
    <Widths>
      {() => (
        <>
          <SegmentedControl aria-label="View" defaultValue={labels[0]}>
            {labels.slice(0, 4).map((label) => (
              <SegmentedControlItem key={label} value={label}>
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <SegmentedControl
            aria-label="Billing period"
            size="sm"
            defaultValue={two[1]}
          >
            {two.map((label) => (
              <SegmentedControlItem key={label} value={label}>
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <SegmentedControl
            aria-label="View"
            orientation="vertical"
            defaultValue={labels[1] ?? labels[0]}
          >
            {labels.slice(0, 4).map((label) => (
              <SegmentedControlItem key={label} value={label}>
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </>
      )}
    </Widths>
  )
}

function ToggleGroupFixture({ data }: { data: Dataset }) {
  const labels = choiceLabels(data)
  return (
    <Widths>
      {() => (
        <>
          <ToggleGroup
            aria-label="Filter"
            variant="outline"
            defaultValue={[labels[1] ?? labels[0]]}
          >
            {labels.slice(0, 4).map((label) => (
              <ToggleGroupItem key={label} value={label}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <ToggleGroup
            aria-label="Filter"
            spacing={2}
            className="flex-wrap"
            defaultValue={[labels[0]]}
          >
            {labels.map((label) => (
              <ToggleGroupItem key={label} value={label}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <ToggleGroup
            aria-label="Filter"
            variant="outline"
            size="sm"
            spacing={1}
            className="flex-wrap"
            defaultValue={[labels[0]]}
          >
            {labels.map((label) => (
              <ToggleGroupItem key={label} value={label}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </>
      )}
    </Widths>
  )
}

function ToggleFixture({ data }: { data: Dataset }) {
  const label = by(data, {
    demo: "Bold",
    worst: "Nur ungelesene Benachrichtigungen anzeigen",
    empty: "Bold",
    one: "B",
    huge: "Nur ungelesene Benachrichtigungen anzeigen",
  })
  return (
    <Widths>
      {() => (
        <div className="flex flex-wrap gap-2">
          <Toggle variant="outline" defaultPressed>
            <BoldIcon />
            {label}
          </Toggle>
          <Toggle aria-label="Italic">
            <ItalicIcon />
          </Toggle>
        </div>
      )}
    </Widths>
  )
}

function ToolbarFixture({ data }: { data: Dataset }) {
  const icons = [
    ["Bold", BoldIcon],
    ["Italic", ItalicIcon],
    ["Underline", UnderlineIcon],
    ["Strikethrough", StrikethroughIcon],
    ["Link", LinkIcon],
    ["List", ListIcon],
  ] as const
  const save = by(data, {
    demo: "Save",
    worst: "Änderungen speichern",
    empty: "Save",
    one: "Save",
    huge: "Änderungen speichern",
  })
  const repeat = data === "huge" ? 4 : data === "worst" ? 2 : 1
  return (
    <Widths>
      {() => (
        <Toolbar variant="outline" aria-label="Formatting">
          <ToolbarGroup aria-label="Text">
            {Array.from({ length: repeat }, () => icons)
              .flat()
              .map(([label, Icon], index) => (
                <ToolbarButton key={index} aria-label={label}>
                  <Icon />
                </ToolbarButton>
              ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarButton>{save}</ToolbarButton>
        </Toolbar>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Checkbox, Radio, Switch, Field, Label                                    */
/* ------------------------------------------------------------------------ */

function choices(data: Dataset) {
  return by(data, {
    demo: [
      {
        value: "a",
        label: "Payments",
        description: "When an invoice is paid.",
      },
      {
        value: "b",
        label: "Mentions",
        description: "When someone writes to you.",
      },
    ],
    worst: [
      {
        value: "a",
        label:
          "Benachrichtigungen über fehlgeschlagene Zahlungen und abgelehnte Kreditkarten",
        description:
          "Wir senden sie an bartholomew.fitzgerald@northwind-industries-holdings.example.com, sobald eine Rechnung bezahlt oder eine Karte abgelehnt wird.",
      },
      { value: "b", label: "Jo", description: "" },
      {
        value: "c",
        label: "Paramètres de confidentialité et de sécurité",
        description:
          "Đặng Thị Ngọc Hân and 1,283 other members of Northwind Industries Holdings can see this.",
      },
    ],
    empty: [],
    one: [{ value: "a", label: "Payments", description: "" }],
    huge: Array.from({ length: 40 }, (_, index) => ({
      value: `n${index}`,
      label: `Notification rule ${index + 1}`,
      description: "",
    })),
  })
}

function CheckboxFixture({ data }: { data: Dataset }) {
  const list = choices(data)
  return (
    <Widths>
      {() => (
        <>
          <CheckboxGroup aria-label="Notifications" defaultValue={["a"]}>
            {list.map((item) => (
              <Field key={item.value} orientation="horizontal">
                <Checkbox value={item.value} />
                <FieldContent>
                  <FieldLabel>{item.label}</FieldLabel>
                  {item.description ? (
                    <FieldDescription>{item.description}</FieldDescription>
                  ) : null}
                </FieldContent>
              </Field>
            ))}
          </CheckboxGroup>
          {list[0] ? (
            <Label>
              <Checkbox defaultChecked />
              {list[0].label}
            </Label>
          ) : null}
        </>
      )}
    </Widths>
  )
}

function RadioFixture({ data }: { data: Dataset }) {
  const list = choices(data)
  return (
    <Widths>
      {() => (
        <>
          <RadioGroup aria-label="Plan" defaultValue="a">
            {list.map((item) => (
              <Field key={item.value} orientation="horizontal">
                <RadioGroupItem value={item.value} />
                <FieldContent>
                  <FieldLabel>{item.label}</FieldLabel>
                  {item.description ? (
                    <FieldDescription>{item.description}</FieldDescription>
                  ) : null}
                </FieldContent>
              </Field>
            ))}
          </RadioGroup>
          <RadioGroup aria-label="Plan cards" defaultValue="a">
            {list.slice(0, 3).map((item) => (
              <FieldLabel key={item.value}>
                <Field orientation="horizontal" className="w-full">
                  <RadioGroupItem value={item.value} />
                  <FieldContent>
                    <span className="font-medium">{item.label}</span>
                    {item.description ? (
                      <FieldDescription>{item.description}</FieldDescription>
                    ) : null}
                  </FieldContent>
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </>
      )}
    </Widths>
  )
}

function SwitchFixture({ data }: { data: Dataset }) {
  const list = choices(data)
  return (
    <Widths>
      {() => (
        <div className="flex flex-col gap-4">
          {list.map((item) => (
            <Field key={item.value} orientation="horizontal">
              <FieldContent>
                <FieldLabel>{item.label}</FieldLabel>
                {item.description ? (
                  <FieldDescription>{item.description}</FieldDescription>
                ) : null}
              </FieldContent>
              <Switch defaultChecked={item.value === "a"} />
            </Field>
          ))}
          {list[0] ? (
            <Field orientation="horizontal">
              <Switch size="sm" />
              <FieldLabel>{list[0].label}</FieldLabel>
            </Field>
          ) : null}
        </div>
      )}
    </Widths>
  )
}

function FieldFixture({ data }: { data: Dataset }) {
  const copy = by(data, {
    demo: {
      label: "Email",
      description: "We never share it.",
      error: "Enter a full email address.",
      value: "lena@example.com",
    },
    worst: {
      label:
        "E-Mail-Adresse für Rechnungsbenachrichtigungen und Zahlungsbelege",
      description:
        "Wir senden Rechnungen, Zahlungsbelege und Mahnungen an diese Adresse. Sie können sie jederzeit in den Arbeitsbereichseinstellungen ändern.",
      error:
        "bartholomew.fitzgerald@northwind-industries-holdings.example.com ist bereits mit einem anderen Arbeitsbereich verknüpft. Bitten Sie den Inhaber, die Adresse freizugeben, oder verwenden Sie eine andere.",
      value: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    },
    empty: { label: "", description: "", error: "", value: "" },
    one: { label: "A", description: "", error: "!", value: "a@b.test" },
    huge: {
      label: "Email",
      description: "",
      error: Array.from(
        { length: 6 },
        () => "Enter a full email address, like name@example.com."
      ).join(" "),
      value: "first.last+billing-notifications@example.com",
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <Field invalid>
            <FieldLabel>{copy.label}</FieldLabel>
            <Input defaultValue={copy.value} required />
            {copy.description ? (
              <FieldDescription>{copy.description}</FieldDescription>
            ) : null}
            <FieldError>{copy.error}</FieldError>
          </Field>
          <FieldSet>
            <FieldLegend>{copy.label || "Contact"}</FieldLegend>
            <Field>
              <FieldLabel>{copy.label}</FieldLabel>
              <Input defaultValue={copy.value} required />
            </Field>
          </FieldSet>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Text entry: Input, Input Group, Textarea, Number, OTP                    */
/* ------------------------------------------------------------------------ */

function InputFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: "lena@example.com",
    worst: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    empty: "",
    one: "a@b.test",
    huge: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
  })
  const prefix = by(data, {
    demo: "acme.com/",
    worst: "northwind-industries-holdings.example.com/workspaces/",
    empty: "acme.com/",
    one: "a/",
    huge: "northwind-industries-holdings.example.com/workspaces/",
  })
  return (
    <Widths>
      {() => (
        <>
          <Input aria-label="Email" defaultValue={value} placeholder="Email" />
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>{prefix}</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Workspace URL" defaultValue="acme" />
          </InputGroup>
          <InputGroup>
            <InputGroupInput aria-label="Price" defaultValue="12,345,678.90" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>USD per seat, billed yearly</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </>
      )}
    </Widths>
  )
}

function TextareaFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: "Looks good to me.",
    worst: `${"Wir haben die Abrechnung für Northwind Industries Holdings überprüft, und bartholomew.fitzgerald@northwind-industries-holdings.example.com bestätigt die Änderung. ".repeat(12)}https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved`,
    empty: "",
    one: "k",
    huge: "Line\n".repeat(80),
  })
  return (
    <Widths>
      {() => (
        <Field>
          <FieldLabel>Notes</FieldLabel>
          <Textarea defaultValue={value} />
        </Field>
      )}
    </Widths>
  )
}

function NumberInputFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: 24,
    worst: 12345678901.23,
    empty: null,
    one: 1,
    huge: 999999999999999,
  })
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Seats</FieldLabel>
            <NumberInput defaultValue={value} />
          </Field>
          <Field>
            <FieldLabel>Budget</FieldLabel>
            <NumberInput
              defaultValue={value === null ? null : -value}
              format={{ style: "currency", currency: "EUR" }}
              locale="de-DE"
            />
          </Field>
          <div className="w-32">
            <Field>
              <FieldLabel>Quantity (w-32)</FieldLabel>
              <NumberInput defaultValue={value} />
            </Field>
          </div>
        </>
      )}
    </Widths>
  )
}

function InputOTPFixture({ data }: { data: Dataset }) {
  const length = data === "huge" || data === "worst" ? 8 : 6
  return (
    <Widths>
      {() => (
        <Field>
          <FieldLabel>Code</FieldLabel>
          <InputOTP
            maxLength={length}
            defaultValue={data === "empty" ? "" : "48291377".slice(0, length)}
          >
            <InputOTPGroup>
              {Array.from({ length: length / 2 }, (_, index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              {Array.from({ length: length / 2 }, (_, index) => (
                <InputOTPSlot key={index} index={index + length / 2} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </Field>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* File Input                                                               */
/* ------------------------------------------------------------------------ */

const fileNames = {
  demo: ["brand-guidelines.pdf", "cover.png"],
  worst: [
    "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
    "Q3 Board Deck — FINAL (revised) v13 [approved by legal].pdf",
    "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
    "a.txt",
    "北京分公司2025年第三季度财务报告最终版本.xlsx",
  ],
  empty: [],
  one: ["a.pdf"],
  huge: Array.from(
    { length: 120 },
    (_, index) => `IMG_20250914_${String(183022 + index)}_HDR.HEIC`
  ),
} satisfies Record<Dataset, string[]>

function FileInputFixture({ data }: { data: Dataset }) {
  const files = React.useMemo(
    () =>
      fileNames[data].map(
        (name, index) =>
          new File([new Uint8Array(index === 0 ? 1_284_000 : 2_048)], name)
      ),
    [data]
  )
  return (
    <Widths>
      {() => (
        <Field>
          <FieldLabel>Attachments</FieldLabel>
          <FileInput key={data} multiple defaultValue={files} />
        </Field>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Dates, color, slider                                                     */
/* ------------------------------------------------------------------------ */

function DatesFixture({ data }: { data: Dataset }) {
  const date = data === "empty" ? null : "2026-12-31"
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Due date</FieldLabel>
            <DatePicker today="2026-12-06" defaultValue={date} />
          </Field>
          <Field>
            <FieldLabel>Stay</FieldLabel>
            <DatePicker
              mode="range"
              today="2026-12-06"
              defaultValue={date ? ["2026-12-31", "2027-09-28"] : null}
            />
          </Field>
          <Field>
            <FieldLabel>Birthday</FieldLabel>
            <DateInput defaultValue={date} locale="de-DE" />
          </Field>
          <Field>
            <FieldLabel>Opens at</FieldLabel>
            <TimeInput
              defaultValue={data === "empty" ? null : "23:59"}
              granularity="second"
              hourCycle={12}
            />
          </Field>
        </>
      )}
    </Widths>
  )
}

function CalendarFixture({ data }: { data: Dataset }) {
  return (
    <div className="flex flex-wrap gap-8">
      <Calendar
        today="2026-12-06"
        defaultValue={data === "empty" ? null : "2026-12-31"}
      />
      <div className="w-64">
        <Calendar today="2026-12-06" months={data === "worst" ? 2 : 1} />
      </div>
    </div>
  )
}

function ColorSliderFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: 40,
    worst: 1284000,
    empty: 0,
    one: 1,
    huge: 999999999,
  })
  return (
    <Widths>
      {(width) => (
        <>
          <ColorPicker defaultValue="#4f46e5" />
          <Slider
            id={`stress-slider-${width}`}
            defaultValue={value}
            max={Math.max(value * 2, 100)}
          >
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor={`stress-slider-${width}`}>
                Monatliches Anfragelimit pro Arbeitsbereich
              </Label>
              <SliderValue />
            </div>
          </Slider>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Buttons                                                                  */
/* ------------------------------------------------------------------------ */

function ButtonFixture({ data }: { data: Dataset }) {
  const labels = by(data, {
    demo: { primary: "Save", secondary: "Cancel", copy: "Copy link" },
    worst: {
      primary: "Änderungen speichern und fortfahren",
      secondary: "Abbrechen",
      copy: "Lien d’invitation copié dans le presse-papiers",
    },
    empty: { primary: "OK", secondary: "", copy: "" },
    one: { primary: "Go", secondary: "No", copy: "Copy" },
    huge: {
      primary: "Einladungen an alle 1.284 Mitglieder erneut senden",
      secondary: "Abbrechen",
      copy: "Lien d’invitation copié dans le presse-papiers",
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <div className="flex flex-wrap justify-end gap-2">
            {labels.secondary ? (
              <Button variant="outline">{labels.secondary}</Button>
            ) : null}
            <Button>{labels.primary}</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary">
              {labels.primary}
            </Button>
            <Button size="xs" variant="ghost">
              {labels.primary}
            </Button>
            <Button size="lg" variant="destructive">
              {labels.primary}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton value="https://example.com/invite/9f8e7d6c">
              {labels.copy || undefined}
            </CopyButton>
            <CopyButton value="https://example.com/invite/9f8e7d6c" />
          </div>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Examples                                                                 */
/* ------------------------------------------------------------------------ */

function ExampleWidths({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="w-80 max-w-full">{children}</div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}

const people = {
  demo: [{ email: "lena@example.com", role: "member" }],
  worst: [
    {
      email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      role: "billing",
    },
    { email: "a@b.test", role: "member" },
    { email: "first.last+billing-notifications@example.com", role: "admin" },
  ],
  empty: [],
  one: [{ email: "a@b.test", role: "member" }],
  huge: Array.from({ length: 200 }, (_, index) => ({
    email: `member-${index + 1}@northwind-industries-holdings.example.com`,
    role: "member",
  })),
} satisfies Record<Dataset, { email: string; role: string }[]>

const worstRoles = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Workspace administrator" },
  { value: "billing", label: "Billing administrator (read-only)" },
]

function InvitePeopleFixture({ data }: { data: Dataset }) {
  return (
    <ExampleWidths>
      <InvitePeople
        key={data}
        invites={people[data]}
        roles={data === "demo" ? undefined : worstRoles}
      />
    </ExampleWidths>
  )
}

function FilterListFixture({ data }: { data: Dataset }) {
  const projects = by(data, {
    demo: undefined,
    worst: [
      {
        name: "Northwind Industries Holdings — Customer Onboarding Redesign 2026",
        status: "Active",
      },
      { name: "Jo", status: "Paused" },
      {
        name: "customer-feedback-from-enterprise-onboarding",
        status: "Archived",
      },
      { name: "北京分公司财务系统迁移", status: "Active" },
    ],
    empty: [],
    one: [{ name: "Jo", status: "Active" }],
    huge: Array.from({ length: 1000 }, (_, index) => ({
      name: `Project ${(index + 1).toLocaleString("en-US")}`,
      status: ["Active", "Paused", "Archived"][index % 3],
    })),
  })
  return (
    <ExampleWidths>
      <FilterList key={data} projects={projects} />
    </ExampleWidths>
  )
}

function PlanPickerFixture({ data }: { data: Dataset }) {
  const plans = by(data, {
    demo: undefined,
    worst: [
      { value: "starter", label: "Starter", seats: "1 person", month: 0 },
      {
        value: "team",
        label: "Team (für wachsende Arbeitsbereiche)",
        seats: "Bis zu 10 Personen, danach 12 € pro weiterer Person und Monat",
        month: 1284,
      },
      {
        value: "business",
        label: "Enterprise",
        seats: "No limit",
        month: 123456,
      },
    ],
    empty: [],
    one: [{ value: "team", label: "Team", seats: "1 person", month: 1 }],
    huge: Array.from({ length: 12 }, (_, index) => ({
      value: index === 1 ? "team" : `plan-${index}`,
      label: `Plan ${index + 1}`,
      seats: `Up to ${(index + 1) * 10} people`,
      month: index * 12,
    })),
  })
  return (
    <ExampleWidths>
      <PlanPicker key={data} plans={plans} />
    </ExampleWidths>
  )
}

function NotificationSettingsFixture({ data }: { data: Dataset }) {
  const list = choices(data)
  return (
    <ExampleWidths>
      <NotificationSettings
        key={data}
        email={
          data === "demo"
            ? undefined
            : "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
        }
        settings={
          data === "demo"
            ? undefined
            : list.map((item, index) => ({
                name: item.value,
                label: item.label,
                description: item.description,
                on: index === 0,
              }))
        }
      />
    </ExampleWidths>
  )
}

function UploadFixture({ data }: { data: Dataset }) {
  const uploads = fileNames[data].map((name, index) => ({
    id: -(index + 1),
    name,
    done: index === 0 ? 62 : 100,
  }))
  return (
    <ExampleWidths>
      <UploadFiles key={data} uploads={data === "demo" ? undefined : uploads} />
    </ExampleWidths>
  )
}

function ScheduleFixture({ data }: { data: Dataset }) {
  const times = by(data, {
    demo: undefined,
    worst: [
      "9:00 AM",
      "10:30 AM",
      "11:45 AM",
      "1:00 PM",
      "2:30 PM",
      "4:15 PM",
      "5:45 PM",
    ],
    empty: [],
    one: ["9 AM"],
    huge: Array.from({ length: 32 }, (_, index) => {
      const minutes = 8 * 60 + index * 15
      const hour = Math.floor(minutes / 60)
      return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`
    }),
  })
  return (
    <ExampleWidths>
      <Schedule key={data} times={times} />
    </ExampleWidths>
  )
}

function SignInFixture() {
  return (
    <ExampleWidths>
      <SignIn />
    </ExampleWidths>
  )
}

function VerifyCodeFixture({ data }: { data: Dataset }) {
  return (
    <ExampleWidths>
      <VerifyCode
        key={data}
        email={
          data === "demo"
            ? undefined
            : "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
        }
      />
    </ExampleWidths>
  )
}

export const fixtures: StressFixture[] = [
  { name: "select", title: "Select", Render: SelectFixture },
  { name: "combobox", title: "Combobox", Render: ComboboxFixture },
  { name: "autocomplete", title: "Autocomplete", Render: AutocompleteFixture },
  { name: "listbox", title: "Listbox", Render: ListboxFixture },
  { name: "token-input", title: "Token Input", Render: TokenInputFixture },
  { name: "tabs", title: "Tabs", Render: TabsFixture },
  {
    name: "segmented-control",
    title: "Segmented Control",
    Render: SegmentedControlFixture,
  },
  { name: "toggle-group", title: "Toggle Group", Render: ToggleGroupFixture },
  { name: "toggle", title: "Toggle", Render: ToggleFixture },
  { name: "toolbar", title: "Toolbar", Render: ToolbarFixture },
  { name: "checkbox", title: "Checkbox", Render: CheckboxFixture },
  { name: "radio-group", title: "Radio Group", Render: RadioFixture },
  { name: "switch", title: "Switch", Render: SwitchFixture },
  { name: "field", title: "Field and Label", Render: FieldFixture },
  { name: "input", title: "Input and Input Group", Render: InputFixture },
  { name: "textarea", title: "Textarea", Render: TextareaFixture },
  { name: "number-input", title: "Number Input", Render: NumberInputFixture },
  { name: "input-otp", title: "Input OTP", Render: InputOTPFixture },
  { name: "file-input", title: "File Input", Render: FileInputFixture },
  {
    name: "dates",
    title: "Date Picker, Date Input, Time Input",
    Render: DatesFixture,
  },
  { name: "calendar", title: "Calendar", Render: CalendarFixture },
  {
    name: "color-slider",
    title: "Color Picker and Slider",
    Render: ColorSliderFixture,
  },
  { name: "button", title: "Button and Copy Button", Render: ButtonFixture },
  {
    name: "example-invite-people",
    title: "Example: Invite people",
    Render: InvitePeopleFixture,
  },
  {
    name: "example-filter-list",
    title: "Example: Filter list",
    Render: FilterListFixture,
  },
  {
    name: "example-plan-picker",
    title: "Example: Plan picker",
    Render: PlanPickerFixture,
  },
  {
    name: "example-notification-settings",
    title: "Example: Notification settings",
    Render: NotificationSettingsFixture,
  },
  { name: "example-upload", title: "Example: Upload", Render: UploadFixture },
  {
    name: "example-schedule",
    title: "Example: Schedule",
    Render: ScheduleFixture,
  },
  { name: "example-sign-in", title: "Example: Sign in", Render: SignInFixture },
  {
    name: "example-verify-code",
    title: "Example: Verify code",
    Render: VerifyCodeFixture,
  },
]
