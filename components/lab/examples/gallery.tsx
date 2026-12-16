/* eslint-disable @next/next/no-img-element -- plain images work in any React app */
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@/components/ui/carousel"
import {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxTrigger,
} from "@/components/ui/lightbox"

type ImageFile = { src: string; width: number; height: number }

export type Painting = {
  title: string
  year: number
  alt: string
  /** The working copy in the slide. */
  small: ImageFile
  /** The larger file the lightbox opens. */
  large: ImageFile
}

const collection: Painting[] = [
  {
    title: "The Lake of Zug",
    year: 1843,
    alt: "A painted mountain lake in hazy blue and gold light, with bathers on the near shore",
    small: { src: "/lab/art/lake-small.webp", width: 540, height: 344 },
    large: { src: "/lab/art/lake.jpg", width: 1600, height: 1018 },
  },
  {
    title: "View over Hallingdal",
    year: 1844,
    alt: "A painted valley under storm clouds, seen from a rocky rise with fir trees",
    small: { src: "/lab/art/valley-dark-small.webp", width: 540, height: 360 },
    large: { src: "/lab/art/valley-dark.jpg", width: 1200, height: 800 },
  },
  {
    title: "Hudson River Scene",
    year: 1857,
    alt: "A painted river winding between steep green hills in morning haze",
    small: { src: "/lab/art/hudson-small.webp", width: 540, height: 304 },
    large: { src: "/lab/art/hudson.jpg", width: 1280, height: 720 },
  },
  {
    title: "Sunset on the Sea",
    year: 1872,
    alt: "A painted sunset over a calm sea, the sky orange above the horizon",
    small: { src: "/lab/art/dusk-small.webp", width: 540, height: 367 },
    large: { src: "/lab/art/dusk.jpg", width: 1600, height: 1086 },
  },
]

export default function Gallery({
  paintings = collection,
}: {
  paintings?: Painting[]
}) {
  return (
    <div className="rounded-xl border bg-card p-5 text-card-foreground">
      <Carousel aria-label="Paintings">
        <CarouselViewport>
          <CarouselContent>
            {paintings.map((painting) => (
              <CarouselItem key={painting.large.src}>
                <figure className="flex flex-col gap-2">
                  <Lightbox>
                    <LightboxTrigger className="w-full">
                      {/* Every slide keeps a 3:2 frame while its image loads.
                          As a picture, it dims on hover like a bare image. */}
                      <AspectRatio ratio={3 / 2} render={<picture />}>
                        <img
                          src={painting.small.src}
                          alt={painting.alt}
                          width={painting.small.width}
                          height={painting.small.height}
                          className="absolute inset-0 size-full object-cover"
                        />
                      </AspectRatio>
                    </LightboxTrigger>
                    <LightboxContent title={painting.alt}>
                      {/* Lazy, so the page doesn’t fetch every large file up front. */}
                      <img
                        loading="lazy"
                        src={painting.large.src}
                        alt={painting.alt}
                        width={painting.large.width}
                        height={painting.large.height}
                      />
                      <LightboxCaption>
                        {painting.title}, {painting.year}
                      </LightboxCaption>
                    </LightboxContent>
                  </Lightbox>
                  <figcaption className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0">{painting.title}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {painting.year}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <div className="flex items-center justify-between gap-4">
          <CarouselIndicatorGroup aria-label="Choose a painting">
            {paintings.map((painting, index) => (
              <CarouselIndicator
                key={painting.large.src}
                page={index + 1}
                aria-label={painting.title}
              />
            ))}
          </CarouselIndicatorGroup>
          <div className="flex gap-2 pointer-coarse:gap-3">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  )
}
