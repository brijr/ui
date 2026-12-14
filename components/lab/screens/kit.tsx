"use client"

import * as React from "react"
import { ArrowRightIcon, ArrowUpRightIcon, TerminalIcon } from "lucide-react"
import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Link } from "@/components/ui/link"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { ThemedImage } from "@/components/ui/themed-image"

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 89"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M28.0038 35.7323C28.145 35.0007 28.4819 34.3568 29.1557 34.2593C29.9273 34.152 30.5467 34.8739 30.9705 35.547C33.6547 39.8004 34.9044 44.8244 37.0561 49.3802C37.3387 49.9753 37.6647 50.5899 38.2189 50.9314C38.7731 51.2728 39.6316 51.1753 39.9033 50.5704C40.0663 50.2192 39.9902 49.8095 39.9142 49.4388C39.0231 44.9513 38.0994 40.4637 36.8714 36.0543C35.6325 31.6058 34.035 27.1378 31.1226 23.5965C26.6562 18.1627 19.0384 15.5093 12.3333 17.3921C7.18228 18.8359 2.85715 22.9819 1.00973 28.0743C-1.17457 34.0837 0.564177 41.3417 2.63981 47.1267C2.86802 47.7511 3.16143 48.434 3.76999 48.6876C4.58503 49.0291 5.53047 48.3364 5.81302 47.4779C6.09556 46.6194 5.91082 45.6927 5.72608 44.8147C4.7915 40.2589 4.12861 35.2251 6.37811 31.1765C6.55198 30.8644 6.7802 30.5327 7.11708 30.4644C7.83431 30.3181 8.20379 31.3034 8.27986 32.0448C8.97536 39.098 10.0073 50.307 10.6919 57.3602C11.6591 67.1937 13.3116 72.9495 16.3435 82.344C17.0173 84.4317 17.8432 86.5584 19.4407 88.0314C19.9732 88.5192 20.6469 88.9387 21.3533 88.8216C22.7443 88.5875 23.016 86.6852 22.8964 85.2511C21.3533 74.9382 18.2233 66.7547 18.1799 57.3602C18.1799 56.0042 18.5059 54.2873 19.8099 54.0141C20.5598 53.858 21.2987 54.3068 21.8638 54.8336C23.0592 55.9457 23.8199 57.448 24.4828 58.9504C27.7647 66.3743 29.6919 73.3216 32.1919 79.3216C32.9635 80.8532 34.5458 84.8609 35.9042 85.8755C36.7953 86.5389 38.0559 86.9486 38.9905 86.3437C40.3815 85.4657 39.9903 83.3293 39.436 81.7587C34.2089 67.1742 28.5797 52.3947 27.906 36.8737C27.8951 36.5128 27.906 36.1031 27.982 35.7226L28.0038 35.7323Z" />
      <path d="M18.7886 0.0590821C26.8085 -0.838421 29.9274 8.72194 23.8092 12.9363C15.7566 17.336 9.67101 2.09798 18.6256 0.0883485L18.7886 0.0590821Z" />
    </svg>
  )
}
const examples = [
  ["photos", "Photo library", "Edit and export a photograph"],
  ["issues", "Agent issues", "Hand off a task for review"],
  ["docs", "Framework docs", "Run a local agent example"],
]
const parts = ["Slider", "Segmented control", "Switch"]
const plates = ["Lake", "Dusk", "Ice"]
const setup = "npx shadcn@latest init https://ui.bridger.to"

function Press() {
  const [part, select] = React.useState(parts[0])
  const [count, setCount] = React.useState(12)
  const [plate, setPlate] = React.useState(plates[0])
  const artwork = React.useRef<SVGSVGElement>(null)
  const [painted, setPainted] = React.useState(plates[0])
  const [failure, setFailure] = React.useState("")
  const [attempts, setAttempts] = React.useState<Record<string, number>>({})
  const attempt = attempts[plate] ?? 0
  const [choosing, setChoosing] = React.useState(false)
  const [mono, setMono] = React.useState(false)
  // Keep the last print in the press until the requested plate is ready.
  React.useEffect(() => {
    const image = new Image()
    image.onload = () => {
      setPainted(plate)
      setFailure("")
    }
    image.onerror = () => setFailure(plate)
    image.src = "/lab/art/" + plate.toLowerCase() + "-print.webp"
    return () => {
      image.onload = image.onerror = null
    }
  }, [plate, attempt])
  const failed = failure === plate
  const slug = part.toLowerCase().replace(" ", "-")
  const command = "npx shadcn@latest add @brijr/" + slug
  const uid = React.useId()
  return (
    <div className="min-w-0">
      <div className="relative">
        <svg
          ref={artwork}
          tabIndex={-1}
          aria-busy={!failed && painted !== plate}
          className={`block w-full transition duration-(--duration-state) ${mono ? "grayscale" : ""}`}
          viewBox="0 0 600 268"
          role="img"
          aria-label={
            painted + " in " + count + " strips" + (mono ? ", monochrome" : "")
          }
        >
          <defs>
            <g id={uid}>
              {(choosing ? plates : [plate]).map((name) => (
                <image
                  key={name + (attempts[name] ?? 0)}
                  x="0"
                  y="-66"
                  width="600"
                  height="400"
                  href={"/lab/art/" + name.toLowerCase() + "-print.webp"}
                  preserveAspectRatio="xMidYMid slice"
                  className={
                    name === painted
                      ? "opacity-100 transition-opacity duration-(--duration-state)"
                      : "opacity-0 transition-opacity duration-(--duration-state)"
                  }
                />
              ))}
            </g>
          </defs>
          {Array.from({ length: count }, (_, i) => {
            const w = 600 / count
            const offset = Math.round(40 * Math.sin((i * 6.28) / count))
            return (
              <svg
                key={i}
                x={i * w}
                width={w - 2}
                height={268}
                overflow="hidden"
              >
                <use href={"#" + uid} x={-i * w} y={offset} />
              </svg>
            )
          })}
        </svg>
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/90">
            <span role="alert">Couldn’t load {plate}.</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                artwork.current?.focus({ preventScroll: true })
                setFailure("")
                setAttempts({ ...attempts, [plate]: attempt + 1 })
              }}
            >
              Try again
            </Button>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 py-4">
        <SegmentedControl
          size="sm"
          value={part}
          aria-label="Live example"
          onValueChange={(v) => {
            if (v === "Segmented control") setChoosing(true)
            if (v) select(v)
          }}
        >
          {parts.map((name) => (
            <SegmentedControlItem key={name} value={name}>
              {name === "Segmented control" ? "Segments" : name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <Link href={"/lab/" + slug} variant="muted" arrow>
          Open lab
        </Link>
      </div>
      <AutoHeight>
        <div className="flex min-h-18 items-center pb-3">
          {part === "Slider" ? (
            <Slider
              value={count}
              onValueChange={setCount}
              min={2}
              max={32}
              divisions={10}
              aria-label="Print strips"
            >
              <span className="flex justify-between">
                Cut the print
                <span className="text-muted-foreground tabular-nums">
                  {count} strips
                </span>
              </span>
            </Slider>
          ) : part === "Switch" ? (
            <label className="flex min-h-11 w-full items-center justify-between gap-4">
              Black and white
              <Switch checked={mono} onCheckedChange={setMono} />
            </label>
          ) : (
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              Choose a plate
              <SegmentedControl
                aria-label="Plate"
                value={plate}
                onValueChange={(v) => v && setPlate(v)}
              >
                {plates.map((name) => (
                  <SegmentedControlItem key={name} value={name}>
                    {name}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
          )}
        </div>
      </AutoHeight>
      <div className="flex items-center gap-3 border-t pt-3">
        <TerminalIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground"
        />
        <code className="min-w-0 flex-1 font-mono text-xs wrap-anywhere">
          {command}
        </code>
        <CopyButton value={command} label="Copy component command" />
      </div>
    </div>
  )
}

export default function Kit() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 text-sm sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b py-4">
        <span className="flex items-center gap-2 text-lg tracking-tight">
          <BrandMark className="h-7 w-auto" />
          brijr/ui
        </span>
        <nav aria-label="Kit" className="flex items-center gap-4 sm:gap-6">
          <Link
            href="#examples"
            variant="muted"
            className="inline-flex min-h-11 items-center"
          >
            Examples
          </Link>
          <Link
            className="inline-flex min-h-11 items-center"
            href="#agents"
            variant="muted"
          >
            Agents
          </Link>
          <Link
            className="inline-flex min-h-11 items-center"
            href="https://github.com/brijr/ui"
            external
            variant="muted"
          >
            GitHub
          </Link>
        </nav>
      </header>
      <div className="grid items-center gap-6 py-7 md:grid-cols-12 md:gap-6 md:py-12 lg:gap-12">
        <div className="md:col-span-6">
          <p className="mb-4 text-xs text-muted-foreground">
            React 19 &nbsp; / &nbsp; Tailwind CSS v4 &nbsp; / &nbsp; UI SDK
          </p>
          <h1 className="max-w-lg text-4xl tracking-tighter text-balance lg:text-5xl">
            One UI kit for you{" "}
            <span className="block text-muted-foreground">
              and your agents.
            </span>
          </h1>
          <p className="mt-4 max-w-96 text-base leading-relaxed text-pretty text-muted-foreground">
            Copy accessible React components into your project. Give your coding
            agent the same source, design rules and working examples.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button render={<a href="#install" />}>
              Get started
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
              />
            </Button>
            <Button
              variant="outline"
              render={<Link href="/#components" variant="muted" />}
            >
              Browse components
            </Button>
          </div>
        </div>
        <div className="md:col-span-6">
          <Press />
        </div>
      </div>
      <section id="examples" className="border-t py-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl tracking-tight">Built with the kit</h2>
          <Link href="/screens" variant="muted" arrow>
            All screens
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
          {examples.map(([name, title, description]) => (
            <a
              key={name}
              href={"/screens/" + name}
              className="group min-w-0 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="overflow-hidden rounded-lg border bg-card">
                <ThemedImage
                  light={"/lab/screens/" + name + "-light.webp"}
                  dark={"/lab/screens/" + name + "-dark.webp"}
                  width={810}
                  height={540}
                  alt=""
                  outline={false}
                  className="w-full"
                />
              </div>
              <span className="mt-3 flex items-center justify-between underline-offset-4 group-hover:underline group-focus-visible:underline">
                {title}
                <ArrowUpRightIcon
                  aria-hidden
                  className="size-4 motion-safe:transition-transform motion-safe:duration-(--duration-state) motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5 rtl:-scale-x-100"
                />
              </span>
              <span className="mt-1 block text-muted-foreground">
                {description}
              </span>
            </a>
          ))}
        </div>
      </section>
      <div className="grid gap-8 border-t py-10 md:grid-cols-2">
        <section id="install" className="min-w-0">
          <h2 className="text-xl tracking-tight">Start with the registry</h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
            Use a React 19 project with Tailwind v4. Initialization writes
            tokens, the registry alias and lint rules. Review changes to your
            ESLint config before merging.
          </p>
          <div className="my-4 flex items-center justify-between gap-2 rounded-lg border bg-card p-2 ps-3">
            <code className="font-mono text-xs wrap-anywhere">{setup}</code>
            <CopyButton label="Copy setup command" value={setup} />
          </div>
          <Link href="https://github.com/brijr/ui#use-in-an-app" external>
            Installation guide
          </Link>
        </section>
        <section id="agents">
          <h2 className="text-xl tracking-tight">Give your agent the kit</h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
            Start with a working screen. The agent guide explains which parts to
            use, how they fit together and what to verify before shipping.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <CopyButton
              variant="outline"
              showStatus
              value="Read https://ui.bridger.to/llms.txt and https://ui.bridger.to/DESIGN.md. Use the closest working screen, then check narrow layouts, focus and reduced motion."
            >
              Copy prompt
            </CopyButton>
            <Link href="/DESIGN.md">Design rules</Link>
            <Link href="/llms.txt">llms.txt</Link>
          </div>
        </section>
      </div>
    </div>
  )
}
