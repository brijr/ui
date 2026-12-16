"use client"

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
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxChipsOverflow,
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
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Listbox, ListboxItem, ListboxItemIcon } from "@/components/ui/listbox"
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
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  TokenInputMenu,
  TokenInputMenuContent,
  TokenInputMenuEmpty,
  TokenInputMenuList,
  type TokenInputValue,
} from "@/components/ui/token-input"
import type { Dataset, StressFixture } from "./types"
import {
  type Option,
  Widths,
  by,
  choices,
  firstValue,
  labelOf,
  options,
} from "./forms"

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
              <ComboboxChipsOverflow />
              <ComboboxChipsInput
                aria-label="Labels, on one line"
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
          <Combobox disabled defaultValue={first} itemToLabel={toLabel}>
            <ComboboxTrigger
              aria-label="Time zone, disabled"
              className="w-full"
            >
              <ComboboxValue />
            </ComboboxTrigger>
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
        <ComboboxValue>
          {(state) => state.label || "Choose a time zone"}
        </ComboboxValue>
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
        <>
          <Field>
            <FieldLabel>Search</FieldLabel>
            <PlaceAutocomplete
              list={list}
              defaultValue={list[0]?.label ?? ""}
              open={`auto-${width}`}
            />
          </Field>
          <Field>
            <FieldLabel>Search, empty</FieldLabel>
            <PlaceAutocomplete list={list} open={`auto-all-${width}`} />
          </Field>
        </>
      )}
    </Widths>
  )
}

function PlaceAutocomplete({
  list,
  defaultValue,
  open,
}: {
  list: Option[]
  defaultValue?: string
  open: string
}) {
  return (
    <Autocomplete defaultValue={defaultValue} openOnFocus>
      <AutocompleteInput placeholder="Type a place" data-stress-open={open} />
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
  const people = by<{ value: string; label: string }[]>(data, {
    demo: [
      { value: "hollis", label: "Hollis Grant" },
      { value: "ines", label: "Inès Moreau" },
      { value: "kofi", label: "Kofi Mensah" },
      { value: "wren", label: "Wren Takahashi" },
      { value: "tomasz", label: "Tomasz Wójcik" },
    ],
    worst: [
      { value: "a", label: "Aleksandra Wiśniewska-Kowalczyk" },
      { value: "c", label: "Christopher Alexander Montgomery III" },
      { value: "j", label: "Jo" },
      {
        value: "b",
        label:
          "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      },
      { value: "v", label: "Đặng Thị Ngọc Hân" },
      { value: "w", label: "王秀英" },
      { value: "n", label: "نور الهدى عبد الرحمن" },
    ],
    empty: [],
    one: [{ value: "j", label: "Jo" }],
    huge: Array.from({ length: 1000 }, (_, index) => ({
      value: `p${index}`,
      label: `Person ${index + 1}`,
    })),
  })
  const mentions = [{ char: "@", type: "mention", items: people }]
  return (
    <Widths>
      {(width) => (
        <Field>
          <FieldLabel>Message</FieldLabel>
          <TokenInput defaultValue={value}>
            <TokenInputEditor
              placeholder="Type @ to mention someone…"
              data-stress-open={`token-${width}`}
            />
            <TokenInputMenu triggers={mentions}>
              <TokenInputMenuContent>
                <TokenInputMenuEmpty>No one by that name.</TokenInputMenuEmpty>
                <TokenInputMenuList />
              </TokenInputMenuContent>
            </TokenInputMenu>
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
          <Tabs defaultValue={labels[labels.length - 1]}>
            <TabsList aria-label="Last selected">
              {labels.map((label) => (
                <TabsTrigger key={label} value={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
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
            aria-label="View, last selected"
            defaultValue={labels.slice(0, 6).at(-1)}
          >
            {labels.slice(0, 6).map((label) => (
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
                    <span>{item.label}</span>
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
]
