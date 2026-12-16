"use client"

import Link from "next/link"
import * as React from "react"
import {
  ArchiveIcon,
  FileIcon,
  InboxIcon,
  SendIcon,
  StarIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
  createListboxController,
} from "@/components/ui/listbox"

import { Case, Demo, Pattern } from "../demo"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt", label: "Nuxt" },
  { value: "sveltekit", label: "SvelteKit" },
]

const toppings = [
  { value: "basil", label: "Basil" },
  { value: "cheese", label: "Extra cheese" },
  { value: "mushroom", label: "Mushroom" },
  { value: "olive", label: "Olive" },
  { value: "onion", label: "Onion" },
]

const produce = [
  {
    label: "Fruits",
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "orange", label: "Orange" },
    ],
  },
  {
    label: "Vegetables",
    items: [
      { value: "carrot", label: "Carrot" },
      { value: "broccoli", label: "Broccoli" },
      { value: "spinach", label: "Spinach" },
    ],
  },
]

const timezones = [
  "Pacific/Honolulu",
  "America/Anchorage",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Berlin",
  "Africa/Nairobi",
  "Asia/Kolkata",
  "Asia/Tokyo",
]

function Options({
  items = frameworks,
  disabledValue,
}: {
  items?: { value: string; label: string }[]
  disabledValue?: string
}) {
  return items.map((item) => (
    <ListboxItem
      key={item.value}
      value={item.value}
      disabled={item.value === disabledValue}
    >
      {item.label}
    </ListboxItem>
  ))
}

type Framework = "next" | "remix" | "astro" | "nuxt" | "sveltekit"

function Controlled() {
  const [listbox] = React.useState(() =>
    createListboxController<string, true>()
  )
  const [value, setValue] = React.useState<string[]>(["cheese"])

  return (
    <div className="flex w-full flex-col gap-3">
      <Listbox
        multiple
        value={value}
        onValueChange={setValue}
        controller={listbox}
        aria-label="Toppings, controlled"
      >
        <Options items={toppings} />
      </Listbox>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => listbox.selectAll()}>
          Select all
        </Button>
        <Button variant="outline" size="sm" onClick={() => listbox.clear()}>
          Clear
        </Button>
      </div>
      <output className="font-mono text-xs text-muted-foreground">
        value: [{value.join(", ")}]
      </output>
    </div>
  )
}

function TypedSingle() {
  const [framework, setFramework] = React.useState<Framework | null>("astro")

  return (
    <div className="flex w-full flex-col gap-3">
      <Listbox<Framework>
        value={framework}
        onValueChange={setFramework}
        aria-label="Framework, controlled"
      >
        {frameworks.map((item) => (
          <ListboxItem<Framework>
            key={item.value}
            value={item.value as Framework}
          >
            {item.label}
          </ListboxItem>
        ))}
      </Listbox>
      <output className="font-mono text-xs text-muted-foreground">
        value: {framework ?? "null"}
      </output>
    </div>
  )
}

function FormExample() {
  const [submitted, setSubmitted] = React.useState("")

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        setSubmitted(entries.join("&") || "nothing")
      }}
      onReset={() => setSubmitted("")}
    >
      <Field name="toppings" className="w-full">
        <FieldLabel>Toppings</FieldLabel>
        <Listbox multiple required defaultValue={["cheese"]}>
          <Options items={toppings} />
        </Listbox>
        <FieldDescription>
          Required. Hold Shift for a range. Reset returns to Extra cheese.
        </FieldDescription>
      </Field>
      <Field name="framework" className="w-full">
        <FieldLabel>Framework</FieldLabel>
        <Listbox defaultValue="next">
          <Options />
        </Listbox>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Order</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <output className="font-mono text-xs text-muted-foreground">
        {submitted}
      </output>
    </form>
  )
}

export default function ListboxDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <Listbox defaultValue="astro" aria-label="Framework">
            <Options />
          </Listbox>
        </div>
      </Demo>
      <Demo title="Orientation">
        <Case label='orientation="horizontal" · loop={false}'>
          <Listbox
            orientation="horizontal"
            loop={false}
            defaultValue="m"
            aria-label="Size"
            className="w-fit"
          >
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <ListboxItem
                key={size}
                value={size.toLowerCase()}
                disabled={size === "XL"}
              >
                {size}
              </ListboxItem>
            ))}
          </Listbox>
        </Case>
        <Case label="dir=rtl · icons" className="w-56">
          <div dir="rtl" className="w-full">
            <Listbox defaultValue="sent" aria-label="Mailbox, right to left">
              <ListboxItem value="inbox">
                <ListboxItemIcon>
                  <InboxIcon />
                </ListboxItemIcon>
                Inbox
              </ListboxItem>
              <ListboxItem value="sent">
                <ListboxItemIcon mirror>
                  <SendIcon />
                </ListboxItemIcon>
                Sent
              </ListboxItem>
            </Listbox>
          </div>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="States"
          note="Tab in and use the arrow keys. In a single list selection follows focus. Touch options have a 44px minimum height."
        >
          <Case label="Selection with metadata" className="w-56">
            <Listbox defaultValue="latch" aria-label="Recorded clips">
              <ListboxItem value="latch">
                <span className="flex flex-col gap-1">
                  Gate latch
                  <span className="text-xs text-muted-foreground">
                    Take 04 · 0:04
                  </span>
                </span>
              </ListboxItem>
              <ListboxItem value="gravel">
                <span className="flex flex-col gap-1">
                  Boots on gravel
                  <span className="text-xs text-muted-foreground">
                    Take 02 · 0:08
                  </span>
                </span>
              </ListboxItem>
            </Listbox>
          </Case>
          <Case label="no value" className="w-56">
            <Listbox aria-label="Framework, no value">
              <Options />
            </Listbox>
          </Case>
          <Case label="one item disabled" className="w-56">
            <Listbox defaultValue="next" aria-label="Framework, one disabled">
              <Options disabledValue="remix" />
            </Listbox>
          </Case>
          <Case label="disabled" className="w-56">
            <Listbox
              defaultValue="astro"
              aria-label="Framework, disabled"
              disabled
            >
              <Options />
            </Listbox>
          </Case>
          <Case label="readOnly" className="w-56">
            <Listbox
              defaultValue="nuxt"
              aria-label="Framework, read only"
              readOnly
            >
              <Options />
            </Listbox>
          </Case>
          <Case label="aria-invalid" className="w-56">
            <Listbox aria-label="Framework, invalid" aria-invalid required>
              <Options />
            </Listbox>
          </Case>
          <Case label="controlled · Listbox<Framework>" className="w-56">
            <TypedSingle />
          </Case>
        </Pattern>
        <Pattern
          title="Selection"
          note="multiple toggles each option; Shift selects a range and Ctrl or ⌘ with A selects all. activation decides whether the selection follows focus."
        >
          <Case label="multiple" className="w-56">
            <Listbox
              multiple
              defaultValue={["cheese", "onion"]}
              aria-label="Toppings"
            >
              <Options items={toppings} />
            </Listbox>
          </Case>
          <Case label='multiple · activation="automatic"' className="w-56">
            <Listbox
              multiple
              activation="automatic"
              defaultValue={["basil"]}
              aria-label="Toppings, automatic"
            >
              <Options items={toppings} />
            </Listbox>
          </Case>
          <Case label='activation="manual"' className="w-56">
            <Listbox activation="manual" aria-label="Framework, manual">
              <Options />
            </Listbox>
          </Case>
          <Case label="deselectable" className="w-56">
            <Listbox
              deselectable
              defaultValue="astro"
              aria-label="Framework, deselectable"
            >
              <Options />
            </Listbox>
          </Case>
          <Case label="virtualFocus" className="w-56">
            <Listbox
              virtualFocus
              activation="manual"
              defaultValue="remix"
              aria-label="Framework, virtual focus"
            >
              <Options />
            </Listbox>
          </Case>
          <Case label="multiple · controller" className="w-56">
            <Controlled />
          </Case>
        </Pattern>
        <Pattern
          title="Content"
          note={
            <>
              Try the Starred filter in{" "}
              <Link
                href="/screens/files"
                className="underline underline-offset-4"
              >
                Files
              </Link>{" "}
              and search for a missing file. The listboxResultsRef on the parent
              follows the switch to an empty state.
            </>
          }
        >
          <Case label="ListboxGroup · ListboxSeparator" className="w-56">
            <Listbox multiple defaultValue={["banana"]} aria-label="Produce">
              {produce.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <ListboxSeparator />}
                  <ListboxGroup>
                    <ListboxGroupLabel>{group.label}</ListboxGroupLabel>
                    {group.items.map((item) => (
                      <ListboxItem key={item.value} value={item.value}>
                        {item.label}
                      </ListboxItem>
                    ))}
                  </ListboxGroup>
                </React.Fragment>
              ))}
            </Listbox>
          </Case>
          <Case label="ListboxItemIcon · one without" className="w-56">
            <Listbox defaultValue="inbox" aria-label="Mailbox">
              <ListboxItem value="inbox">
                <ListboxItemIcon>
                  <InboxIcon />
                </ListboxItemIcon>
                Inbox
              </ListboxItem>
              <ListboxItem value="starred">
                <ListboxItemIcon>
                  <StarIcon />
                </ListboxItemIcon>
                Starred
              </ListboxItem>
              <ListboxItem value="sent">
                <ListboxItemIcon mirror>
                  <SendIcon />
                </ListboxItemIcon>
                Sent
              </ListboxItem>
              <ListboxItem value="drafts">
                <ListboxItemIcon>
                  <FileIcon />
                </ListboxItemIcon>
                Drafts
              </ListboxItem>
              <ListboxItem value="spam">Spam</ListboxItem>
              <ListboxItem value="archive">
                <ListboxItemIcon>
                  <ArchiveIcon />
                </ListboxItemIcon>
                Archive
              </ListboxItem>
            </Listbox>
          </Case>
          <Case label="indicator={null}" className="w-56">
            <Listbox defaultValue="remix" aria-label="Framework, no check">
              {frameworks.map((item) => (
                <ListboxItem
                  key={item.value}
                  value={item.value}
                  indicator={null}
                >
                  {item.label}
                </ListboxItem>
              ))}
            </Listbox>
          </Case>
          <Case label="ListboxItemIndicator children" className="w-56">
            <Listbox defaultValue="remix" aria-label="Framework, own check">
              {frameworks.map((item) => (
                <ListboxItem key={item.value} value={item.value}>
                  {item.label}
                  <ListboxItemIndicator>
                    <StarIcon />
                  </ListboxItemIndicator>
                </ListboxItem>
              ))}
            </Listbox>
          </Case>
          <Case label="scrollable · max-h-48" className="w-56">
            <Listbox
              defaultValue="Europe/London"
              aria-label="Time zone"
              className="max-h-48"
            >
              {timezones.map((zone) => (
                <ListboxItem key={zone} value={zone}>
                  {zone}
                </ListboxItem>
              ))}
            </Listbox>
          </Case>
          <Case label="long labels · wrap" className="w-56">
            <Listbox defaultValue="all" aria-label="Notification scope">
              <ListboxItem value="all">
                Every change in projects I own, follow or am mentioned in
              </ListboxItem>
              <ListboxItem value="mentions">Only mentions</ListboxItem>
              <ListboxItem value="none">Nothing</ListboxItem>
            </Listbox>
          </Case>
          <Case label="no items · keeps a field's height" className="w-56">
            <Listbox aria-label="Saved filters" />
          </Case>
        </Pattern>
        <Pattern
          title="In a Field"
          note="The Field names, describes, invalidates and disables the list, and gives it a name to submit under."
        >
          {(["default", "invalid", "disabled"] as const).map((state) => (
            <Case key={state} label={state} className="w-56">
              <Field
                name={`framework-${state}`}
                invalid={state === "invalid" || undefined}
                disabled={state === "disabled"}
                className="w-full"
              >
                <FieldLabel>Framework</FieldLabel>
                <Listbox defaultValue={state === "invalid" ? null : "next"}>
                  <Options items={frameworks.slice(0, 3)} />
                </Listbox>
                {/* A disabled Field dims its description below 4.5:1. */}
                {state === "disabled" ? null : (
                  <FieldDescription>Used for new projects.</FieldDescription>
                )}
                <FieldError>Choose a framework.</FieldError>
              </Field>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="In a form"
          layout="stack"
          note="A multiple list submits one entry per value. required blocks an empty submit, and a reset returns to defaultValue."
        >
          <FormExample />
        </Pattern>
      </Demo>
    </>
  )
}
