/* eslint-disable @next/next/no-img-element -- plain images show the parts as any app would use them */
import {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxTrigger,
} from "@/components/ui/lightbox"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

type Art = { src: string; alt: string; width: number; height: number }

function Picture({
  image,
  caption,
  thumb = "w-60",
}: {
  image: Art
  caption?: string
  thumb?: string
}) {
  // Reserve the thumbnail's rounded pixel ratio before it decodes. Using the
  // original's dimensions here can move the following rows by a pixel.
  const width = 540
  const height = Math.round((width * image.height) / image.width)
  return (
    <Lightbox>
      <LightboxTrigger>
        <img
          src={image.src.replace(".jpg", "-small.webp")}
          alt={image.alt}
          width={width}
          height={height}
          className={thumb}
        />
      </LightboxTrigger>
      <LightboxContent title={image.alt}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        />
        {caption ? <LightboxCaption>{caption}</LightboxCaption> : null}
      </LightboxContent>
    </Lightbox>
  )
}

export default function LightboxDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="in-a-row"
        note="Each thumbnail opens its own view. Thumbnails keep their size from width and height, so nothing shifts as they load."
        preview="wide"
      >
        <div className="flex flex-wrap gap-3">
          {[art.dusk, art.ice, art.lake, art.hudson].map((image) => (
            <Picture key={image.src} image={image} thumb="w-40" />
          ))}
        </div>
      </Demo>
      <Demo
        title="Images"
        note="Press a thumbnail. Escape, the close button, or a press anywhere around the image closes it, and focus goes back to the thumbnail."
      >
        <Case label="landscape">
          <Picture image={art.dusk} />
        </Case>
        <Case label="portrait">
          <Picture image={art.thistle} thumb="w-35" />
        </Case>
        <Case label="caption">
          <Picture
            image={art.ice}
            caption="A sailing ship among icebergs, oil on canvas."
          />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Long caption"
          note="The caption keeps a readable line under the image."
        >
          <Case label="wraps">
            <Picture
              image={art.lake}
              caption="A mountain lake in hazy blue and gold light. The far shore dissolves into the sky, and the water holds the same yellow as the clouds above it."
            />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
