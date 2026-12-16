import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRightIcon } from "lucide-react"

import { LabPage } from "@/components/lab/chrome"
import {
  ColorTokens,
  ElevationLevels,
  FocusRings,
  IconSizes,
  MotionTokens,
  RadiusScale,
} from "@/components/lab/foundations"
import { LabSection } from "@/components/lab/section"
import { DensityStudy } from "@/components/lab/screens/density-study"
import { LayoutStudy } from "@/components/lab/screens/layout-study"
import { TypeSpecimen } from "@/components/lab/type-specimen"
import s from "@/components/lab/page.module.css"
import { Prose } from "@/components/ui/prose"

export const metadata: Metadata = {
  title: "Foundations",
  description:
    "The grid, control sizes, type, spacing, color, depth and motion every screen is built on.",
}

const headings = [
  "Layout",
  "Density",
  "Typography",
  "Icons",
  "Spacing",
  "Color",
  "Radius",
  "Elevation",
  "Motion",
  "Focus",
]

const spacing = [
  ["Icon and label", 6, "w-1.5"],
  ["Paired actions", 8, "w-2"],
  ["Controls", 12, "w-3"],
  ["Group interior", 16, "w-4"],
  ["Groups", 24, "w-6"],
  ["Sections", 32, "w-8"],
  ["Wide sections", 48, "w-12"],
  ["Editorial break", 64, "w-16"],
  ["Wide editorial break", 96, "w-24"],
] as const

function SeeLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      href={href}
    >
      {children}
      <ArrowRightIcon aria-hidden className="size-4 rtl:rotate-180" />
    </Link>
  )
}

export default function Foundations() {
  return (
    <LabPage
      href="/foundations"
      title="Foundations"
      headings={headings}
      lead={
        <>
          The grid, control sizes, type, spacing, color, depth and motion every
          screen is built on. The{" "}
          <a
            href="/DESIGN.md"
            className="text-foreground underline decoration-brand underline-offset-4"
          >
            design guide
          </a>{" "}
          explains each rule.
        </>
      }
    >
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
              <div className="flex flex-col gap-1 text-sm leading-snug">
                <p>Notifications</p>
                <p className="text-pretty text-muted-foreground">
                  Send a Friday summary of new prints to the studio.
                </p>
              </div>
              <SeeLink href="/screens/settings">See interface type</SeeLink>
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
              <SeeLink href="/screens/article">See editorial type</SeeLink>
            </div>
          </div>
        </div>
      </LabSection>
      <LabSection title="Icons">
        <div className={s.spanAll}>
          <IconSizes />
        </div>
      </LabSection>
      <LabSection title="Spacing">
        <div className={s.spanAll}>
          <dl className="flex flex-col gap-3 text-sm">
            {spacing.map(([label, px, width]) => (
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
      <LabSection title="Color">
        <div className={s.spanAll}>
          <ColorTokens />
        </div>
      </LabSection>
      <LabSection title="Radius">
        <div className={s.spanAll}>
          <RadiusScale />
        </div>
      </LabSection>
      <LabSection title="Elevation">
        <div className={s.spanAll}>
          <ElevationLevels />
        </div>
      </LabSection>
      <LabSection title="Motion">
        <div className={s.spanAll}>
          <MotionTokens />
        </div>
      </LabSection>
      <LabSection title="Focus">
        <div className={s.spanAll}>
          <FocusRings />
        </div>
      </LabSection>
    </LabPage>
  )
}
