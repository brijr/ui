import Image from "next/image"

import { AspectRatio } from "@/components/ui/aspect-ratio"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const ratios = [
  { label: "16 / 9", value: 16 / 9 },
  { label: "4 / 3", value: 4 / 3 },
  { label: "1 / 1", value: 1 },
  { label: "21 / 9", value: 21 / 9 },
]

function Block({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center rounded-lg border bg-muted font-mono text-xs text-muted-foreground">
      {label}
    </div>
  )
}

function Photo() {
  return (
    <Image
      src={art.lake.src}
      alt={art.lake.alt}
      fill
      unoptimized
      loading="eager"
      className="rounded-lg object-cover"
    />
  )
}

export default function AspectRatioDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full max-w-lg">
          <AspectRatio ratio={16 / 9}>
            <Photo />
          </AspectRatio>
        </div>
      </Demo>
      <Demo
        title="Ratios · image"
        note="next/image with fill and object-cover inside the ratio box."
      >
        {ratios.map((ratio) => (
          <Case
            key={ratio.label}
            label={`ratio={${ratio.label}}`}
            className="w-64"
          >
            <AspectRatio ratio={ratio.value}>
              <Photo />
            </AspectRatio>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Ratios · block" note="Each specimen is w-64.">
          {ratios.map((ratio) => (
            <Case
              key={ratio.label}
              label={`ratio={${ratio.label}}`}
              className="w-64"
            >
              <AspectRatio ratio={ratio.value}>
                <Block label={ratio.label} />
              </AspectRatio>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Widths"
          note="16 / 9 at w-40 and w-80; 21 / 9 at full width."
        >
          <Case label="w-40" className="w-40">
            <AspectRatio ratio={16 / 9}>
              <Photo />
            </AspectRatio>
          </Case>
          <Case label="w-80" className="w-80">
            <AspectRatio ratio={16 / 9}>
              <Photo />
            </AspectRatio>
          </Case>
          <Case label="w-full · 21 / 9" className="w-full">
            <AspectRatio ratio={21 / 9}>
              <Photo />
            </AspectRatio>
          </Case>
        </Pattern>
        <Pattern title="Portrait" note="Ratios below 1.">
          <Case label="ratio={3 / 4}" className="w-40">
            <AspectRatio ratio={3 / 4}>
              <Photo />
            </AspectRatio>
          </Case>
          <Case label="ratio={9 / 16}" className="w-32">
            <AspectRatio ratio={9 / 16}>
              <Block label="9 / 16" />
            </AspectRatio>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
