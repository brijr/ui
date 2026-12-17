"use client"

import * as React from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { ThemedImage } from "@/components/ui/themed-image"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const scene = art.themed

const detail = art.themedSmall

/** A fresh URL each time, so the image always arrives late. */
function LateImage() {
  const [load, setLoad] = React.useState(1)

  return (
    <div className="flex flex-col items-start gap-3">
      <ThemedImage
        key={load}
        {...scene}
        light={`${scene.light}?load=${load}`}
        dark={`${scene.dark}?load=${load}`}
        className="h-auto w-64"
      />
      <Button size="sm" variant="outline" onClick={() => setLoad((n) => n + 1)}>
        Load again
      </Button>
    </div>
  )
}

export default function ThemedImageDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-64">
          <ThemedImage {...scene} className="h-auto w-full" />
        </div>
      </Demo>
      <Demo
        title="No outline"
        note="For a logo or anything with its own edge: no outline or rounding."
      >
        <Case label="outline={false} · size-16" className="self-end">
          <ThemedImage {...detail} outline={false} className="size-16" />
        </Case>
        <Case label="outline={false} · size-8" className="self-end">
          <ThemedImage {...detail} outline={false} className="size-8" />
        </Case>
      </Demo>
      <Demo
        title="Box of another shape"
        note="A photo fills the box and a logo fits inside it, so neither stretches. Pass object-cover or object-contain to choose."
      >
        <Case label="aspect-square w-32 · fills" className="self-end">
          <ThemedImage {...scene} className="aspect-square w-32" />
        </Case>
        <Case label="outline={false} · h-16 w-40 · fits" className="self-end">
          {/* The tint shows the box the logo fits inside. */}
          <div className="bg-muted">
            <ThemedImage {...detail} outline={false} className="h-16 w-40" />
          </div>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Photo"
          note="Switch the theme: the other image downloads then, and fades in. Until then it isn’t fetched at all."
        >
          <Case label='loading="eager" · both download' className="w-64">
            <ThemedImage {...scene} loading="eager" className="h-auto w-full" />
          </Case>
          <Case label="arrives late · fades in">
            <LateImage />
          </Case>
        </Pattern>
        <Pattern title="Render" note="Drawn with next/image through render.">
          <Case label="render={next/image}" className="w-64">
            <ThemedImage
              {...scene}
              className="h-auto w-full"
              render={(props) => (
                <Image {...props} src={props.src} alt={props.alt} unoptimized />
              )}
            />
          </Case>
        </Pattern>
        <Pattern
          title="One image"
          note="Leave dark out, or empty as a CMS sends it, and the light image shows in both themes."
        >
          <Case label="no dark" className="w-64">
            <ThemedImage
              light={scene.light}
              alt="A painted landscape: a pale sky over a plain"
              width={scene.width}
              height={scene.height}
              className="h-auto w-full"
            />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
