"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import { PauseIcon, PlayIcon } from "lucide-react"
import { cn } from "cn"

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

type VideoContextValue = { playing: boolean; toggle: () => void }

const VideoContext = React.createContext<VideoContextValue | null>(null)

/**
 * A `<video>` in a box that keeps its shape before the file loads: `ratio`, or
 * `width` and `height`, set the shape (16 / 9 by default) and the box fills its
 * container's width. `className` and `style` go to that box; everything else
 * goes to the `<video>`, including `ref`.
 *
 * It plays inside its box on a phone too, under its own control; pass
 * `playsInline={false}` to let iOS open it full screen when it starts.
 *
 * With `autoPlay` it plays muted and inline once it scrolls into view, unless
 * the visitor prefers reduced motion, where it waits on its poster for a press.
 * Any video pauses when it leaves the screen and resumes when it comes back,
 * unless the visitor paused it. `control` is the pause and play button: pass
 * `null` for a clip that doesn't move, or your own.
 */
function Video({
  className,
  style,
  ratio,
  width,
  height,
  autoPlay = false,
  muted,
  playsInline = true,
  poster,
  preload = poster ? "none" : "metadata",
  control = <VideoControl />,
  onPlay,
  onPause,
  ref,
  children,
  ...props
}: Omit<
  React.ComponentProps<"video">,
  "className" | "style" | "width" | "height"
> & {
  className?: string
  style?: React.CSSProperties
  /** Width divided by height, like `16 / 9`. Wins over `width` and `height`. */
  ratio?: number
  width?: number
  height?: number
  /** The pause and play button. Defaults to `<VideoControl />`; `null` hides it. */
  control?: React.ReactNode
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = React.useState(false)
  // Set when the clip should start on its first view, and when it was paused
  // only because it left the screen. A visitor's pause clears both.
  const startOnView = React.useRef(false)
  const pausedOffScreen = React.useRef(false)

  React.useImperativeHandle(ref, () => videoRef.current as HTMLVideoElement)

  React.useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (autoPlay) video.muted = true
    startOnView.current =
      autoPlay && !window.matchMedia(reducedMotionQuery).matches

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!startOnView.current && !pausedOffScreen.current) return
        startOnView.current = false
        pausedOffScreen.current = false
        play(video)
      } else if (!video.paused) {
        pausedOffScreen.current = true
        video.pause()
      }
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [autoPlay])

  const toggle = React.useCallback(() => {
    const video = videoRef.current
    if (!video) return
    startOnView.current = false
    pausedOffScreen.current = false
    if (video.paused) play(video)
    else video.pause()
  }, [])

  const context = React.useMemo(() => ({ playing, toggle }), [playing, toggle])

  return (
    <VideoContext.Provider value={context}>
      <div
        data-slot="video"
        data-playing={playing || undefined}
        style={
          {
            "--video-ratio":
              shapeOf(ratio) ??
              (width && height ? shapeOf(width / height) : undefined) ??
              16 / 9,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "relative aspect-(--video-ratio) w-full rounded-lg",
          className
        )}
      >
        <video
          ref={videoRef}
          muted={autoPlay || muted}
          playsInline={autoPlay || playsInline}
          poster={poster}
          preload={preload}
          onPlay={(event) => {
            setPlaying(true)
            onPlay?.(event)
          }}
          onPause={(event) => {
            setPlaying(false)
            onPause?.(event)
          }}
          className="absolute inset-0 size-full rounded-[inherit] bg-muted object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
          {...props}
        >
          {children}
        </video>
        {control}
      </div>
    </VideoContext.Provider>
  )
}

/**
 * A ratio worked out from missing sizes, like `1920 / 0` or `0 / 0`, would
 * collapse the box to no height. Only a finite, positive one shapes it.
 */
function shapeOf(ratio: number | undefined) {
  return ratio !== undefined && Number.isFinite(ratio) && ratio > 0
    ? ratio
    : undefined
}

function play(video: HTMLVideoElement) {
  // The browser may refuse, as iOS does in Low Power Mode; the control then
  // shows Play, which is the truth.
  video.play().catch(() => {})
}

const controlIcons = [
  ["pause", PauseIcon],
  ["play", PlayIcon],
] as const

/** Pauses and plays the `Video` it sits in, in its bottom corner. */
function VideoControl({
  className,
  playLabel = "Play video",
  pauseLabel = "Pause video",
  onClick,
  ...props
}: Omit<
  React.ComponentProps<typeof ButtonPrimitive>,
  "className" | "children" | "aria-label"
> & {
  className?: string
  playLabel?: string
  pauseLabel?: string
}) {
  const context = React.useContext(VideoContext)
  if (!context) throw new Error("VideoControl must be inside a Video.")
  const { playing, toggle } = context
  const shown = playing ? "pause" : "play"

  return (
    <ButtonPrimitive
      aria-label={playing ? pauseLabel : playLabel}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (!event.defaultPrevented) toggle()
      }}
      className={cn(
        // Like Button, it presses at once and eases back on release.
        "absolute end-3 bottom-3 inline-flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground transition-[background-color,scale] duration-(--duration-state) ease-(--easing-state) outline-none hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-background motion-safe:active:scale-97 motion-safe:active:transition-[background-color] pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="grid place-items-center">
        {controlIcons.map(([name, Icon]) => (
          <Icon
            key={name}
            data-shown={name === shown || undefined}
            className="col-start-1 row-start-1 size-3.5 fill-current opacity-0 transition-opacity duration-(--duration-state) ease-(--easing-enter) data-shown:opacity-100 motion-safe:blur-[3px] motion-safe:transition-[opacity,scale,filter] motion-safe:not-data-shown:scale-30 motion-safe:data-shown:blur-none"
          />
        ))}
      </span>
    </ButtonPrimitive>
  )
}

/**
 * A YouTube video that loads nothing from YouTube but its thumbnail until it's
 * pressed. Then it swaps in the player from youtube-nocookie.com, playing, and
 * moves focus into it. `title` names the button and the frame.
 */
function YouTubeEmbed({
  videoId,
  title,
  poster,
  params,
  ratio = 16 / 9,
  className,
  style,
  ...props
}: Omit<
  React.ComponentProps<"div">,
  "className" | "style" | "children" | "title"
> & {
  /** The id in the video's URL, after `v=`. */
  videoId: string
  title: string
  /** An image to show in place of YouTube's thumbnail. */
  poster?: string
  /** Extra player parameters, like `{ start: 30 }`. */
  params?: Record<string, string | number>
  ratio?: number
  className?: string
  style?: React.CSSProperties
}) {
  const [active, setActive] = React.useState(false)
  const frameRef = React.useRef<HTMLIFrameElement>(null)

  React.useEffect(() => {
    if (active) frameRef.current?.focus()
  }, [active])

  // Without playsinline, YouTube's player on an iPhone leaves the page for full screen.
  const query = new URLSearchParams({ autoplay: "1", playsinline: "1" })
  for (const [key, value] of Object.entries(params ?? {})) {
    query.set(key, String(value))
  }

  return (
    <div
      data-slot="youtube-embed"
      data-active={active || undefined}
      style={
        {
          "--video-ratio": shapeOf(ratio) ?? 16 / 9,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "relative aspect-(--video-ratio) w-full rounded-lg bg-muted",
        className
      )}
      {...props}
    >
      {active ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${query}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full rounded-[inherit] border-0 outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
      ) : (
        <ButtonPrimitive
          aria-label={`Play: ${title}`}
          onClick={() => setActive(true)}
          className="group/play absolute inset-0 flex items-center justify-center rounded-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- kit files can't import next/image */}
          <img
            src={
              poster ??
              `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
            }
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full rounded-[inherit] object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
          />
          <span className="relative flex size-12 items-center justify-center rounded-full bg-background/80 text-foreground transition-[background-color,scale] duration-(--duration-state) ease-(--easing-state) group-hover/play:bg-background group-active/play:bg-background motion-safe:group-active/play:scale-97 motion-safe:group-active/play:transition-[background-color]">
            <PlayIcon aria-hidden="true" className="size-5 fill-current" />
          </span>
        </ButtonPrimitive>
      )}
    </div>
  )
}

export { Video, VideoControl, YouTubeEmbed }
