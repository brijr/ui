import {
  ChevronRightIcon,
  DownloadIcon,
  ImageIcon,
  InfoIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import { readTokens } from "./theme-tokens"

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-132 text-sm text-pretty text-muted-foreground">
      {children}
    </p>
  )
}

/** What a token is for, in plain words, over its name. */
function Caption({ role, token }: { role: string; token: string | string[] }) {
  return (
    <span className="flex min-w-0 flex-col gap-0.5">
      <span className="text-sm">{role}</span>
      {[token].flat().map((name) => (
        <code
          key={name}
          className="font-mono text-xs wrap-anywhere text-muted-foreground"
        >
          {name}
        </code>
      ))}
    </span>
  )
}

/** A labelled specimen, like the density study's. */
function Case({
  name,
  value,
  children,
}: {
  name: string
  value?: string
  children: React.ReactNode
}) {
  return (
    <li className="flex min-w-0 flex-col gap-3">
      <p className="flex items-baseline justify-between gap-2 text-sm">
        {name}
        {value ? (
          <span className="text-muted-foreground tabular-nums">{value}</span>
        ) : null}
      </p>
      <div className="flex min-h-11 items-center">{children}</div>
    </li>
  )
}

export function IconSizes() {
  return (
    <div className="flex flex-col gap-6">
      <Note>
        Lucide, sized to the text beside it. Use the same glyph for the same
        action on every screen.
      </Note>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        <Case name="Body text" value="16px">
          <span className="flex items-center gap-1.5 text-sm">
            <DownloadIcon aria-hidden className="size-4" />
            Download
          </span>
        </Case>
        <Case name="Compact text" value="14px">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <ImageIcon aria-hidden className="size-3.5" />
            Plate 02 of 07
          </span>
        </Case>
        <Case name="Wrapping" value="First line">
          <span className="flex gap-1.5 text-sm text-pretty">
            <span className="flex h-lh shrink-0 items-center">
              <InfoIcon aria-hidden className="size-4" />
            </span>
            Exports keep the file name and add the size.
          </span>
        </Case>
        <Case name="Right to left" value="Mirrored">
          <span className="flex w-full flex-col gap-2 text-sm">
            <span className="flex items-center gap-1.5">
              Next
              <ChevronRightIcon aria-hidden className="size-4 rtl:rotate-180" />
            </span>
            <span dir="rtl" className="flex items-center gap-1.5">
              Next
              <ChevronRightIcon aria-hidden className="size-4 rtl:rotate-180" />
            </span>
          </span>
        </Case>
      </ul>
    </div>
  )
}

type ColorGroup = {
  title: string
  rule?: string
  tokens: [token: string, role: string][]
  /** Five to a row, for the chart series. */
  five?: boolean
}

const colorGroups: ColorGroup[] = [
  {
    title: "Surfaces",
    rule: "The page sits lowest. In light mode every surface above it is white and its shadow lifts it; in dark mode each step is a little lighter.",
    tokens: [
      ["background", "Page"],
      ["card", "Cards and raised faces"],
      ["popover", "Menus and popovers"],
      ["overlay", "Dialogs, sheets and drawers"],
    ],
  },
  {
    title: "Text",
    rule: "Foreground carries the main line. Muted foreground gives context at the same size.",
    tokens: [
      ["foreground", "Main text"],
      ["muted-foreground", "Supporting text"],
      ["primary-foreground", "Text on solid buttons"],
    ],
  },
  {
    title: "Fills",
    tokens: [
      ["primary", "Solid buttons"],
      ["secondary", "Secondary buttons"],
      ["muted", "Quiet fills and tracks"],
      ["accent", "Highlighted rows"],
    ],
  },
  {
    title: "Edges",
    rule: "Control keeps 3:1 on the page, because a checkbox or switch has no text to find it by. Focus draws ring at 50%.",
    tokens: [
      ["border", "Dividers"],
      ["input", "Field boxes"],
      ["control", "Checkboxes, radios and switches"],
      ["ring", "Focus rings"],
    ],
  },
  {
    title: "Accent",
    rule: "Brand marks checked controls, link underlines, selection, the caret and charts. It matches primary until an app sets its own. Never use it for text.",
    tokens: [
      ["brand", "Checked and selected"],
      ["brand-foreground", "Icons and thumbs on brand"],
    ],
  },
  {
    title: "Status",
    rule: "Use each as text, as an icon or as a 10% tint behind its own text (20% in dark). Never put text on the solid color.",
    tokens: [
      ["destructive", "Errors and deletion"],
      ["success", "Success"],
      ["warning", "Warnings"],
      ["info", "Information"],
    ],
  },
  {
    title: "Charts",
    five: true,
    tokens: [
      ["chart-1", "Series 1"],
      ["chart-2", "Series 2"],
      ["chart-3", "Series 3"],
      ["chart-4", "Series 4"],
      ["chart-5", "Series 5"],
    ],
  },
]

export async function ColorTokens() {
  const { light, dark } = await readTokens()
  return (
    <div
      className="flex flex-col gap-8"
      style={
        {
          "--page-light": light.background,
          "--page-dark": dark.background,
        } as React.CSSProperties
      }
    >
      <Note>
        Each swatch shows the light value, then the dark one, on its own page.
        Edit them in <code className="font-mono text-xs">app/globals.css</code>.
      </Note>
      {colorGroups.map(({ title, rule, tokens, five }) => (
        <div key={title} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm">{title}</h3>
            {rule ? <Note>{rule}</Note> : null}
          </div>
          <ul
            className={cn(
              "grid gap-x-4 gap-y-5",
              five ? "grid-cols-5" : "grid-cols-2 sm:grid-cols-4"
            )}
          >
            {tokens.map(([token, role]) => (
              <li key={token} className="flex min-w-0 flex-col gap-2">
                {/* Translucent values, like the dark edges, show over their
                    own page, as they do in use. */}
                <span
                  aria-hidden
                  className="flex h-10 overflow-hidden rounded-lg outline -outline-offset-1 outline-foreground/10 forced-color-adjust-none"
                  style={
                    {
                      "--swatch-light": light[token],
                      "--swatch-dark": dark[token],
                    } as React.CSSProperties
                  }
                >
                  <span className="flex-1 bg-(--page-light)">
                    <span className="block size-full bg-(--swatch-light)" />
                  </span>
                  <span className="flex-1 bg-(--page-dark)">
                    <span className="block size-full bg-(--swatch-dark)" />
                  </span>
                </span>
                <Caption role={role} token={token} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

const radii = [
  ["xs", "Checkboxes", "rounded-xs"],
  ["sm", "Keys and marks", "rounded-sm"],
  ["md", "Tooltips and tabs", "rounded-md"],
  ["lg", "Buttons and fields", "rounded-lg"],
  ["xl", "Cards and menus", "rounded-xl"],
  ["full", "Switches and avatars", "rounded-full"],
] as const

export async function RadiusScale() {
  const { light, theme } = await readTokens()
  // --radius is in rem, and a rem is 16px at the default root size.
  const base = parseFloat(light.radius) * 16
  const px = (step: string) => {
    const value = theme["radius-" + step]
    if (!value) return null
    const scale =
      value === "var(--radius)"
        ? 1
        : Number(/\* ([\d.]+)\)$/.exec(value)?.[1] ?? NaN)
    return Math.round(base * scale * 10) / 10
  }

  return (
    <div className="flex flex-col gap-10">
      <Note>
        Every step scales from{" "}
        <code className="font-mono text-xs">--radius</code>, {base}px at the
        default root size. Where the browser supports it, buttons and toggles
        draw a continuous curve, close to Figma’s 60% smoothing.
      </Note>
      <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-6">
        {radii.map(([step, role, shape]) => {
          const size = px(step)
          return (
            <li key={step} className="flex min-w-0 flex-col gap-3">
              <span
                aria-hidden
                className={cn(
                  "size-14 bg-muted inset-ring inset-ring-foreground/15",
                  shape
                )}
              />
              <span className="flex min-w-0 flex-col gap-0.5 text-sm">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  {step}
                  {size === null ? null : (
                    <span className="text-muted-foreground tabular-nums">
                      {size}px
                    </span>
                  )}
                </span>
                <span className="text-muted-foreground">{role}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <figure className="grid items-center gap-x-4 gap-y-3 sm:grid-cols-2">
        <div
          aria-hidden
          className="flex h-36 rounded-(--outer) bg-muted p-2"
          style={
            {
              "--outer": "calc(var(--radius) * 4)",
              "--inner": `calc(${theme["radius-md"]} * 4)`,
            } as React.CSSProperties
          }
        >
          <span className="w-1/2 rounded-(--inner) bg-card shadow-(--elevation-control) dark:bg-foreground/15" />
        </div>
        <figcaption className="flex flex-col gap-1">
          <span className="text-sm">Nested corners</span>
          <Note>
            A tab list is {px("lg")}px with a 2px inset, so the selected tab
            takes {px("md")}px: the step closest to the outer radius minus the
            inset. Drawn at 4×.
          </Note>
        </figcaption>
      </figure>
    </div>
  )
}

const surfaces = [
  ["card", "Cards", "bg-card shadow-(--elevation-card)"],
  ["popup", "Menus and popovers", "bg-popover shadow-(--elevation-popup)"],
  ["overlay", "Dialogs and sheets", "bg-overlay shadow-(--elevation-overlay)"],
] as const

export function ElevationLevels() {
  return (
    <div className="flex flex-col gap-8">
      <Note>
        Cards, popups and overlays draw their 1px edge in the shadow, so they
        take no border. In dark mode, where shadows barely show, each adds a lit
        top edge.
      </Note>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
        {surfaces.map(([token, role, face]) => (
          <li key={token} className="flex min-w-0 flex-col gap-3">
            <span aria-hidden className={cn("h-24 rounded-xl", face)} />
            <Caption role={role} token={"--elevation-" + token} />
          </li>
        ))}
      </ul>
      {/* Real controls, held still: the shadow is the point here. */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
        <li className="flex min-w-0 flex-col gap-3">
          <div inert className="flex min-h-11 items-center">
            <Button variant="outline">Cancel</Button>
          </div>
          <Caption role="Outline buttons" token="--elevation-control" />
        </li>
        <li className="flex min-w-0 flex-col gap-3">
          <div inert className="flex min-h-11 items-center">
            <Button>Save</Button>
          </div>
          <Caption
            role="Solid buttons"
            token={["--elevation-primary", "--gradient-primary"]}
          />
        </li>
        <li className="flex min-w-0 flex-col gap-3">
          <div inert className="flex min-h-11 items-center">
            <Switch defaultChecked />
          </div>
          <Caption role="Switch thumbs" token="--elevation-thumb" />
        </li>
      </ul>
    </div>
  )
}

// Each dot runs in on its token when Play is pressed and out on the exit
// token when it's released. Focus rings and streamed text only arrive.
const durations = [
  {
    token: "state",
    role: "Hover, press and checked",
    easing: "state",
    exit: "state",
    dot: "duration-(--duration-state) ease-(--easing-state)",
  },
  {
    token: "popup",
    role: "Menus, popovers and tooltips",
    easing: "enter",
    exit: "popup-exit",
    dot: "duration-(--duration-popup-exit) ease-(--easing-enter) group-has-data-pressed/motion:duration-(--duration-popup)",
  },
  {
    token: "overlay",
    role: "Dialogs, toasts and backdrops",
    easing: "enter",
    exit: "overlay-exit",
    dot: "duration-(--duration-overlay-exit) ease-(--easing-enter) group-has-data-pressed/motion:duration-(--duration-overlay)",
  },
  {
    token: "layout",
    role: "Resizing and travel",
    easing: "move",
    exit: "layout-exit",
    dot: "duration-(--duration-layout-exit) ease-(--easing-move) group-has-data-pressed/motion:duration-(--duration-layout)",
  },
  {
    token: "focus",
    role: "Focus rings",
    easing: "state",
    exit: null,
    dot: "duration-0 ease-(--easing-state) group-has-data-pressed/motion:duration-(--duration-focus)",
  },
  {
    token: "stream",
    role: "Streamed text",
    easing: "enter",
    exit: null,
    dot: "duration-0 ease-(--easing-enter) group-has-data-pressed/motion:duration-(--duration-stream)",
  },
] as const

const easings = [
  ["state", "Hover, press and focus"],
  ["enter", "Appearing and leaving"],
  ["move", "Travelling on screen"],
] as const

function Track({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="h-2 min-w-24 flex-1 rounded-full bg-foreground/5 pe-2"
    >
      {children}
    </span>
  )
}

function Dot() {
  return <span className="block size-2 rounded-full bg-foreground" />
}

function Out({ value }: { value: string | null }) {
  return (
    <span className="w-14 text-sm text-muted-foreground tabular-nums">
      <span className="sr-only">Out </span>
      {value ?? (
        <>
          <span aria-hidden>—</span>
          <span className="sr-only">none</span>
        </>
      )}
    </span>
  )
}

function Curve({ value }: { value: string }) {
  const [x1, y1, x2, y2] = (value.match(/-?[\d.]+/g) ?? []).map(Number)
  return (
    <div className="aspect-square w-full max-w-28 rounded-xl bg-muted p-3">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="size-full overflow-visible"
      >
        <path
          d="M0 100 L100 0"
          fill="none"
          className="stroke-foreground/15"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={`M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`}
          fill="none"
          className="stroke-foreground"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

export async function MotionTokens() {
  const { light } = await readTokens()
  return (
    <div className="group/motion flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Note>
            Play runs each one in, and pressing again runs it out. Exits take
            about a quarter less time on the same curve.
          </Note>
          <Toggle variant="outline" size="sm">
            Play
          </Toggle>
        </div>
        <div>
          <div
            aria-hidden
            className="flex gap-x-4 border-b pb-2 text-xs text-muted-foreground"
          >
            <span className="hidden flex-1 sm:block" />
            <span className="w-14">In</span>
            <span className="w-14">Out</span>
            <span className="min-w-24 flex-1 pe-2" />
          </div>
          <ul className="divide-y">
            {durations.map(({ token, role, easing, exit, dot }) => (
              <li
                key={token}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3"
              >
                <span className="flex basis-full sm:flex-1 sm:basis-0">
                  <Caption
                    role={role}
                    token={`--duration-${token} --easing-${easing}`}
                  />
                </span>
                <span className="w-14 text-sm tabular-nums">
                  <span className="sr-only">In </span>
                  {light["duration-" + token]}
                </span>
                <Out value={exit && light["duration-" + exit]} />
                <Track>
                  <span
                    className={cn(
                      "block size-full group-has-data-pressed/motion:translate-x-full motion-safe:transition-transform rtl:group-has-data-pressed/motion:-translate-x-full",
                      dot
                    )}
                  >
                    <Dot />
                  </span>
                </Track>
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <span className="flex basis-full sm:flex-1 sm:basis-0">
                <Caption role="Loaders, per cycle" token="--duration-loop" />
              </span>
              <span className="w-14 text-sm tabular-nums">
                <span className="sr-only">In </span>
                {light["duration-loop"]}
              </span>
              <Out value={null} />
              <Track>
                {/* Constant speed, and only while playing. */}
                <span className="block size-full ease-linear animation-duration-(--duration-loop) repeat-infinite slide-out-to-end motion-safe:group-has-data-pressed/motion:animate-out">
                  <Dot />
                </span>
              </Track>
            </li>
          </ul>
        </div>
      </div>
      <ul className="grid grid-cols-3 gap-4">
        {easings.map(([name, role]) => (
          <li key={name} className="flex min-w-0 flex-col gap-3">
            <Curve value={light["easing-" + name]} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <Caption role={role} token={"--easing-" + name} />
              <code className="font-mono text-xs wrap-anywhere text-muted-foreground tabular-nums">
                {light["easing-" + name].replace(
                  /^cubic-bezier\((.*)\)$/,
                  "$1"
                )}
              </code>
            </span>
          </li>
        ))}
      </ul>
      <Note>
        Under reduced motion, movement stops and feedback stays: layout changes
        land at once, popups and dialogs fade without scaling, and focus rings
        and streamed text fade faster. Drawers and sheets move on a spring, so
        they take no token.
      </Note>
    </div>
  )
}

export async function FocusRings() {
  const { light } = await readTokens()
  return (
    <div className="flex flex-col gap-6">
      <Note>
        A 3px halo in ring at 50%, and bordered controls turn their border to
        ring. It fades in over {light["duration-focus"]} from the border’s own
        color. An invalid field keeps its destructive color. Press Tab to move
        through these.
      </Note>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
        <Case name="Field">
          <Input aria-label="Search" placeholder="Search" />
        </Case>
        <Case name="Button">
          <Button variant="outline">Cancel</Button>
        </Case>
        <Case name="Checkbox">
          <span className="flex items-center gap-2">
            <Checkbox id="focus-checkbox" defaultChecked />
            <Label htmlFor="focus-checkbox">Email me</Label>
          </span>
        </Case>
        <Case name="Invalid">
          <Input aria-label="Email" aria-invalid defaultValue="ada@" />
        </Case>
      </ul>
    </div>
  )
}
