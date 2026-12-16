"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

type ThemedImageProps = Omit<
  PartProps<"img">,
  "className" | "src" | "srcSet" | "alt" | "width" | "height" | "ref"
> & {
  /** The image for a light page. */
  light: string
  /** The image for a page inside `.dark`. Without one, the light image shows there too. */
  dark?: string
  alt: string
  width: number | `${number}`
  height: number | `${number}`
  className?: string
  /** The faint edge and rounding a photo gets. Turn it off for a logo. */
  outline?: boolean
}

/**
 * Two images, one for each theme, that follow the kit's `.dark` class rather
 * than the system setting. The other one is `display: none`, so screen readers
 * hear only the one on screen. `className` and other props go to both. Pass
 * `render` to draw them with another image component, like next/image.
 *
 * `loading` is lazy by default. Browsers never fetch a lazy image that is
 * `display: none`, so only the visible one downloads, and the other loads when
 * the theme changes. Above the fold, lazy waits for layout and can delay the
 * largest paint: pass `loading="eager"` there, and accept that both download.
 */
function ThemedImage({
  light,
  dark,
  outline = true,
  ...props
}: ThemedImageProps) {
  return (
    <>
      <ThemedImageVariant
        scheme="light"
        src={light}
        outline={outline}
        {...props}
      />
      <ThemedImageVariant
        scheme="dark"
        // A CMS leaves an optional field empty rather than out.
        src={dark || light}
        outline={outline}
        {...props}
      />
    </>
  )
}

/**
 * An image that isn't ready when it mounts, like one fetched after a theme
 * change, fades in when it arrives. One that is ready, like a cached image on
 * page load, shows at once.
 */
function ThemedImageVariant({
  scheme,
  src,
  outline,
  className,
  loading = "lazy",
  onLoad,
  onError,
  render,
  ...props
}: Omit<ThemedImageProps, "light" | "dark"> & {
  scheme: "light" | "dark"
  src: string
}) {
  const [status, setStatus] = React.useState<"ready" | "loading" | "loaded">(
    "ready"
  )
  const catchLate = React.useCallback((image: HTMLImageElement | null) => {
    if (image && !image.complete) setStatus("loading")
  }, [])
  const arrive = () =>
    setStatus((current) => (current === "ready" ? current : "loaded"))

  return renderElement(
    "img",
    {
      "data-slot": "themed-image",
      "data-scheme": scheme,
      "data-outline": outline || undefined,
      "data-fade": status !== "ready" || undefined,
      "data-loading": status === "loading" || undefined,
      ref: catchLate,
      // An empty src would fetch the page again; none shows the alt text.
      src: src || undefined,
      loading,
      onLoad: (event: React.SyntheticEvent<HTMLImageElement>) => {
        arrive()
        onLoad?.(event)
      },
      onError: (event: React.SyntheticEvent<HTMLImageElement>) => {
        arrive()
        onError?.(event)
      },
      className: cn(
        "data-fade:transition-opacity data-fade:duration-(--duration-overlay) data-fade:ease-(--easing-enter) data-loading:opacity-0 data-outline:rounded-lg data-outline:outline-1 data-outline:-outline-offset-1 data-outline:outline-black/10 dark:data-outline:outline-white/10",
        // In a box of another shape a photo fills it and a logo fits inside,
        // never stretched. `className` can choose otherwise.
        outline ? "object-cover" : "object-contain",
        scheme === "light" ? "dark:hidden" : "not-dark:hidden",
        className
      ),
      ...props,
    },
    render
  )
}

export { ThemedImage }
