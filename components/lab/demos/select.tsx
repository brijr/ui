"use client"

import * as React from "react"
import {
  ClockIcon,
  GlobeIcon,
  LaptopIcon,
  MoonIcon,
  SmartphoneIcon,
  SunIcon,
  TabletIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectFieldLabel,
  SelectGroup,
  SelectItem,
  SelectItemIcon,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  SelectValueIcon,
  type ListData,
} from "@/components/ui/select"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const
const sizes = ["sm", "default"] as const

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
]

const devices = [
  {
    label: "Mobile",
    items: [
      { value: "phone", label: "Phone", Icon: SmartphoneIcon },
      { value: "tablet", label: "Tablet", Icon: TabletIcon },
    ],
  },
  {
    label: "Desktop",
    items: [
      { value: "laptop", label: "Laptop", Icon: LaptopIcon },
      { value: "browser", label: "Web browser", Icon: GlobeIcon },
    ],
  },
]

// Data on the root gives the trigger its label in the server HTML, before
// the items render.
const deviceItems: ListData = [
  ...devices.map((group) => ({
    type: "group" as const,
    label: group.label,
    items: group.items.map(({ value, label }) => ({
      value,
      label,
      disabled: value === "tablet",
    })),
  })),
  { type: "separator" },
  { value: "watch", label: "Watch (coming soon)", disabled: true },
]

const months = [
  { value: "jan", label: "January" },
  { value: "feb", label: "February" },
  { value: "mar", label: "March" },
]

const timezones = [
  "Pacific/Honolulu",
  "America/Anchorage",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Halifax",
  "America/Sao_Paulo",
  "Atlantic/Azores",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Athens",
  "Europe/Istanbul",
  "Africa/Cairo",
  "Africa/Nairobi",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Australia/Adelaide",
  "Australia/Sydney",
  "Pacific/Auckland",
  "Pacific/Fiji",
]

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
  { value: "pt", label: "Portuguese" },
  { value: "es", label: "Spanish" },
]

function FruitItems() {
  return fruits.map((fruit) => (
    <SelectItem key={fruit.value} value={fruit.value}>
      {fruit.label}
    </SelectItem>
  ))
}

function FruitSelect({
  label,
  size,
  ...props
}: {
  label: string
  size?: "sm" | "default"
  defaultValue?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
}) {
  return (
    <Select items={fruits} placeholder="Choose a fruit" {...props}>
      <SelectTrigger size={size} aria-label={label} className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <FruitItems />
      </SelectContent>
    </Select>
  )
}

export default function SelectDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="parts"
        note="Choose a preview device. Pin the list open to compare groups, icons and disabled options."
        preview="card"
      >
        <div className="w-full in-data-room:mb-80">
          <Pinned>
            {(pin) => (
              <Select items={deviceItems} defaultValue="laptop" {...pin}>
                <div className="flex flex-col gap-1.5">
                  <SelectFieldLabel>Preview device</SelectFieldLabel>
                  <SelectTrigger className="w-full">
                    <span className="size-4 shrink-0">
                      <SelectValueIcon />
                    </span>
                    <SelectValue />
                  </SelectTrigger>
                </div>
                <SelectContent>
                  {devices.map((group, index) => (
                    <React.Fragment key={group.label}>
                      {index > 0 ? <SelectSeparator /> : null}
                      <SelectGroup>
                        <SelectLabel>{group.label}</SelectLabel>
                        {group.items.map(({ value, label, Icon }) => (
                          <SelectItem
                            key={value}
                            value={value}
                            disabled={value === "tablet"}
                          >
                            <SelectItemIcon>
                              <Icon />
                            </SelectItemIcon>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </React.Fragment>
                  ))}
                  <SelectSeparator />
                  <SelectItem value="watch" disabled>
                    <SelectItemIcon>
                      <ClockIcon />
                    </SelectItemIcon>
                    Watch (coming soon)
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          </Pinned>
        </div>
      </Demo>
      <Demo title="Trigger states" resettable>
        {sizes.map((size) => (
          <Case
            key={`${size}-placeholder`}
            label={`${size} · placeholder`}
            className="self-end"
          >
            <FruitSelect label={`${size} placeholder`} size={size} />
          </Case>
        ))}
        {sizes.map((size) => (
          <Case
            key={`${size}-filled`}
            label={`${size} · filled`}
            className="self-end"
          >
            <FruitSelect
              label={`${size} filled`}
              size={size}
              defaultValue="banana"
            />
          </Case>
        ))}
        <Case label="disabled">
          <FruitSelect label="Disabled" defaultValue="apple" disabled />
        </Case>
        <Case label="disabled · placeholder">
          <FruitSelect label="Disabled placeholder" disabled />
        </Case>
        <Case label="readOnly">
          <FruitSelect label="Read only" defaultValue="cherry" readOnly />
        </Case>
        <Case label="required">
          <FruitSelect label="Required" required />
        </Case>
        <Case label="aria-invalid">
          <Select placeholder="Choose a fruit">
            <SelectTrigger aria-label="Invalid" aria-invalid className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <FruitItems />
            </SelectContent>
          </Select>
        </Case>
        <Case label="aria-invalid · filled">
          <Select items={fruits} defaultValue="apple">
            <SelectTrigger
              aria-label="Invalid filled"
              aria-invalid
              className="w-40"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <FruitItems />
            </SelectContent>
          </Select>
        </Case>
        <Case label="with value icon">
          <Select
            items={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
            defaultValue="dark"
          >
            <SelectTrigger aria-label="Theme" className="w-40">
              <span className="size-4 shrink-0">
                <SelectValueIcon />
              </span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">
                <SelectItemIcon>
                  <SunIcon />
                </SelectItemIcon>
                Light
              </SelectItem>
              <SelectItem value="dark">
                <SelectItemIcon>
                  <MoonIcon />
                </SelectItemIcon>
                Dark
              </SelectItem>
            </SelectContent>
          </Select>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Sides"
          note="Each side, pinned. A side flips when there is not enough room."
        >
          {sides.map((side) => (
            <Case
              key={side}
              label={side}
              className="in-data-room:mx-32 in-data-room:my-32"
            >
              <Pinned>
                {(pin) => (
                  <Select items={fruits} defaultValue="banana" {...pin}>
                    <SelectTrigger aria-label={`Side ${side}`} className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent side={side}>
                      <FruitItems />
                    </SelectContent>
                  </Select>
                )}
              </Pinned>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Align"
          note="A narrow trigger with wider options, so the list overhangs and the alignment shows. Items set label for the short trigger text."
        >
          {aligns.map((align) => (
            <Case
              key={align}
              label={align}
              className="in-data-room:mx-16 in-data-room:mb-32"
            >
              <Pinned>
                {(pin) => (
                  <Select
                    items={languages.slice(3).map(({ value, label }) => ({
                      value,
                      label: label.slice(0, 2),
                    }))}
                    defaultValue="pt"
                    {...pin}
                  >
                    <SelectTrigger
                      aria-label={`Align ${align}`}
                      className="w-24"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent side="bottom" align={align}>
                      {languages.slice(3).map((language) => (
                        <SelectItem
                          key={language.value}
                          value={language.value}
                          label={language.label.slice(0, 2)}
                        >
                          {language.label} (Brazil)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </Pinned>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Multiple"
          note="Choosing an item toggles it and keeps the list open."
        >
          <Case label="multiple · 2 selected">
            <Select
              items={languages}
              multiple
              defaultValue={["en", "ja"]}
              placeholder="Languages"
            >
              <SelectTrigger aria-label="Languages" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language.value} value={language.value}>
                    {language.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="multiple · maxLabels 2">
            <Select
              items={languages}
              multiple
              defaultValue={["en", "fr", "de", "es"]}
              placeholder="Languages"
            >
              <SelectTrigger
                aria-label="Languages, summarized"
                className="w-56"
              >
                <SelectValue maxLabels={2} />
              </SelectTrigger>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language.value} value={language.value}>
                    {language.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="multiple · empty">
            <Select multiple placeholder="Languages">
              <SelectTrigger aria-label="Languages, empty" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language.value} value={language.value}>
                    {language.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="long list · scrolls · max-h-64">
            <Select items={timezones} defaultValue="Europe/London">
              <SelectTrigger aria-label="Time zone" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-64">
                {timezones.map((zone) => (
                  <SelectItem key={zone} value={zone}>
                    {zone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="long list · available height">
            <Select items={timezones} defaultValue="Asia/Tokyo">
              <SelectTrigger
                aria-label="Time zone, full height"
                className="w-56"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timezones.map((zone) => (
                  <SelectItem key={zone} value={zone}>
                    {zone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="alignItemWithTrigger">
            <Select items={fruits} defaultValue="cherry">
              <SelectTrigger aria-label="Aligned with trigger" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger>
                <FruitItems />
              </SelectContent>
            </Select>
          </Case>
          <Case label="long value · narrow trigger">
            <Select
              items={[
                { value: "long", label: "Western European Summer Time" },
                { value: "short", label: "UTC" },
              ]}
              defaultValue="long"
            >
              <SelectTrigger aria-label="Long value" className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="long">
                  Western European Summer Time
                </SelectItem>
                <SelectItem value="short">UTC</SelectItem>
              </SelectContent>
            </Select>
          </Case>
          <Case label="long option labels">
            <Select placeholder="Choose a plan">
              <SelectTrigger aria-label="Long options" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-w-xs">
                <SelectItem value="starter">
                  Starter, for individuals trying things out on a few projects
                </SelectItem>
                <SelectItem value="team">
                  Team, with shared folders, roles and unlimited projects
                </SelectItem>
              </SelectContent>
            </Select>
          </Case>
          <Case label="no items">
            <Select placeholder="Nothing to pick">
              <SelectTrigger aria-label="No items" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent />
            </Select>
          </Case>
          <Case label="all items disabled">
            <Select placeholder="Choose a fruit">
              <SelectTrigger aria-label="All disabled" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fruits.map((fruit) => (
                  <SelectItem key={fruit.value} value={fruit.value} disabled>
                    {fruit.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="full width" className="w-full">
            <Select placeholder="Choose a fruit">
              <SelectTrigger aria-label="Full width" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <FruitItems />
              </SelectContent>
            </Select>
          </Case>
        </Pattern>
        <Pattern title="In a form" layout="stack">
          <Case label="SelectFieldLabel · helper text">
            <Select items={languages} defaultValue="en">
              <div className="flex w-64 flex-col gap-1.5">
                <SelectFieldLabel>Language</SelectFieldLabel>
                <SelectTrigger
                  className="w-full"
                  aria-describedby="select-demo-language-hint"
                >
                  <SelectValue />
                </SelectTrigger>
                <p
                  id="select-demo-language-hint"
                  className="text-sm text-muted-foreground"
                >
                  Used for emails and notifications.
                </p>
              </div>
              <SelectContent>
                {languages.map((language) => (
                  <SelectItem key={language.value} value={language.value}>
                    {language.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
          <Case label="SelectFieldLabel · aria-invalid · error text">
            <Select placeholder="Choose a country" required>
              <div className="flex w-64 flex-col gap-1.5">
                <SelectFieldLabel>Country</SelectFieldLabel>
                <SelectTrigger
                  className="w-full"
                  aria-invalid
                  aria-describedby="select-demo-country-error"
                >
                  <SelectValue />
                </SelectTrigger>
                <p
                  id="select-demo-country-error"
                  className="text-xs text-destructive"
                >
                  Choose a country to continue.
                </p>
              </div>
              <SelectContent>
                <SelectItem value="ca">Canada</SelectItem>
                <SelectItem value="fr">France</SelectItem>
                <SelectItem value="jp">Japan</SelectItem>
              </SelectContent>
            </Select>
          </Case>
          <Case label="SelectFieldLabel · disabled">
            <Select
              items={[
                { value: "ca", label: "Canada" },
                { value: "fr", label: "France" },
              ]}
              defaultValue="fr"
              disabled
            >
              <div className="flex w-64 flex-col gap-1.5">
                <SelectFieldLabel>Billing country</SelectFieldLabel>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
              </div>
              <SelectContent>
                <SelectItem value="ca">Canada</SelectItem>
                <SelectItem value="fr">France</SelectItem>
              </SelectContent>
            </Select>
          </Case>
          <Case label="form row · sm" className="w-full">
            <div className="grid w-full max-w-xl grid-cols-3 gap-3">
              <Select defaultValue="10">
                <SelectTrigger size="sm" aria-label="Day" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 28 }, (_, index) => (
                    <SelectItem key={index} value={String(index + 1)}>
                      {index + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select items={months} defaultValue="mar">
                <SelectTrigger size="sm" aria-label="Month" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select placeholder="Year">
                <SelectTrigger size="sm" aria-label="Year" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Sheet"
          note={'presentation="auto" does this on small touch screens.'}
        >
          <Case label='presentation="sheet"'>
            <Select items={months} presentation="sheet" defaultValue="mar">
              <SelectTrigger aria-label="Month as a sheet" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Case>
        </Pattern>
        <Pattern
          title="Long value"
          note="The trigger shrinks beside a button in a row, and its value truncates."
        >
          <Case label="beside a button · narrow" className="w-64 max-w-full">
            <div className="flex w-full gap-2">
              <Select
                items={[
                  { value: "member", label: "Member" },
                  {
                    value: "billing",
                    label: "Billing administrator (read-only)",
                  },
                ]}
                defaultValue="billing"
              >
                <SelectTrigger aria-label="Role" size="sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="billing">
                    Billing administrator (read-only)
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm">Send invite</Button>
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
