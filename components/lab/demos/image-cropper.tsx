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

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const photo = art.ice.src
const panorama = art.marshStrip.src
const tall = art.alleyStrip.src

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
  fallback,
}: {
  label: string
  aspectRatio?: number
  disabled?: boolean
  src?: string
  imageAspectRatio?: number
  fallback?: React.ReactNode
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
      <ImageCropperViewport fallback={fallback}>
        <ImageCropperImage alt={art.ice.alt} />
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
        title="Example"
        anchor="box"
        note="Drag the selection or a handle. Tab to the selection and use the arrow keys, with Shift to move further; R rotates. The grid shows while you drag."
        preview="wide"
      >
        <div className="w-full max-w-md">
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
        </div>
      </Demo>
      <Demo
        title="Frame"
        layout="compare"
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
              <ImageCropperImage alt={art.ice.alt} />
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
              <ImageCropperImage alt={art.ice.alt} />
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
      <Demo title="Patterns" layout="patterns">
        <Pattern title="States">
          <Case label="disabled" className="w-full max-w-xs">
            <BoxCropper label="Disabled photo" aspectRatio={1} disabled />
          </Case>
          <Case
            label="panorama · box keeps a floor"
            className="w-full max-w-xs"
          >
            <BoxCropper label="Panorama" src={panorama} imageAspectRatio={20} />
          </Case>
          <Case label="tall · box keeps a ceiling" className="w-full max-w-xs">
            <BoxCropper
              label="Tall photo"
              src={tall}
              imageAspectRatio={1 / 20}
            />
          </Case>
          <Case label="error · image failed" className="w-full max-w-xs">
            <BoxCropper label="Broken photo" src="data:image/png;base64,AAAA" />
          </Case>
          <Case label="error · own fallback" className="w-full max-w-xs">
            <BoxCropper
              label="Removed photo"
              src="data:image/png;base64,AAAA"
              fallback="This photo was removed. Pick another."
            />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
