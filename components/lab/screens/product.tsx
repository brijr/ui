"use client"

import * as React from "react"
import { DownloadIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { Slider, SliderValue } from "@/components/ui/slider"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

const prints = [
  {
    name: "Dusk",
    file: "dusk.jpg",
    title: "A second sunset",
    alt: "A setting sun over the sea",
  },
  {
    name: "Lake",
    file: "lake.jpg",
    title: "First light on the lake",
    alt: "A blue mountain lake",
  },
  {
    name: "Sea",
    file: "ice.jpg",
    title: "Passage through the ice",
    alt: "A ship passing an iceberg",
  },
]

const width = 1800
const height = 1200

const defaults = { strips: 18, shift: 65 }

// The mark and the print sample the same wave at each cut.
function wave(i: number, strips: number, shift: number) {
  return (Math.sin((2 * Math.PI * i) / (strips - 1)) * shift) / 100
}

// Crop once for the maximum travel, so the image never zooms as the horizon moves.
function pullPrint(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  strips: number,
  shift: number
) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const travel = height / 5
  const scale = Math.max(
    width / image.naturalWidth,
    (height + 2 * travel) / image.naturalHeight
  )
  const left = (image.naturalWidth - width / scale) / 2
  const top = (image.naturalHeight - height / scale) / 2

  for (let i = 0; i < strips; i++) {
    const x = Math.round((i * width) / strips)
    const w = Math.round(((i + 1) * width) / strips) - x
    const offset = wave(i, strips, shift) * travel
    ctx.drawImage(
      image,
      left + x / scale,
      top + offset / scale,
      w / scale,
      height / scale,
      x,
      0,
      w,
      height
    )
  }
}

export default function Product() {
  const [error, setError] = React.useState("")
  const [choice, setChoice] = React.useState("Dusk")
  const [drafts, setDrafts] = React.useState(() =>
    prints.map(({ title }) => ({ title, ...defaults }))
  )
  const index = prints.findIndex((item) => item.name === choice)
  const print = prints[index]
  const draft = drafts[index]
  const { title, strips, shift } = draft
  const caption = title.trim() || "Untitled"
  const filename = `horizon-${print.file}`
  const card = `# ${caption}\n\n![${print.alt}](${filename})\n\nSource: ${print.file}\nStrips: ${strips}\nShift: ${shift}%\n`
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const [source, setSource] = React.useState<{
    file: string
    image?: HTMLImageElement
  }>()
  const ready = source?.file === print.file

  React.useEffect(() => {
    const image = new Image()
    const file = print.file
    image.onload = () => setSource({ file, image })
    image.onerror = () => setSource({ file })
    image.src = `/lab/art/${file}`
    return () => {
      image.onload = image.onerror = null
    }
  }, [print.file])

  React.useLayoutEffect(() => {
    if (canvas.current && ready && source.image)
      pullPrint(canvas.current, source.image, strips, shift)
  }, [ready, source, strips, shift])

  function edit(patch: Partial<typeof draft>) {
    setDrafts((items) =>
      items.map((item, i) => (i === index ? { ...item, ...patch } : item))
    )
  }

  async function saveImage() {
    const sheet = canvas.current
    if (!sheet) return
    setError("")
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        sheet.toBlob(resolve, "image/jpeg", 0.95)
      )
      if (!blob) throw new Error("Empty print")
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = filename
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    } catch {
      setError(`Couldn’t save ${filename}. Try again or choose another plate.`)
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-12 items-start gap-x-2 gap-y-8 px-4 py-8 sm:gap-x-6 sm:gap-y-12 sm:px-6 sm:py-12">
      <header className="col-span-full grid grid-cols-subgrid items-end gap-y-3">
        <h1 className="col-span-full flex items-center gap-3 text-3xl tracking-tighter sm:text-4xl md:col-span-7 lg:col-span-8">
          <svg
            viewBox="0 0 36 30"
            className="w-10 shrink-0 fill-current"
            aria-hidden
          >
            {Array.from({ length: strips }, (_, i) => (
              <rect
                key={i}
                x={(36 * i) / strips}
                y={7 - 7 * wave(i, strips, shift)}
                width={30 / strips}
                height="16"
              />
            ))}
          </svg>
          Horizon Press
        </h1>
        <p className="col-span-full max-w-80 text-base text-pretty text-muted-foreground md:col-span-5 lg:col-span-4">
          Cut a painting into strips and slide them up and down to bend the
          horizon.
        </p>
      </header>
      <figure className="col-span-full flex min-w-0 flex-col gap-3 md:col-span-7 lg:col-span-8">
        <div className="relative aspect-3/2 bg-muted">
          <canvas
            ref={canvas}
            width={width}
            height={height}
            role="img"
            aria-label={`${print.alt}, ${strips} strips with ${shift}% shift`}
            className={
              ready && source.image ? "block w-full" : "invisible w-full"
            }
          />
          {ready && !source.image && (
            <p
              role="alert"
              className="absolute inset-0 grid place-items-center"
            >
              Couldn’t load {print.file}. Try another plate.
            </p>
          )}
        </div>
        <figcaption className="flex items-baseline justify-between gap-4 text-sm">
          <span className="flex min-w-0 items-baseline gap-2">
            <span className="shrink-0 text-muted-foreground tabular-nums">
              0{index + 1}
            </span>
            <span className="wrap-anywhere">{caption}</span>
          </span>
          <span
            className="shrink-0 text-muted-foreground tabular-nums"
            dir="ltr"
          >
            1800 × 1200
          </span>
        </figcaption>
      </figure>
      <section className="col-span-full flex min-w-0 flex-col gap-6 md:col-span-5 lg:col-span-4">
        <h2 className="sr-only">Make a print</h2>
        <Field name="print">
          <FieldLabel>Original plate</FieldLabel>
          <SegmentedControl
            value={choice}
            onValueChange={(value) => {
              if (value) {
                setChoice(value)
                setError("")
              }
            }}
          >
            {prints.map((item) => (
              <SegmentedControlItem key={item.name} value={item.name}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Field>
        <Field name="strips">
          <Slider
            value={strips}
            divisions={22}
            min={4}
            max={48}
            onValueChange={(strips) => edit({ strips })}
          >
            <div className="flex justify-between">
              <FieldLabel>Strips</FieldLabel>
              <SliderValue />
            </div>
          </Slider>
        </Field>
        <Field name="shift">
          <Slider
            value={shift}
            divisions={20}
            format={(value) => `${value}%`}
            min={0}
            max={100}
            onValueChange={(shift) => edit({ shift })}
          >
            <div className="flex justify-between">
              <FieldLabel>Shift</FieldLabel>
              <SliderValue />
            </div>
          </Slider>
        </Field>
        <Field name="title">
          <FieldLabel>Print title</FieldLabel>
          <Input
            value={title}
            onValueChange={(title) => edit({ title })}
            placeholder="Untitled"
            maxLength={80}
          />
        </Field>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={!ready || !source.image}
              onClick={saveImage}
              pendingAnnouncement="Preparing JPEG"
            >
              <DownloadIcon data-icon="inline-start" />
              Save image
            </Button>
            <Button
              variant="outline"
              render={
                <a
                  href={`data:text/markdown;charset=utf-8,${encodeURIComponent(card)}`}
                  download={`horizon-${choice.toLowerCase()}.md`}
                />
              }
            >
              Save note
            </Button>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    className="ms-auto"
                    size="icon"
                    aria-label="Reset strips and shift"
                    disabled={
                      strips === defaults.strips && shift === defaults.shift
                    }
                    focusableWhenDisabled
                    onClick={() => edit(defaults)}
                  />
                }
              >
                <RotateCcwIcon />
              </TooltipTrigger>
              <TooltipContent>
                Reset to {defaults.strips} strips and {defaults.shift}% shift
              </TooltipContent>
            </Tooltip>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <p className="text-sm text-pretty text-muted-foreground">
            Keep the JPEG and Markdown note together. The note links to the
            print and records both settings.
          </p>
        </div>
      </section>
    </div>
  )
}
