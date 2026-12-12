"use client"

import * as React from "react"
import { Columns3Icon, LayoutGridIcon, ListIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import { Case, Demo, Pattern } from "../demo"

const sizes = ["sm", "default"] as const
const views = [
  { value: "list", label: "List", Icon: ListIcon },
  { value: "grid", label: "Grid", Icon: LayoutGridIcon },
  { value: "board", label: "Board", Icon: Columns3Icon },
] as const

type View = (typeof views)[number]["value"]

function ViewItems() {
  return views.map((view) => (
    <SegmentedControlItem key={view.value} value={view.value}>
      {view.label}
    </SegmentedControlItem>
  ))
}

export default function SegmentedControlDemo() {
  const [view, setView] = React.useState<View>("grid")
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="plain">
        <SegmentedControl aria-label="View icons" defaultValue="list">
          {views.map(({ value, label, Icon }) => (
            <SegmentedControlItem key={value} value={value}>
              <Icon />
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Demo>
      <Demo title="States">
        <Case label="nothing checked">
          <SegmentedControl aria-label="Nothing checked">
            <ViewItems />
          </SegmentedControl>
        </Case>
        <Case label="disabled">
          <SegmentedControl aria-label="Disabled" disabled defaultValue="list">
            <ViewItems />
          </SegmentedControl>
        </Case>
        <Case label="item disabled">
          <SegmentedControl aria-label="Item disabled" defaultValue="list">
            <SegmentedControlItem value="list">List</SegmentedControlItem>
            <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
            <SegmentedControlItem value="board" disabled>
              Board
            </SegmentedControlItem>
          </SegmentedControl>
        </Case>
        <Case label="readOnly">
          <SegmentedControl aria-label="Read only" readOnly defaultValue="grid">
            <ViewItems />
          </SegmentedControl>
        </Case>
        <Case label="invalid">
          <Field invalid>
            <FieldLabel>View</FieldLabel>
            <SegmentedControl>
              <ViewItems />
            </SegmentedControl>
            <FieldError>Choose a view.</FieldError>
          </Field>
        </Case>
        <Case label="controlled">
          <SegmentedControl<View>
            aria-label="Controlled"
            value={view}
            onValueChange={(next) => next && setView(next)}
          >
            <ViewItems />
          </SegmentedControl>
          <p className="text-sm text-muted-foreground">Showing {view}.</p>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Sizes"
          note="One value and one tab stop. Arrow keys move and check. Short labels keep at least 44px of touch width."
        >
          {sizes.map((size) => (
            <Case key={size} label={size}>
              <SegmentedControl
                aria-label={`View ${size}`}
                size={size}
                defaultValue="list"
              >
                <ViewItems />
              </SegmentedControl>
            </Case>
          ))}

          <Case label="icon only">
            <SegmentedControl aria-label="View icon only" defaultValue="grid">
              {views.map(({ value, label, Icon }) => (
                <SegmentedControlItem
                  key={value}
                  value={value}
                  aria-label={label}
                >
                  <Icon />
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </Case>
          <Case label="full width" className="w-full max-w-sm">
            <SegmentedControl
              aria-label="View full width"
              defaultValue="list"
              className="w-full"
            >
              <ViewItems />
            </SegmentedControl>
          </Case>
          <Case label="vertical · wrapped" className="w-40">
            <SegmentedControl
              aria-label="Einstellungen"
              lang="de"
              orientation="vertical"
              defaultValue="notifications"
            >
              <SegmentedControlItem value="overview">
                Übersicht
              </SegmentedControlItem>
              <SegmentedControlItem value="notifications">
                Benachrichtigungseinstellungen
              </SegmentedControlItem>
            </SegmentedControl>
          </Case>
          <Case label="vertical">
            <SegmentedControl
              aria-label="View vertical"
              orientation="vertical"
              defaultValue="grid"
            >
              <ViewItems />
            </SegmentedControl>
          </Case>
        </Pattern>
        <Pattern title="Indicator">
          <Case label="followHover">
            <SegmentedControl
              aria-label="Follow hover"
              defaultValue="list"
              indicator={<SegmentedControlIndicator followHover />}
            >
              <ViewItems />
            </SegmentedControl>
          </Case>
          <Case label="indicator={null}">
            <SegmentedControl
              aria-label="No indicator"
              defaultValue="list"
              indicator={null}
            >
              <ViewItems />
            </SegmentedControl>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(String(data.get("density")))
            }}
          >
            <Field name="density">
              <FieldLabel>Density</FieldLabel>
              <SegmentedControl required>
                <SegmentedControlItem value="compact">
                  Compact
                </SegmentedControlItem>
                <SegmentedControlItem value="cozy">Cozy</SegmentedControlItem>
              </SegmentedControl>
              <FieldDescription>How tall each row is.</FieldDescription>
              <FieldError match="valueMissing">Choose a density.</FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Save
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">
                {sent ? `Submitted ${sent}.` : null}
              </output>
            </div>
          </form>
        </Pattern>
        <Pattern
          title="Overflow"
          note="A row too long for its container scrolls, and clips at its edges."
        >
          <Case label="long labels · narrow" className="w-64">
            <SegmentedControl aria-label="Billing period" defaultValue="year">
              <SegmentedControlItem value="month">
                Monatlich
              </SegmentedControlItem>
              <SegmentedControlItem value="year">
                Jährlich, 2 Monate kostenlos
              </SegmentedControlItem>
            </SegmentedControl>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
