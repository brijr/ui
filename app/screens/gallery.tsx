"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowUpRightIcon } from "lucide-react"
import { screens } from "@/components/lab/screens/catalog"
import { CopyButton } from "@/components/ui/copy-button"
import { ThemedImage } from "@/components/ui/themed-image"

import styles from "./gallery.module.css"

type Name = (typeof screens)[number]["name"]

type GalleryProps = { sources: Record<Name, string> }

export function Gallery(props: GalleryProps) {
  return (
    <React.Suspense fallback={<Plates {...props} />}>
      <SelectedGallery {...props} />
    </React.Suspense>
  )
}

function SelectedGallery(props: GalleryProps) {
  const params = useSearchParams()
  return <Plates {...props} selection={params.get("screen")} />
}

function select(name: Name) {
  const url = new URL(window.location.href)
  url.searchParams.set("screen", name)
  url.hash = ""
  // Keep a single history entry even when arrowing through the whole set.
  window.history.replaceState(null, "", url)
}

function Plates({
  sources,
  selection,
}: GalleryProps & { selection?: string | null }) {
  const active =
    screens.find((screen) => screen.name === selection) ?? screens[0]
  const { name } = active
  const href = `/screens/${name}`

  return (
    <section id="references" aria-label="Screen studies">
      <div className="divide-y md:hidden">
        {screens.map((item, index) => (
          <div key={item.name} className="flex items-center gap-3 py-3">
            <Link
              href={"/screens/" + item.name}
              prefetch={false}
              aria-label={item.title}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ThemedImage
                light={"/lab/screens/" + item.name + "-light.webp"}
                dark={"/lab/screens/" + item.name + "-dark.webp"}
                width={810}
                height={540}
                alt=""
                fetchPriority={index === 0 ? "high" : undefined}
                className="w-24 shrink-0 min-[375px]:w-28 sm:w-40"
              />
              <span className="grid gap-1 text-sm">
                <span>{item.title}</span>
                <span className="text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")} · {item.profile}
                </span>
              </span>
            </Link>
            <CopyButton
              value={sources[item.name]}
              label={"Copy the code for " + item.title}
            />
          </div>
        ))}
      </div>
      <fieldset className="mt-8 hidden min-w-0 grid-cols-5 gap-x-1 gap-y-4 md:grid xl:flex">
        <legend className="sr-only">Choose a screen to preview</legend>
        {screens.map((item, index) => (
          <label
            key={item.name}
            className={`${styles.leaf} group flex min-w-11 flex-1 cursor-pointer flex-col gap-2 text-muted-foreground hover:text-foreground has-checked:grow-3 has-checked:text-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:gap-3 forced-colors:has-checked:underline forced-colors:has-focus-visible:outline`}
          >
            <input
              type="radio"
              name="screen"
              value={item.name}
              checked={item.name === name}
              onChange={() => select(item.name)}
              className="sr-only"
              aria-label={item.title}
            />
            <span className="relative h-24 overflow-hidden bg-muted sm:h-36 xl:h-76">
              <ThemedImage
                light={`/lab/art/${item.art}`}
                dark={`/lab/art/${item.art}`}
                width={480}
                height={320}
                alt=""
                outline={false}
                className="absolute inset-0 size-full object-cover"
              />
            </span>
            <span className="flex items-center gap-1.5 text-xs group-has-checked:underline group-has-checked:underline-offset-4 sm:text-sm sm:group-has-checked:no-underline">
              <span className="hidden tabular-nums md:inline">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
              <svg
                viewBox="0 0 12 10"
                aria-hidden
                className="hidden w-3 fill-current opacity-0 transition-opacity duration-(--duration-state) group-has-checked:opacity-100 sm:block lg:hidden"
              >
                <path d="M0 2h2v6H0zm3-2h2v6H3zm3 2h2v6H6zm3 2h2v6H9z" />
              </svg>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="mt-8 hidden items-start gap-6 md:grid md:grid-cols-12">
        <div className="flex flex-col items-start gap-4 md:col-span-5">
          <div
            aria-live="polite"
            aria-atomic="true"
            className="flex max-w-84 flex-col gap-1 text-lg leading-6"
          >
            <h2>{active.title}</h2>
            <p className="text-pretty text-muted-foreground">{active.note}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={href}
              prefetch={false}
              className="group inline-flex min-h-11 items-center gap-1 rounded-sm text-sm outline-none hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Open screen
              <ArrowUpRightIcon
                aria-hidden
                strokeWidth={1.5}
                className="size-4 motion-safe:transition-transform motion-safe:group-hover:rotate-45 motion-safe:group-focus-visible:rotate-45 rtl:-scale-x-100 rtl:motion-safe:group-hover:-rotate-45 rtl:motion-safe:group-focus-visible:-rotate-45"
              />
            </Link>
            <CopyButton
              showStatus
              failedLabel="Copy failed"
              key={name}
              value={sources[name]}
              variant="outline"
            >
              Copy code
            </CopyButton>
          </div>
          <dl className="mt-2 flex max-w-96 flex-col gap-4 border-t pt-6 text-sm">
            {active.details.map(([term, detail]) => (
              <div key={term} className="flex flex-col gap-1">
                <dt>{term}</dt>
                <dd className="text-pretty text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Link
          href={href}
          prefetch={false}
          aria-label={`Open ${active.title}`}
          className="block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:col-span-7"
        >
          <ThemedImage
            key={name}
            light={`/lab/screens/${name}-light.webp`}
            dark={`/lab/screens/${name}-dark.webp`}
            alt=""
            width={810}
            height={540}
            className="w-full"
          />
        </Link>
      </div>
    </section>
  )
}
