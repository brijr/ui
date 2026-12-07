"use client"

import * as React from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { ThemedImage } from "@/components/ui/themed-image"

import { Case, Demo } from "../demo"

const scene = {
  light: "/lab/scene-light.svg",
  dark: "/lab/scene-dark.svg",
  alt: "Green hills under the sky",
  width: 640,
  height: 400,
}

const mark = {
  light: "/lab/mark-light.svg",
  dark: "/lab/mark-dark.svg",
  alt: "Acme",
  width: 120,
  height: 40,
}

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
      <Demo
        title="Photo"
        note="Switch the theme: the other image downloads then, and fades in. Until then it isn't fetched at all."
      >
        <Case label="outline · lazy" className="w-64">
          <ThemedImage {...scene} className="h-auto w-full" />
        </Case>
        <Case label='loading="eager" · both download' className="w-64">
          <ThemedImage {...scene} loading="eager" className="h-auto w-full" />
        </Case>
        <Case label="arrives late · fades in">
          <LateImage />
        </Case>
      </Demo>

      <Demo title="Logo" note="No outline or rounding.">
        <Case label="outline={false}">
          <ThemedImage {...mark} outline={false} />
        </Case>
        <Case label="outline={false} · h-6">
          <ThemedImage {...mark} outline={false} className="h-6 w-auto" />
        </Case>
      </Demo>

      <Demo title="Render" note="Drawn with next/image through render.">
        <Case label="render={next/image}" className="w-64">
          <ThemedImage
            {...scene}
            className="h-auto w-full"
            render={(props) => (
              <Image {...props} src={props.src} alt={props.alt} unoptimized />
            )}
          />
        </Case>
      </Demo>
    </>
  )
}
