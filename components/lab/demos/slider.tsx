"use client"

import * as React from "react"
import Image from "next/image"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Slider, SliderValue } from "@/components/ui/slider"

import { Case, Demo, Pattern } from "../demo"

const values = [0, 40, 100] as const

export default function SliderDemo() {
  const [opacity, setOpacity] = React.useState(0.65)
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full max-w-sm">
          <div className="flex w-full flex-col gap-1.5">
            <div
              aria-hidden
              className="relative mb-2 aspect-video overflow-hidden rounded-lg bg-muted"
            >
              <div
                className="absolute inset-0 opacity-(--layer-opacity)"
                style={{ "--layer-opacity": opacity } as React.CSSProperties}
              >
                <Image
                  fill
                  unoptimized
                  src="/lab/art/lake-small.webp"
                  alt=""
                  className="object-cover"
                />
              </div>
            </div>
            <Slider<number>
              id="slider-demo-opacity"
              value={opacity}
              onValueChange={setOpacity}
              min={0}
              max={1}
              step={0.05}
              format={{ style: "percent" }}
              aria-describedby="slider-demo-opacity-hint"
            >
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="slider-demo-opacity">Opacity</Label>
                <SliderValue />
              </div>
            </Slider>
            <p
              id="slider-demo-opacity-hint"
              className="text-sm text-muted-foreground"
            >
              Adjust the landscape layer.
            </p>
          </div>
        </div>
      </Demo>
      <Demo
        title="Values"
        resettable
        layout="compare"
        note="Press two places on the track in quick succession. Drag the thumb or use arrow keys for direct movement."
      >
        {values.map((value) => (
          <Case
            key={value}
            label={`value ${value}`}
            className="w-full max-w-sm"
          >
            <Slider defaultValue={value} aria-label={`Value ${value}`} />
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Ruler"
          note="Divisions draw equal intervals. Step controls where the thumb can stop."
          layout="stack"
        >
          <Case label="20 divisions · 1% steps" className="w-full max-w-sm">
            <Slider
              defaultValue={65}
              divisions={20}
              format={(value) => `${value}%`}
              aria-label="Shift"
            >
              <div className="flex justify-between text-sm">
                <span>Shift</span>
                <SliderValue />
              </div>
            </Slider>
          </Case>
          <Case label="range · edge alignment" className="w-full max-w-sm">
            <Slider
              defaultValue={[0, 100]}
              divisions={10}
              thumbAlignment="edge"
              aria-label="Trim"
              thumbLabels={["In", "Out"]}
            />
          </Case>
          <Case label="vertical · 8 divisions" className="h-44">
            <Slider
              orientation="vertical"
              defaultValue={50}
              divisions={8}
              aria-label="Level"
            />
          </Case>
          <Case label="disabled · 4 divisions" className="w-full max-w-sm">
            <Slider
              disabled
              defaultValue={75}
              divisions={4}
              aria-label="Locked value"
            />
          </Case>
        </Pattern>
        <Pattern title="States" layout="stack">
          <Case label="disabled" className="w-full max-w-sm">
            <Slider defaultValue={40} aria-label="Disabled" disabled />
          </Case>
          <Case label="disabled · range" className="w-full max-w-sm">
            <Slider
              defaultValue={[20, 70]}
              aria-label="Disabled range"
              thumbLabels={["Minimum", "Maximum"]}
              disabled
            />
          </Case>
          <Case label="readOnly" className="w-full max-w-sm">
            <Slider defaultValue={60} aria-label="Read only" readOnly />
          </Case>
          <Case label="required" className="w-full max-w-sm">
            <Slider defaultValue={30} aria-label="Required" required />
          </Case>
          <Case label="aria-invalid" className="w-full max-w-sm">
            <Slider defaultValue={70} aria-label="Invalid" aria-invalid />
          </Case>
          <Case label="aria-invalid · range" className="w-full max-w-sm">
            <Slider
              defaultValue={[20, 70]}
              aria-label="Invalid range"
              thumbLabels={["Minimum", "Maximum"]}
              aria-invalid
            />
          </Case>
        </Pattern>
        <Pattern title="Multiple thumbs" layout="stack">
          <Case label="range · 2 thumbs" className="w-full max-w-sm">
            <Slider
              defaultValue={[20, 80]}
              aria-label="Price"
              thumbLabels={["Minimum price", "Maximum price"]}
            />
          </Case>
          <Case label="3 thumbs · step 10" className="w-full max-w-sm">
            <Slider
              defaultValue={[10, 20, 70]}
              step={10}
              aria-label="Alert thresholds"
              thumbLabels={["Low", "Medium", "High"]}
            />
          </Case>
          <Case label="range · touching" className="w-full max-w-sm">
            <Slider
              defaultValue={[50, 50]}
              aria-label="Window"
              thumbLabels={["Start", "End"]}
            />
          </Case>
          <Case label="minStepsBetweenThumbs 10" className="w-full max-w-sm">
            <Slider
              defaultValue={[30, 60]}
              minStepsBetweenThumbs={10}
              aria-label="Spaced range"
              thumbLabels={["Start", "End"]}
            />
          </Case>
        </Pattern>
        <Pattern title="Vertical">
          <Case label="vertical" className="h-48">
            <Slider
              orientation="vertical"
              defaultValue={60}
              aria-label="Vertical"
            />
          </Case>
          <Case label="vertical · range" className="h-48">
            <Slider
              orientation="vertical"
              defaultValue={[25, 75]}
              aria-label="Vertical range"
              thumbLabels={["Low", "High"]}
            />
          </Case>
          <Case label="vertical · disabled" className="h-48">
            <Slider
              orientation="vertical"
              defaultValue={40}
              aria-label="Vertical disabled"
              disabled
            />
          </Case>
          <Case label="vertical · equalizer">
            <div className="flex h-40 gap-4 pointer-coarse:max-sm:gap-0">
              {[30, 55, 80, 65, 45, 20].map((value, index) => (
                <Slider
                  key={index}
                  orientation="vertical"
                  defaultValue={value}
                  aria-label={`Band ${index + 1}`}
                />
              ))}
            </div>
          </Case>
        </Pattern>
        <Pattern title="With label" layout="stack">
          <Case label="Label · SliderValue" className="w-full max-w-sm">
            <Slider id="slider-demo-volume" defaultValue={75}>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="slider-demo-volume">Volume</Label>
                <SliderValue />
              </div>
            </Slider>
          </Case>
          <Case label="range · SliderValue" className="w-full max-w-sm">
            <Slider
              defaultValue={[200, 800]}
              min={0}
              max={1000}
              step={50}
              format={{
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }}
              aria-labelledby="slider-demo-price-label"
              thumbLabels={["Minimum price", "Maximum price"]}
            >
              <div className="flex items-center justify-between gap-4">
                <span id="slider-demo-price-label" className="text-sm">
                  Price
                </span>
                <SliderValue />
              </div>
            </Slider>
          </Case>

          <Case label="Field · description" className="w-full max-w-sm">
            <Field id="slider-demo-field" className="w-full">
              <Slider defaultValue={40}>
                <div className="flex items-center justify-between gap-4">
                  <FieldLabel>Volume</FieldLabel>
                  <SliderValue />
                </div>
              </Slider>
              <FieldDescription>How loud notifications play.</FieldDescription>
            </Field>
          </Case>
          <Case label="Field invalid · error" className="w-full max-w-sm">
            <Field id="slider-demo-field-invalid" invalid className="w-full">
              <Slider defaultValue={80}>
                <div className="flex items-center justify-between gap-4">
                  <FieldLabel>Volume</FieldLabel>
                  <SliderValue />
                </div>
              </Slider>
              <FieldError match>Keep it under 30 after 10pm.</FieldError>
            </Field>
          </Case>
          <Case
            label="disabled · Label · SliderValue"
            className="w-full max-w-sm"
          >
            <Slider id="slider-demo-locked" defaultValue={30} disabled>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="slider-demo-locked">Bitrate</Label>
                <SliderValue />
              </div>
            </Slider>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="narrow" className="w-24">
            <Slider defaultValue={50} aria-label="Narrow" />
          </Case>
          <Case label="step 25 · max 100" className="w-48">
            <Slider defaultValue={75} step={25} aria-label="Quarter steps" />
          </Case>
          <Case label="full width" className="w-full">
            <Slider
              defaultValue={[10, 90]}
              aria-label="Full width range"
              thumbLabels={["Start", "End"]}
            />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
