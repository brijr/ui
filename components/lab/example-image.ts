/**
 * Example art for lab pages: public-domain paintings from the Art folder in
 * Shape, resized into public/lab/art. Lab pages use only these.
 */
export const art = {
  dusk: {
    src: "/lab/art/dusk.jpg",
    alt: "A painted sunset over a calm sea, the sky orange above the horizon",
    width: 1600,
    height: 1086,
  },
  lake: {
    src: "/lab/art/lake.jpg",
    alt: "A painted mountain lake in hazy blue and gold light",
    width: 1600,
    height: 1018,
  },
  thistle: {
    src: "/lab/art/thistle.jpg",
    alt: "A painting of a small bird in flight above a thistle in tall grass",
    width: 800,
    height: 1220,
  },
  hudson: {
    src: "/lab/art/hudson.jpg",
    alt: "A painted river valley between green hills in morning haze",
    width: 1280,
    height: 720,
  },
  ice: {
    src: "/lab/art/ice.jpg",
    alt: "A painted sailing ship among icebergs on a still sea",
    width: 1440,
    height: 960,
  },
  /** Narrow strips for extreme shapes. */
  marshStrip: { src: "/lab/art/marsh-strip.jpg", width: 4000, height: 200 },
  alleyStrip: { src: "/lab/art/alley-strip.jpg", width: 200, height: 4000 },
  /** Square details for avatars. */
  avatars: {
    bird: "/lab/art/avatar-bird.jpg",
    tower: "/lab/art/avatar-tower.jpg",
    sun: "/lab/art/avatar-sun.jpg",
    walkers: "/lab/art/avatar-walkers.jpg",
  },
  /** A light and a dark painting of the same shape, for ThemedImage. */
  themed: {
    light: "/lab/art/sky-light.jpg",
    dark: "/lab/art/valley-dark.jpg",
    alt: "A painted landscape: a pale sky over a plain, or a valley under storm clouds at night",
    width: 1200,
    height: 800,
  },
  themedSmall: {
    light: "/lab/art/haze-light.jpg",
    dark: "/lab/art/forest-dark.jpg",
    alt: "A painted sunset over water, or fir trees at dusk",
    width: 256,
    height: 256,
  },
  /** A slow pan across a painted cumulus cloud. */
  clouds: {
    webm: "/lab/art/clouds.webm",
    mp4: "/lab/art/clouds.mp4",
    poster: "/lab/art/clouds-poster.jpg",
  },
} as const
