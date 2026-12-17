"use client"

import * as React from "react"
import {
  AlignCenterIcon,
  AlignJustifyIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Case, Demo, Pattern } from "../demo"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const

const formatting = [
  { value: "bold", label: "Bold", Icon: BoldIcon },
  { value: "italic", label: "Italic", Icon: ItalicIcon },
  { value: "underline", label: "Underline", Icon: UnderlineIcon },
  { value: "strike", label: "Strikethrough", Icon: StrikethroughIcon },
]

const alignments = [
  { value: "left", label: "Align left", Icon: AlignLeftIcon },
  { value: "center", label: "Align center", Icon: AlignCenterIcon },
  { value: "right", label: "Align right", Icon: AlignRightIcon },
  { value: "justify", label: "Justify", Icon: AlignJustifyIcon },
]

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function FormattingItems({ disabledValue }: { disabledValue?: string }) {
  return formatting.map(({ value, label, Icon }) => (
    <ToggleGroupItem
      key={value}
      value={value}
      aria-label={label}
      disabled={value === disabledValue}
    >
      <Icon />
    </ToggleGroupItem>
  ))
}

type Alignment = "left" | "center" | "right" | "justify"

function FormExample() {
  const [submitted, setSubmitted] = React.useState("")
  // The value type follows the state: a string-literal union, not string[].
  const [alignment, setAlignment] = React.useState<Alignment[]>(["left"])

  return (
    <form
      id="toggle-group-demo-form"
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        setSubmitted(entries.join("&") || "nothing")
      }}
      onReset={() => setSubmitted("")}
    >
      <Case label="name · multiple · uncontrolled">
        <ToggleGroup
          name="format"
          variant="outline"
          multiple
          defaultValue={["bold"]}
          aria-label="Formatting, submitted"
        >
          <FormattingItems />
        </ToggleGroup>
      </Case>
      <Case label="name · single · controlled · ToggleGroup<Alignment>">
        <ToggleGroup<Alignment>
          name="align"
          variant="outline"
          value={alignment}
          defaultValue={["left"]}
          onValueChange={setAlignment}
          aria-label="Alignment, submitted"
        >
          {alignments.map(({ value, label, Icon }) => (
            <ToggleGroupItem key={value} value={value} aria-label={label}>
              <Icon />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Case>
      <Case label="name · disabled · left out">
        <ToggleGroup
          name="locked"
          variant="outline"
          multiple
          defaultValue={["italic"]}
          disabled
          aria-label="Formatting, disabled, submitted"
        >
          <FormattingItems />
        </ToggleGroup>
      </Case>
      <div className="flex gap-2">
        <Button type="submit">Save</Button>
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

export default function ToggleGroupDemo() {
  const [alignment, setAlignment] = React.useState<Alignment[]>(["left"])
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="grid w-full gap-4">
          <div className="border-b pb-3">
            <ToggleGroup<Alignment>
              value={alignment}
              onValueChange={setAlignment}
              aria-label="Text alignment"
              deselectable={false}
            >
              {alignments.map(({ value, label, Icon }) => (
                <ToggleGroupItem key={value} value={value} aria-label={label}>
                  <Icon />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <p
            className={
              "text-sm leading-relaxed " +
              {
                left: "text-left",
                right: "text-right",
                center: "text-center",
                justify: "text-justify",
              }[alignment[0]]
            }
          >
            The last light fell across the ridge. The water went still.
          </p>
        </div>
      </Demo>
      <Demo
        title="Variants"
        resettable
        layout="compare"
        note="Tab into a group, then use the arrow keys to move focus."
      >
        {variants.map((variant) => (
          <Case key={variant} label={`${variant} · multiple`}>
            <ToggleGroup
              variant={variant}
              multiple
              defaultValue={["bold", "underline"]}
              aria-label={`Formatting, ${variant}`}
            >
              <FormattingItems />
            </ToggleGroup>
          </Case>
        ))}
        {variants.map((variant) => (
          <Case key={`${variant}-empty`} label={`${variant} · none pressed`}>
            <ToggleGroup
              variant={variant}
              multiple
              aria-label={`Formatting, ${variant}, none pressed`}
            >
              <FormattingItems />
            </ToggleGroup>
          </Case>
        ))}
      </Demo>
      <Demo
        title="Sizes"
        resettable
        layout="compare"
        note="Joined toggles grow to at least 44px on touch screens so the full face can be tapped."
      >
        {variants.map((variant) =>
          sizes.map((size) => (
            <Case
              key={`${variant}-${size}`}
              label={`${variant} · ${size}`}
              className="self-end"
            >
              <ToggleGroup
                variant={variant}
                size={size}
                defaultValue={["center"]}
                aria-label={`Alignment, ${variant}, ${size}`}
              >
                {alignments.slice(0, 3).map(({ value, label, Icon }) => (
                  <ToggleGroupItem key={value} value={value} aria-label={label}>
                    <Icon />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Case>
          ))
        )}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Selection">
          <Case label="single · deselectable false">
            <ToggleGroup
              variant="outline"
              defaultValue={["left"]}
              deselectable={false}
              aria-label="Alignment, always one"
            >
              {alignments.map(({ value, label, Icon }) => (
                <ToggleGroupItem key={value} value={value} aria-label={label}>
                  <Icon />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Case>
          <Case label="multiple · all pressed">
            <ToggleGroup
              variant="outline"
              multiple
              defaultValue={formatting.map((item) => item.value)}
              aria-label="Formatting, all pressed"
            >
              <FormattingItems />
            </ToggleGroup>
          </Case>
        </Pattern>
        <Pattern
          title="Orientation"
          note="Vertical groups stack their items and move focus with Up and Down."
        >
          <Case label="horizontal">
            <ToggleGroup
              variant="outline"
              multiple
              defaultValue={["italic"]}
              aria-label="Formatting, horizontal"
            >
              <FormattingItems />
            </ToggleGroup>
          </Case>
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · vertical`}>
              <ToggleGroup
                variant={variant}
                orientation="vertical"
                multiple
                defaultValue={["italic"]}
                aria-label={`Formatting, vertical, ${variant}`}
              >
                <FormattingItems />
              </ToggleGroup>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Disabled">
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · group disabled`}>
              <ToggleGroup
                variant={variant}
                multiple
                defaultValue={["bold"]}
                disabled
                aria-label={`Formatting, disabled, ${variant}`}
              >
                <FormattingItems />
              </ToggleGroup>
            </Case>
          ))}
          {variants.map((variant) => (
            <Case
              key={`${variant}-item`}
              label={`${variant} · one item disabled`}
            >
              <ToggleGroup
                variant={variant}
                multiple
                defaultValue={["bold", "underline"]}
                aria-label={`Formatting, one disabled, ${variant}`}
              >
                <FormattingItems disabledValue="underline" />
              </ToggleGroup>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="In a form"
          layout="stack"
          note="With a name, the group submits one entry per pressed toggle and a form reset returns it to defaultValue. Without one it submits nothing."
        >
          <FormExample />
        </Pattern>
        <Pattern
          title="Item overrides"
          note="An item’s own variant or size wins over the group’s."
        >
          <Case label="group default · one item outline">
            <ToggleGroup multiple aria-label="Formatting, one outline item">
              <ToggleGroupItem value="bold" aria-label="Bold">
                <BoldIcon />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic">
                <ItalicIcon />
              </ToggleGroupItem>
              <ToggleGroupItem
                value="underline"
                variant="outline"
                aria-label="Underline"
              >
                <UnderlineIcon />
              </ToggleGroupItem>
            </ToggleGroup>
          </Case>
          <Case label="group sm · one item lg">
            <ToggleGroup
              variant="outline"
              size="sm"
              aria-label="Range, one large item"
            >
              <ToggleGroupItem value="day">Day</ToggleGroupItem>
              <ToggleGroupItem value="week" size="lg">
                Week
              </ToggleGroupItem>
              <ToggleGroupItem value="month">Month</ToggleGroupItem>
            </ToggleGroup>
          </Case>
        </Pattern>
        <Pattern
          title="In a Field"
          note="The Field names, describes and disables the group. It submits one value for each pressed item."
        >
          {(["default", "invalid", "disabled"] as const).map((state) => (
            <Case key={state} label={state}>
              <Field
                name="days"
                invalid={state === "invalid" || undefined}
                disabled={state === "disabled"}
              >
                <FieldLabel>Days</FieldLabel>
                <ToggleGroup variant="outline" multiple defaultValue={["sat"]}>
                  <ToggleGroupItem value="sat">Sat</ToggleGroupItem>
                  <ToggleGroupItem value="sun">Sun</ToggleGroupItem>
                </ToggleGroup>
                <FieldError>Choose a weekday.</FieldError>
              </Field>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="text items">
            <ToggleGroup
              variant="outline"
              defaultValue={["week"]}
              aria-label="Range"
            >
              <ToggleGroupItem value="day">Day</ToggleGroupItem>
              <ToggleGroupItem value="week">Week</ToggleGroupItem>
              <ToggleGroupItem value="month">Month</ToggleGroupItem>
              <ToggleGroupItem value="year">Year</ToggleGroupItem>
            </ToggleGroup>
          </Case>
          <Case label="icon + text items">
            <ToggleGroup
              variant="outline"
              multiple
              defaultValue={["bold"]}
              aria-label="Formatting with text"
            >
              {formatting.slice(0, 3).map(({ value, label, Icon }) => (
                <ToggleGroupItem key={value} value={value}>
                  <Icon />
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Case>
          <Case label="uneven labels">
            <ToggleGroup
              variant="outline"
              defaultValue={["all"]}
              aria-label="Filter"
            >
              <ToggleGroupItem value="all">All</ToggleGroupItem>
              <ToggleGroupItem value="assigned">Assigned to me</ToggleGroupItem>
              <ToggleGroupItem value="review">
                Waiting for my review
              </ToggleGroupItem>
            </ToggleGroup>
          </Case>
          <Case label="full width · w-full" className="w-full max-w-md">
            <ToggleGroup
              variant="outline"
              defaultValue={["week"]}
              aria-label="Range, full width"
              className="w-full"
            >
              <ToggleGroupItem value="day">Day</ToggleGroupItem>
              <ToggleGroupItem value="week">Week</ToggleGroupItem>
              <ToggleGroupItem value="month">Month</ToggleGroupItem>
            </ToggleGroup>
          </Case>
          <Case label="many items · 12 · spacing wraps">
            <ToggleGroup
              variant="outline"
              size="sm"
              spacing={1}
              className="flex-wrap"
              multiple
              defaultValue={["Mar", "Apr", "Sep"]}
              aria-label="Months"
            >
              {months.map((month) => (
                <ToggleGroupItem key={month} value={month}>
                  {month}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Case>
          <Case label="single item">
            <ToggleGroup variant="outline" aria-label="Single item">
              <ToggleGroupItem value="only" aria-label="Bold">
                <BoldIcon />
              </ToggleGroupItem>
            </ToggleGroup>
          </Case>
        </Pattern>
        <Pattern
          title="Spacing"
          layout="stack"
          note="At spacing 0 the items join into one bar, which can’t wrap. Above it each item is its own button, so a group with flex-wrap breaks onto more rows."
        >
          <Case label="spacing 1 · flex-wrap · narrow" className="w-64">
            <ToggleGroup
              variant="outline"
              size="sm"
              spacing={1}
              className="flex-wrap"
              aria-label="Time"
            >
              {["9 AM", "10:30 AM", "11:45 AM", "1 PM", "2:30 PM", "4 PM"].map(
                (time) => (
                  <ToggleGroupItem key={time} value={time}>
                    {time}
                  </ToggleGroupItem>
                )
              )}
            </ToggleGroup>
          </Case>
          <Case label="spacing 2 · default variant">
            <ToggleGroup spacing={2} defaultValue={["bold"]} aria-label="Style">
              <ToggleGroupItem value="bold" aria-label="Bold">
                <BoldIcon />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic">
                <ItalicIcon />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Underline">
                <UnderlineIcon />
              </ToggleGroupItem>
            </ToggleGroup>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
