import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { BrandMark } from "@/components/lab/brand-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { TypeSpecimen } from "@/components/lab/type-specimen"
import { LabSection } from "@/components/lab/section"
import { screens } from "@/components/lab/screens/catalog"
import { LayoutStudy } from "@/components/lab/screens/layout-study"
import s from "@/components/lab/page.module.css"
import { DensityStudy } from "@/components/lab/screens/density-study"
import { Prose } from "@/components/ui/prose"
import { Gallery } from "./gallery"
import { readScreenSource } from "./source"

export const metadata = { title: "Screens" }

export default async function Screens() {
  const sources = await Promise.all(
    screens.map(
      async ({ name }) => [name, await readScreenSource(name)] as const
    )
  )
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <nav
        aria-label="Lab"
        className="flex items-center gap-3 py-4 text-sm sm:gap-6"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 text-base tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <BrandMark className="h-6 w-auto" />
          brijr/ui
        </Link>
        <span className="text-muted-foreground">Screens</span>
        <div className="ms-auto flex items-center gap-4 sm:gap-6">
          {["Layout", "Density", "Typography"].map((title) => (
            <a
              key={title}
              href={`#${title.toLowerCase()}`}
              className="hidden min-h-11 items-center hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex"
            >
              {title}
            </a>
          ))}
          <a
            href="/DESIGN.md"
            className="flex min-h-11 items-center gap-1 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="hidden sm:inline">Design guide</span>
            <span className="sm:hidden">Guide</span>
            <ArrowUpRightIcon
              aria-hidden
              className="size-4 rtl:-scale-x-100"
              strokeWidth={1.5}
            />
          </a>
          <ThemeToggle />
        </div>
      </nav>
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-10 pb-6 sm:pt-16 sm:pb-8">
        <h1 className="text-4xl tracking-tighter sm:text-5xl">
          Screen studies
        </h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          Ten working examples, from photo editing to agent tools.
        </p>
      </header>
      <Gallery
        sources={
          Object.fromEntries(sources) as Record<
            (typeof screens)[number]["name"],
            string
          >
        }
      />
      <div className="mt-16 border-t sm:mt-24">
        <LabSection title="Layout">
          <div className={s.spanAll}>
            <LayoutStudy />
          </div>
        </LabSection>
        <LabSection title="Density">
          <div className={s.spanAll}>
            <DensityStudy />
          </div>
        </LabSection>
        <LabSection title="Typography">
          <div className={s.spanAll}>
            <TypeSpecimen />
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <p className="text-xs text-muted-foreground">
                  Interface · 12–18px
                </p>
                <h3 className="text-lg tracking-tight">Workspace settings</h3>
                <div className="flex flex-col gap-2">
                  <p className="text-base">Notifications</p>
                  <p className="text-sm">
                    Send a Friday summary of new prints to the studio.
                  </p>
                </div>
                <Link
                  className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  href="/screens/settings"
                >
                  See interface type{" "}
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 rtl:rotate-180"
                  />
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-xs text-muted-foreground">Reading · 16/24</p>
                <Prose className="max-w-132">
                  <p>
                    I cut a window in a sheet of paper and held it over the
                    painting. All I could see was a thumb’s width of orange sky
                    and a strip of gray water.
                  </p>
                  <p>I asked Ben to mark the horizon with a pencil.</p>
                </Prose>
                <Link
                  className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  href="/screens/article"
                >
                  See editorial type{" "}
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 rtl:rotate-180"
                  />
                </Link>
              </div>
            </div>
          </div>
        </LabSection>
        <LabSection title="Spacing">
          <div className={s.spanAll}>
            <dl className="flex flex-col gap-3 text-sm">
              {[
                ["Icon and label", 6, "w-1.5"],
                ["Paired actions", 8, "w-2"],
                ["Controls", 12, "w-3"],
                ["Group interior", 16, "w-4"],
                ["Groups", 24, "w-6"],
                ["Sections", 32, "w-8"],
                ["Wide sections", 48, "w-12"],
                ["Editorial break", 64, "w-16"],
                ["Wide editorial break", 96, "w-24"],
              ].map(([label, px, width]) => (
                <div key={label} className="flex items-center gap-3">
                  <dt className="w-40">{label}</dt>
                  <dd className="flex items-center gap-4">
                    <span className="w-10 text-end text-muted-foreground tabular-nums">
                      {px}px
                    </span>
                    <span className="w-24" aria-hidden>
                      <span
                        className={`block h-1.5 rounded-sm bg-control ${width}`}
                      />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </LabSection>
      </div>
    </div>
  )
}
