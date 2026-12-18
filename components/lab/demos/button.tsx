"use client"

import * as React from "react"
import {
  ArrowDownToLineIcon,
  CheckIcon,
  ArrowRightIcon,
  LoaderCircleIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Case, Demo, Pattern } from "../demo"

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const

const sizes = ["xs", "sm", "default", "lg"] as const
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ButtonDemo() {
  const [saved, setSaved] = React.useState(false)
  return (
    <>
      <Demo title="Example" preview="plain">
        <Button
          pendingAnnouncement="Saving changes"
          onClick={async () => {
            setSaved(false)
            await wait(900)
            setSaved(true)
          }}
        >
          <span data-show="idle" className="grid place-items-center">
            <span
              className="col-start-1 row-start-1"
              aria-hidden={saved}
              hidden={saved}
            >
              Save changes
            </span>
            {saved && (
              <span className="col-start-1 row-start-1 flex items-center gap-1.5">
                <CheckIcon />
                Saved
              </span>
            )}
          </span>
          <span data-show="pending">Saving changes…</span>
        </Button>
      </Demo>
      <Demo title="Variants" layout="variants">
        {variants.map((variant) => (
          <Case key={variant} label={variant}>
            <Button variant={variant}>Continue</Button>
          </Case>
        ))}
      </Demo>
      <Demo
        title="Sizes"
        layout="sizes"
        note="Text and icon buttons share four heights, from 28 to 40px. Longer labels can wrap."
      >
        {sizes.map((size) => (
          <Case key={size} label={size} className="justify-end">
            <Button size={size}>Continue</Button>
          </Case>
        ))}
        {iconSizes.map((size) => (
          <Case key={size} label={size} className="justify-end">
            <Button size={size} variant="outline" aria-label="Add">
              <PlusIcon />
            </Button>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="With icon" layout="sizes">
          {sizes.map((size) => (
            <Case key={size} label={`${size} · start`} className="justify-end">
              <Button size={size}>
                <PlusIcon data-icon="inline-start" />
                New file
              </Button>
            </Case>
          ))}
          <Case label="compact pair">
            <div className="flex items-center gap-2 pointer-coarse:gap-4">
              <Button variant="outline" size="xs">
                <PlusIcon data-icon="inline-start" />
                New file
              </Button>
              <Button
                variant="outline"
                size="icon-xs"
                aria-label="Download file"
              >
                <ArrowDownToLineIcon />
              </Button>
            </div>
          </Case>
          <Case label="default · end">
            <Button variant="outline">
              Next
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
              />
            </Button>
          </Case>
          <Case label="destructive · start">
            <Button variant="destructive">
              <Trash2Icon data-icon="inline-start" />
              Delete
            </Button>
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          layout="variants"
          note="Every variant, disabled. A disabled button leaves the tab order. Even short text labels keep 44px of touch width."
        >
          {variants.map((variant) => (
            <Case key={variant} label={variant}>
              <Button variant={variant} disabled>
                Continue
              </Button>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="States"
          note="Hold a button to see its pressed shape. Release to ease back. Tab through the row to check focus."
        >
          <Case label="aria-invalid">
            <Button variant="outline" aria-invalid>
              Retry
            </Button>
          </Case>
          <Case label="aria-expanded">
            <Button variant="outline" aria-expanded>
              Options
            </Button>
          </Case>
          <Case label="render={<a />}">
            <Button variant="outline" render={<a href="#button" />}>
              Link button
            </Button>
          </Case>
          <Case label="render={<a />} · disabled">
            <Button variant="outline" disabled render={<a href="#button" />}>
              Link button
            </Button>
          </Case>
        </Pattern>
        <Pattern
          title="Focusable when disabled"
          layout="variants"
          note="Stays in the tab order and can be hovered, so a tooltip can say why it is unavailable. Presses do nothing."
        >
          {variants.map((variant) => (
            <Case key={variant} label={variant}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant={variant} disabled focusableWhenDisabled />
                  }
                >
                  Publish
                </TooltipTrigger>
                <TooltipContent>Add a title to publish.</TooltipContent>
              </Tooltip>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Pending"
          note="Return a Promise from onClick and the button stays pending, and ignores presses, until it settles. Press each one."
        >
          <Case label="label swap · data-show">
            <Button onClick={() => wait(1500)}>
              <span data-show="idle">Save</span>
              <span data-show="pending">Saving changes…</span>
            </Button>
          </Case>
          <Case label="icon swap · data-show">
            <Button
              variant="outline"
              onClick={() => wait(1500)}
              pendingAnnouncement="Saving"
            >
              <ArrowDownToLineIcon
                data-show="idle"
                data-icon="inline-start"
                aria-hidden="true"
              />
              <LoaderCircleIcon
                data-show="pending"
                data-icon="inline-start"
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              Save
            </Button>
          </Case>
          <Case label="label swap · trailing icon">
            <Button variant="secondary" onClick={() => wait(1500)}>
              <span data-show="idle">Continue</span>
              <span data-show="pending">Loading…</span>
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
              />
            </Button>
          </Case>
          <Case label="no swap">
            <Button variant="outline" onClick={() => wait(1500)}>
              Publish
            </Button>
          </Case>
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · pending`}>
              <Button variant={variant} onClick={() => wait(60_000)}>
                Press to hold
              </Button>
            </Case>
          ))}
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="unbroken name" className="w-48">
            <Button variant="outline">
              Export Veröffentlichungsberechtigungen.csv
            </Button>
          </Case>
          <Case label="long label">
            <Button variant="outline">
              Save changes and notify everyone on the team
            </Button>
          </Case>
          <Case label="long label · narrow parent · wraps" className="w-48">
            <Button variant="outline">
              Save changes and notify everyone on the team
            </Button>
          </Case>
          <Case label="full width" className="w-full max-w-sm items-stretch">
            <Button>Continue</Button>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
