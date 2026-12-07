"use client"

import * as React from "react"

import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
  type ImageCrop,
} from "@/components/ui/image-cropper"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import { Case, Demo } from "../demo"

// Drawn here, so the page loads no image from another site.
const photo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a4a"/><stop offset=".55" stop-color="#f08a4b"/><stop offset="1" stop-color="#fcd9a8"/></linearGradient></defs><rect width="960" height="640" fill="url(#s)"/><circle cx="640" cy="330" r="70" fill="#fff4e0"/><path d="M0 400 150 260l120 110 150-170 160 150 110-80 120 70 150-90v390H0z" fill="#8a4b3c"/><path d="M0 470l190-90 150 80 190-100 230 100 200-60v240H0z" fill="#5a2f2c"/><path d="M0 560q240-50 480-15t480-10v105H0z" fill="#2b1a1d"/></svg>`
)}`

function strip(width: number, height: number) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="s" x2="1" y2="1"><stop offset="0" stop-color="#3b2a4a"/><stop offset="1" stop-color="#f08a4b"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#s)"/></svg>`
  )}`
}

const panorama = strip(4000, 200)
const tall = strip(200, 4000)

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

const ratios = [
  { value: "free", label: "Free", ratio: undefined },
  { value: "square", label: "Square", ratio: 1 },
  { value: "wide", label: "16:9", ratio: 16 / 9 },
] as const

type Ratio = (typeof ratios)[number]["value"]

function BoxCropper({
  label,
  aspectRatio,
  disabled,
  src = photo,
  imageAspectRatio = src === photo ? 3 / 2 : undefined,
}: {
  label: string
  aspectRatio?: number
  disabled?: boolean
  src?: string
  imageAspectRatio?: number
}) {
  return (
    <ImageCropper
      aria-label={label}
      src={src}
      imageAspectRatio={imageAspectRatio}
      aspectRatio={aspectRatio}
      minWidth={64}
      minHeight={64}
      disabled={disabled}
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Hills at sunset" />
        <ImageCropperSelection>
          <ImageCropperGrid />
        </ImageCropperSelection>
        {handles.map((position) => (
          <ImageCropperHandle key={position} position={position} />
        ))}
      </ImageCropperViewport>
      <div className="flex gap-2">
        <ImageCropperRotate />
        <ImageCropperFlip />
        <ImageCropperFlip direction="vertical" />
      </div>
    </ImageCropper>
  )
}

export default function ImageCropperDemo() {
  const [ratio, setRatio] = React.useState<Ratio>("free")
  const [crop, setCrop] = React.useState<ImageCrop>()

  return (
    <>
      <Demo
        title="Box"
        layout="stack"
        note="Drag the selection or a handle. Tab to the selection and use the arrow keys, with Shift to move further; R rotates. The grid shows while you drag."
      >
        <Case
          label="aspectRatio · 8 handles · grid"
          className="w-full max-w-md"
        >
          <div className="flex w-full flex-col gap-3">
            <SegmentedControl<Ratio>
              aria-label="Aspect ratio"
              size="sm"
              value={ratio}
              onValueChange={(next) => next && setRatio(next)}
            >
              {ratios.map((item) => (
                <SegmentedControlItem key={item.value} value={item.value}>
                  {item.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <BoxCropper
              label="Cover photo"
              aspectRatio={ratios.find((item) => item.value === ratio)?.ratio}
            />
          </div>
        </Case>
      </Demo>

      <Demo
        title="Frame"
        layout="stack"
        note="The selection stays put. Drag to pan, and zoom with the wheel, a pinch, the slider, or Plus and Minus."
      >
        <Case
          label='mode="frame" · shape="circle" · zoom'
          className="w-full max-w-sm"
        >
          <ImageCropper
            aria-label="Profile photo"
            src={photo}
            imageAspectRatio={3 / 2}
            mode="frame"
            aspectRatio={1}
            shape="circle"
            maxZoom={4}
            crop={crop}
            onCropChange={setCrop}
          >
            <ImageCropperViewport>
              <ImageCropperImage alt="Hills at sunset" />
              <ImageCropperSelection />
            </ImageCropperViewport>
            <div className="flex items-center gap-3">
              <ImageCropperZoom />
              <ImageCropperRotate />
            </div>
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              {crop
                ? `${Math.round(crop.width)} × ${Math.round(crop.height)} at ${Math.round(crop.x)}, ${Math.round(crop.y)}`
                : "Loading"}
            </p>
          </ImageCropper>
        </Case>
        <Case
          label='mode="frame" · rectangle · text buttons'
          className="w-full max-w-sm"
        >
          <ImageCropper
            aria-label="Banner"
            src={photo}
            imageAspectRatio={3 / 2}
            mode="frame"
            aspectRatio={3}
            maxZoom={3}
          >
            <ImageCropperViewport>
              <ImageCropperImage alt="Hills at sunset" />
              <ImageCropperSelection />
            </ImageCropperViewport>
            <ImageCropperZoom aria-label="Zoom" />
            <div className="flex gap-2">
              <ImageCropperRotate size="sm">Rotate</ImageCropperRotate>
              <ImageCropperFlip size="sm" variant="ghost">
                Flip
              </ImageCropperFlip>
            </div>
          </ImageCropper>
        </Case>
      </Demo>

      <Demo title="States">
        <Case label="disabled" className="w-full max-w-xs">
          <BoxCropper label="Disabled photo" aspectRatio={1} disabled />
        </Case>
        <Case label="panorama · box keeps a floor" className="w-full max-w-xs">
          <BoxCropper label="Panorama" src={panorama} imageAspectRatio={20} />
        </Case>
        <Case label="tall · box keeps a ceiling" className="w-full max-w-xs">
          <BoxCropper label="Tall photo" src={tall} imageAspectRatio={1 / 20} />
        </Case>
        <Case label="error · image failed" className="w-full max-w-xs">
          <BoxCropper label="Broken photo" src="data:image/png;base64,AAAA" />
        </Case>
      </Demo>
    </>
  )
}
