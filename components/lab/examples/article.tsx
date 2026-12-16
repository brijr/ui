"use client"

import { Link } from "@/components/ui/link"
import { Prose } from "@/components/ui/prose"
import { ShareButton } from "@/components/ui/share-button"
import { ThemedImage } from "@/components/ui/themed-image"

export default function Article({
  title = "What we kept from the old site",
  date = "2026-11-18",
  dateLabel = "November 18, 2026",
  author = "Noor Haddad",
  image = {
    light: "/lab/art/haze-light.jpg",
    dark: "/lab/art/valley-dark.jpg",
  },
}: {
  title?: string
  /** For the `time` element, like `2026-11-18`. */
  date?: string
  dateLabel?: string
  author?: string
  /** One image for each theme. */
  image?: { light: string; dark: string }
}) {
  return (
    <article className="flex flex-col gap-6 rounded-xl border bg-card p-5 text-card-foreground sm:p-6">
      <header className="flex flex-col gap-3">
        <h3 className="text-2xl leading-tight tracking-tight text-balance wrap-break-word">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <p className="min-w-0 flex-1 basis-40">
            {author} ·{" "}
            <time dateTime={date} className="tabular-nums">
              {dateLabel}
            </time>
          </p>
          <ShareButton title={title} variant="outline" size="sm">
            Share
          </ShareButton>
        </div>
      </header>
      <ThemedImage
        light={image.light}
        dark={image.dark}
        alt="Mist over a valley at dawn"
        width={1600}
        height={1000}
        className="aspect-video w-full object-cover"
      />
      {/* Your CMS or MDX output goes inside Prose: plain HTML, no classes. */}
      <Prose className="max-w-prose">
        <p>
          We rebuilt the studio site last spring. The brief was short: load
          fast, read well on a phone, and let the work speak.
        </p>
        <h2>One typeface, one weight</h2>
        <p>
          Every page is set in a single family at regular weight. Size, space
          and color rank the headings, so nothing shouts.
        </p>
        <p>
          The type scale came from the{" "}
          <Link href="https://example.com/type-scale" external>
            type scale calculator
          </Link>{" "}
          we have used for years, and the{" "}
          <Link href="#case-studies" arrow>
            case studies
          </Link>{" "}
          now start with the work, then the words.
        </p>
      </Prose>
    </article>
  )
}
