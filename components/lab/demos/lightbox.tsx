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
  fill = false,
  small = image.src.replace(".jpg", "-small.webp"),
}: {
  image: Art
  caption?: string
  thumb?: string
  /** For a `w-full` thumbnail: the button takes the width before it loads. */
  fill?: boolean
  /** The thumbnail's file, when it has a smaller copy. */
  small?: string
}) {
  // Reserve the thumbnail's rounded pixel ratio before it decodes. Using the
  // original's dimensions here can move the following rows by a pixel.
  const width = 540
  const height = Math.round((width * image.height) / image.width)
  return (
    <Lightbox>
      <LightboxTrigger className={fill ? "w-full" : undefined}>
        <img
          src={small}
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
        note="Each thumbnail opens its own view. Their size is set before they load, so nothing shifts."
        preview="wide"
      >
        <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {[art.dusk, art.ice, art.lake, art.hudson].map((image) => (
            <Picture
              key={image.src}
              image={image}
              thumb="aspect-4/3 w-full"
              fill
            />
          ))}
        </div>
      </Demo>
      <Demo
        title="Images"
        note="Press a thumbnail. Escape, the close button, or a press anywhere around the image closes it, and focus goes back to the thumbnail."
      >
        <Case label="landscape" className="self-end">
          <Picture image={art.dusk} />
        </Case>
        <Case label="portrait" className="self-end">
          <Picture image={art.thistle} thumb="w-35" />
        </Case>
        <Case label="caption" className="self-end">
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
          <Case label="wraps" className="self-end">
            <Picture
              image={art.lake}
              caption="A mountain lake in hazy blue and gold light. The far shore dissolves into the sky, and the water holds the same yellow as the clouds above it."
            />
          </Case>
          <Case label="file name" className="self-end">
            <Picture
              image={art.hudson}
              caption="IMG_20250914_183022_HDR_portrait_edited_edited.HEIC"
            />
          </Case>
        </Pattern>
        <Pattern
          title="Panorama"
          note="A thumbnail thinner than 44px is cropped to 44px, so it can be seen and pressed. The view shows the whole image."
        >
          <Case label="4000 × 200">
            <Picture
              image={{
                ...art.marshStrip,
                alt: "A panorama of a salt marsh at low tide, reeds and still channels under a pale sky",
              }}
              small={art.marshStrip.src}
            />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
