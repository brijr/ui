"use client"

import * as React from "react"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { PauseIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type MarqueeContextValue = {
  paused: boolean
  setPaused: (paused: boolean) => void
}

const MarqueeContext = React.createContext<MarqueeContextValue | null>(null)

function useMarquee() {
  const context = React.useContext(MarqueeContext)
  if (!context) throw new Error("MarqueeControl goes inside a Marquee.")
  return context
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function useReducedMotion() {
  return React.useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(reducedMotionQuery)
      media.addEventListener("change", notify)
      return () => media.removeEventListener("change", notify)
    },
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  )
}

const contentClassName =
  "flex shrink-0 items-center gap-(--marquee-gap) motion-reduce:shrink motion-reduce:flex-wrap"

/**
 * A row that scrolls its children on a loop. It pauses on hover, while
 * anything in it has focus, and from its control. Keyboard focus also brings
 * it back to its start, so every item can scroll into view. Under reduced
 * motion it holds still and wraps the items instead.
 */
function Marquee({
  className,
  speed = 40,
  reverse,
  fade,
  gap = "default",
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  control = <MarqueeControl />,
  children,
  render,
  ...props
}: Omit<PartProps<"div">, "className" | "children"> & {
  className?: string
  children?: React.ReactNode
  /** In pixels per second. */
  speed?: number
  /** Moves toward the end of the line instead of the start. */
  reverse?: boolean
  /** Fades the items out at both edges. */
  fade?: boolean
  /** The space between items: 16px, 32px or 64px. */
  gap?: "sm" | "default" | "lg"
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  /** The pause button. Pass `null` only when something else can pause it. */
  control?: React.ReactNode
}) {
  const [ownPaused, setOwnPaused] = React.useState(defaultPaused)
  const paused = pausedProp ?? ownPaused
  const setPaused = React.useCallback(
    (next: boolean) => {
      if (pausedProp === undefined) setOwnPaused(next)
      onPausedChange?.(next)
    },
    [pausedProp, onPausedChange]
  )
  const context = React.useMemo(
    () => ({ paused, setPaused }),
    [paused, setPaused]
  )

  const viewportRef = React.useRef<HTMLDivElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  // One copy's width, and how many copies it takes to fill the row behind it.
  const [loop, setLoop] = React.useState({ width: 0, copies: 1 })

  React.useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const content = contentRef.current
    if (!viewport || !track || !content) return
    const sizes = new Map<Element, number>()
    // Border-box sizes ignore a transform above, such as a dialog scaling in.
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        sizes.set(entry.target, entry.borderBoxSize[0]?.inlineSize ?? 0)
      }
      // A copy ends one gap before the next begins.
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      const width = (sizes.get(content) ?? 0) + gap
      const copies = width
        ? Math.max(1, Math.ceil((sizes.get(viewport) ?? 0) / width))
        : 1
      setLoop((current) =>
        current.width === width && current.copies === copies
          ? current
          : { width, copies }
      )
    })
    observer.observe(viewport)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  // Keyboard focus holds the row at its start. Moving, it can carry the
  // focused item past the start, where scrolling can't bring it back.
  const [held, setHeld] = React.useState(false)
  const running = !paused && !hovered && !focused
  const runningRef = React.useRef(running)
  const animationRef = React.useRef<Animation | null>(null)
  // How far through one copy the track was, kept across a resize or a new speed.
  const positionRef = React.useRef(0)
  const reducedMotion = useReducedMotion()

  // Runs before the effect below, so a new animation starts in the right state.
  React.useLayoutEffect(() => {
    runningRef.current = running
    const animation = animationRef.current
    if (!animation) return
    if (running) animation.play()
    else animation.pause()
  }, [running])

  // The duration comes from the measured width, so `speed` holds at any size.
  // The track moves one copy's width, then starts over where the next copy
  // began. Toward the start of the line is left, or right in a right-to-left page.
  React.useLayoutEffect(() => {
    const track = trackRef.current
    if (
      !track ||
      !loop.width ||
      held ||
      reducedMotion ||
      window.matchMedia(reducedMotionQuery).matches
    ) {
      return
    }
    const rtl = getComputedStyle(track).direction === "rtl"
    const duration = (loop.width / Math.max(speed, 1)) * 1000
    const animation = track.animate(
      [
        { transform: "translateX(0)" },
        { transform: `translateX(${rtl ? loop.width : -loop.width}px)` },
      ],
      {
        duration,
        iterations: Infinity,
        direction: reverse ? "reverse" : "normal",
      }
    )
    const progress = reverse ? 1 - positionRef.current : positionRef.current
    animation.currentTime = progress * duration
    if (!runningRef.current) animation.pause()
    animationRef.current = animation

    return () => {
      const time = Number(animation.currentTime ?? 0)
      const done = (time % duration) / duration
      positionRef.current = reverse ? 1 - done : done
      animation.cancel()
      animationRef.current = null
    }
  }, [loop.width, speed, reverse, reducedMotion, held])

  return (
    <MarqueeContext.Provider value={context}>
      {renderElement(
        "div",
        {
          "data-slot": "marquee",
          "data-paused": paused || undefined,
          "data-reverse": reverse || undefined,
          "data-fade": fade || undefined,
          "data-gap": gap,
          className: cn(
            "group/marquee flex min-w-0 items-center gap-2 [--marquee-gap:--spacing(8)] data-[gap=lg]:[--marquee-gap:--spacing(16)] data-[gap=sm]:[--marquee-gap:--spacing(4)]",
            className
          ),
          ...props,
          children: (
            <>
              <div
                ref={viewportRef}
                data-slot="marquee-viewport"
                // The padding leaves room for an item's focus ring, and keyboard
                // focus drops the fade, which would hide it.
                className="-m-1 min-w-0 flex-1 scroll-px-1 overflow-hidden p-1 motion-safe:group-data-fade/marquee:not-has-focus-visible:[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setHovered(true)
                }}
                onPointerLeave={() => setHovered(false)}
                onFocus={(event) => {
                  setFocused(true)
                  if (event.target.matches(":focus-visible")) {
                    // Stop now, before the browser scrolls to the item. The
                    // row starts over once focus leaves.
                    animationRef.current?.cancel()
                    setHeld(true)
                  }
                }}
                onBlur={(event) => {
                  // Focus scrolls an item into view. Leaving puts the row back.
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    event.currentTarget.scrollLeft = 0
                    setFocused(false)
                    setHeld(false)
                  }
                }}
              >
                <div
                  ref={trackRef}
                  data-slot="marquee-track"
                  className="flex gap-(--marquee-gap)"
                >
                  <div
                    ref={contentRef}
                    data-slot="marquee-content"
                    className={contentClassName}
                  >
                    {children}
                  </div>
                  {Array.from({ length: loop.copies }, (_, index) => (
                    <div
                      key={index}
                      data-slot="marquee-content"
                      aria-hidden
                      inert
                      className={cn(contentClassName, "motion-reduce:hidden")}
                    >
                      {children}
                    </div>
                  ))}
                </div>
              </div>
              {control}
            </>
          ),
        },
        render
      )}
    </MarqueeContext.Provider>
  )
}

/** Pauses and plays the loop. Reduced motion hides it, as nothing moves. */
function MarqueeControl({
  className,
  variant = "ghost",
  size = "icon-sm",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children">) {
  const { paused, setPaused } = useMarquee()

  return (
    <Button
      data-slot="marquee-control"
      variant={variant}
      size={size}
      aria-label={paused ? "Play" : "Pause"}
      className={cn("motion-reduce:hidden", className)}
      onClick={(event, details) => {
        setPaused(!paused)
        return onClick?.(event, details)
      }}
      {...props}
    >
      {paused ? <PlayIcon /> : <PauseIcon />}
    </Button>
  )
}

export { Marquee, MarqueeControl }
