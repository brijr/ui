"use client"

import * as React from "react"
import { MoveIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/components/ui/number-input"

import { Case, Demo, Pattern } from "../demo"

export default function NumberInputDemo() {
  const [price, setPrice] = React.useState<number | null>(1250)
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <Field className="w-full">
            <FieldLabel>Price</FieldLabel>
            <NumberInput
              value={price}
              onValueChange={setPrice}
              min={0}
              step={50}
              format={{ style: "currency", currency: "USD" }}
            />
          </Field>
        </div>
        <output className="self-start text-sm text-muted-foreground tabular-nums">
          3 seats ·{" "}
          {price === null
            ? "No price"
            : (price * 3).toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
        </output>
      </Demo>
      <Demo layout="compare" title="States" resettable>
        <div className="w-36 max-w-full">
          <Field className="w-full">
            <FieldLabel>At min</FieldLabel>
            <NumberInput defaultValue={0} min={0} />
          </Field>
        </div>
        <div className="w-36 max-w-full">
          <Field className="w-full">
            <FieldLabel>At max</FieldLabel>
            <NumberInput defaultValue={10} max={10} />
          </Field>
        </div>
        <div className="w-36 max-w-full">
          <Field className="w-full">
            <FieldLabel>Empty</FieldLabel>
            <NumberInput>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl placeholder="0" />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
        </div>
        <div className="w-36 max-w-full">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <NumberInput defaultValue={3} />
          </Field>
        </div>
        <div className="w-36 max-w-full">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <NumberInput defaultValue={5} readOnly />
          </Field>
        </div>
        <div className="w-36 max-w-full">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <NumberInput defaultValue={99} />
            <FieldError>Only 12 are left.</FieldError>
          </Field>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In a Field"
          note="Empty, it renders the input and both buttons. Type, use arrow keys, or hold a button."
        >
          <Case label="default" className="w-40">
            <Field className="w-full">
              <FieldLabel>Quantity</FieldLabel>
              <NumberInput defaultValue={1} min={0} max={10} />
            </Field>
          </Case>

          <Case label="percent" className="w-40">
            <Field className="w-full">
              <FieldLabel>Discount</FieldLabel>
              <NumberInput
                defaultValue={0.15}
                min={0}
                max={1}
                step={0.05}
                format={{ style: "percent" }}
              />
            </Field>
          </Case>
          <Case label="scrub the label" className="w-40">
            <Field className="w-full">
              <NumberInput defaultValue={320} min={0}>
                <NumberInputScrubArea>
                  <FieldLabel>Width</FieldLabel>
                </NumberInputScrubArea>
                <NumberInputGroup />
              </NumberInput>
            </Field>
          </Case>
        </Pattern>
        <Pattern
          title="Parts"
          note="Without a Field, name NumberInputControl with aria-label."
        >
          <Case label="no buttons" className="w-32">
            <NumberInput defaultValue={42}>
              <NumberInputGroup>
                <NumberInputControl aria-label="Answer" />
              </NumberInputGroup>
            </NumberInput>
          </Case>
          <Case label="buttons at the end" className="w-40">
            <NumberInput defaultValue={4} min={1}>
              <NumberInputGroup>
                <NumberInputControl aria-label="Seats" />
                <NumberInputDecrement aria-label="Fewer seats" />
                <NumberInputIncrement aria-label="More seats" />
              </NumberInputGroup>
            </NumberInput>
          </Case>
          <Case label="scrub a letter" className="w-32">
            <NumberInput defaultValue={120}>
              <NumberInputGroup>
                <NumberInputScrubArea>
                  <span aria-hidden="true">X</span>
                </NumberInputScrubArea>
                <NumberInputControl aria-label="X position" />
              </NumberInputGroup>
            </NumberInput>
          </Case>
        </Pattern>
        <Pattern title="Scrub cursor" note="Drag a letter to see its cursor.">
          <Case label="cursor" className="w-32">
            <NumberInput defaultValue={120}>
              <NumberInputGroup>
                <NumberInputScrubArea
                  cursor={
                    <NumberInputScrubAreaCursor>
                      <MoveIcon />
                    </NumberInputScrubAreaCursor>
                  }
                >
                  <span aria-hidden="true">Y</span>
                </NumberInputScrubArea>
                <NumberInputControl aria-label="Y position" />
              </NumberInputGroup>
            </NumberInput>
          </Case>
          <Case label="cursor null" className="w-32">
            <NumberInput defaultValue={24}>
              <NumberInputGroup>
                <NumberInputScrubArea cursor={null}>
                  <span aria-hidden="true">Z</span>
                </NumberInputScrubArea>
                <NumberInputControl aria-label="Z position" />
              </NumberInputGroup>
            </NumberInput>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(String(new FormData(event.currentTarget).get("age")))
            }}
          >
            <Field name="age" className="w-40">
              <FieldLabel>Age</FieldLabel>
              <NumberInput required min={18} max={120} />
              <FieldDescription>18 or older.</FieldDescription>
              <FieldError match="valueMissing">Enter your age.</FieldError>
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
      </Demo>
    </>
  )
}
