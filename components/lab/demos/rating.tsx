"use client"

import * as React from "react"
import { HeartIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  Rating,
  RatingItem,
  RatingStar,
  createRatingController,
} from "@/components/ui/rating"

import { Case, Demo, Pattern } from "../demo"

function Controlled() {
  const [rating] = React.useState(() => createRatingController())
  const [value, setValue] = React.useState<number | null>(4)

  return (
    <div className="flex flex-col items-start gap-3 pointer-coarse:gap-5">
      <Rating
        aria-label="Rating, controlled"
        value={value}
        onValueChange={setValue}
        controller={rating}
      />
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => rating.setValue(null)}
        >
          Clear
        </Button>
        <output className="font-mono text-xs text-muted-foreground">
          value: {value ?? "null"}
        </output>
      </div>
    </div>
  )
}

function FormExample() {
  const [submitted, setSubmitted] = React.useState("")

  return (
    <form
      className="flex w-full flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        setSubmitted(entries.join("&") || "nothing")
      }}
      onReset={() => setSubmitted("")}
    >
      <Field name="stay">
        <FieldLabel>Rate your stay</FieldLabel>
        <Rating required />
        <FieldDescription>Required. Reset clears it.</FieldDescription>
      </Field>
      <Field name="food">
        <FieldLabel>Rate the food</FieldLabel>
        <Rating step={0.5} defaultValue={3.5} />
        <FieldDescription>Half stars. Reset returns to 3.5.</FieldDescription>
      </Field>
      <Field name="locked" disabled>
        <FieldLabel>Disabled, left out</FieldLabel>
        <Rating defaultValue={2} />
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Send review</Button>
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

export default function RatingDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="in-a-form"
        note="The score submits under the Field’s name, required blocks an empty submit, and a reset returns to defaultValue."
        preview="card"
      >
        <FormExample />
      </Demo>
      <Demo
        layout="compare"
        title="States"
        resettable
        note="Hover to preview a score. Tab in, then use the arrow keys to see the focus ring."
      >
        <Case label="no value">
          <Rating aria-label="Rating, no value" />
        </Case>
        <Case label="defaultValue={3}">
          <Rating aria-label="Rating" defaultValue={3} />
        </Case>
        <Case label="defaultValue={5}">
          <Rating aria-label="Rating, full" defaultValue={5} />
        </Case>
        <Case label="disabled">
          <Rating aria-label="Rating, disabled" defaultValue={2} disabled />
        </Case>
        <Case label="invalid">
          <Rating aria-label="Rating, invalid" aria-invalid />
        </Case>
        <Case label="aria-invalid · value">
          <Rating
            aria-label="Rating, invalid with value"
            defaultValue={2}
            aria-invalid
          />
        </Case>
        <Case label="deselectable">
          <Rating
            aria-label="Rating, deselectable"
            defaultValue={4}
            deselectable
          />
        </Case>
        <Case label="controlled · controller">
          <Controlled />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Half stars and read-only"
          note="step={0.5} splits each star into two radios. A read-only rating is one image named by getValueLabel, and shows any score."
        >
          <Case label="step={0.5} · defaultValue={2.5}">
            <Rating
              aria-label="Rating, half stars"
              step={0.5}
              defaultValue={2.5}
            />
          </Case>
          <Case label="readOnly · value={4.2}">
            <Rating
              value={4.2}
              readOnly
              getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
            />
          </Case>
          <Case label="readOnly · value={3.5}">
            <Rating
              value={3.5}
              readOnly
              getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
            />
          </Case>
          <Case label="readOnly · value={0}">
            <Rating
              value={0}
              readOnly
              getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
            />
          </Case>
        </Pattern>
        <Pattern title="Stars and icons">
          <Case label="max={3}">
            <Rating aria-label="Difficulty" max={3} defaultValue={2} />
          </Case>
          <Case label="max={10} · loop">
            <Rating
              aria-label="Score out of ten"
              className="pointer-coarse:max-sm:w-52"
              max={10}
              loop
              defaultValue={7}
              getValueLabel={(value, max) => `${value} of ${max}`}
            />
          </Case>
          <Case label="RatingStar icon={<HeartIcon />}">
            <Rating aria-label="Favourite level" defaultValue={3}>
              <RatingItem>
                <RatingStar icon={<HeartIcon />} />
              </RatingItem>
            </Rating>
          </Case>
          <Case label="RatingItem size-6">
            <Rating aria-label="Rating, large" defaultValue={4}>
              <RatingItem className="size-6" />
            </Rating>
          </Case>
          <Case label="dir=rtl · step={0.5}">
            <div dir="rtl">
              <Rating
                aria-label="Rating, right to left"
                step={0.5}
                defaultValue={3.5}
              />
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="In a Field"
          note="The Field names, describes, invalidates and disables the rating, and gives it a name to submit under."
        >
          {(["default", "invalid", "disabled"] as const).map((state) => (
            <Case key={state} label={state}>
              <Field
                name={`quality-${state}`}
                invalid={state === "invalid" || undefined}
                disabled={state === "disabled"}
              >
                <FieldLabel>Quality</FieldLabel>
                <Rating defaultValue={state === "invalid" ? null : 3} />
                {/* A disabled Field dims its description below 4.5:1. */}
                {state === "disabled" ? null : (
                  <FieldDescription>How did it hold up?</FieldDescription>
                )}
                <FieldError>Choose a score.</FieldError>
              </Field>
            </Case>
          ))}
        </Pattern>
      </Demo>
    </>
  )
}
