"use client"

import * as React from "react"
import {
  BookOpenIcon,
  CodeIcon,
  FileTextIcon,
  LifeBuoyIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react"

import { art } from "@/components/lab/example-image"
import Article from "@/components/lab/examples/article"
import SiteNav, { type NavLink } from "@/components/lab/examples/site-nav"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { Marquee } from "@/components/ui/marquee"
import {
  MobileNav,
  MobileNavContent,
  MobileNavFooter,
  MobileNavGroup,
  MobileNavLabel,
  MobileNavLink,
  MobileNavTitle,
  MobileNavTrigger,
} from "@/components/ui/mobile-nav"
import { Prose } from "@/components/ui/prose"
import { ShareButton } from "@/components/ui/share-button"
import { SiteHeader } from "@/components/ui/site-header"
import { SkipLink } from "@/components/ui/skip-link"
import {
  ThemeToggle,
  type ColorSchemeChoice,
} from "@/components/ui/theme-toggle"
import { ThemedImage } from "@/components/ui/themed-image"
import { Video, YouTubeEmbed } from "@/components/ui/video"

import type { Dataset, StressFixture } from "./types"

/** Website parts: header, mobile nav, links, prose, media and marquee. */

/* ------------------------------------------------------------------------ */
/* Helpers                                                                  */
/* ------------------------------------------------------------------------ */

function by<T>(data: Dataset, sets: Record<Dataset, T>): T {
  return sets[data]
}

function Row({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className ?? "flex min-w-0 flex-col gap-2"}>
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

/**
 * The part at the width it usually gets and at 320px. Children get a key per
 * width, so ids stay unique.
 */
function Widths({
  real,
  className = "w-full max-w-md",
  children,
}: {
  /** What the usual width is, shown above it. */
  real: string
  className?: string
  children: (width: "real" | "320") => React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <Row label={real} className={`flex min-w-0 flex-col gap-2 ${className}`}>
        {children("real")}
      </Row>
      <Row
        label="w-80 (320px)"
        className="flex w-80 max-w-full min-w-0 flex-col gap-2"
      >
        {children("320")}
      </Row>
    </div>
  )
}

const longUrl =
  "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved"
const longEmail =
  "bartholomew.fitzgerald@northwind-industries-holdings.example.com"

/* ------------------------------------------------------------------------ */
/* Link                                                                     */
/* ------------------------------------------------------------------------ */

type Piece =
  | string
  | {
      text: string
      href: string
      external?: boolean
      arrow?: boolean
      variant?: "default" | "muted"
    }

type FooterLink = { label: string; href: string; external?: boolean }

function linkCopy(data: Dataset): {
  paragraph: Piece[]
  rtl: Piece[] | null
  footer: FooterLink[]
} {
  return by(data, {
    demo: {
      paragraph: [
        "Work In Progress is a studio run by ",
        { text: "Bridger Tower", href: "https://example.com", external: true },
        ". Recent work is on the ",
        { text: "work page", href: "#link", arrow: true },
        ", and the kit itself is ",
        { text: "documented here", href: "#link" },
        ".",
      ],
      rtl: null,
      footer: [
        { label: "Privacy", href: "#link" },
        { label: "Terms", href: "#link" },
        { label: "Status", href: "https://example.com", external: true },
      ],
    },
    worst: {
      paragraph: [
        "Questions about the invoice go to ",
        { text: longEmail, href: `mailto:${longEmail}` },
        ". The thread is at ",
        { text: longUrl, href: longUrl, external: true },
        ", and the ",
        { text: "Datenschutzbestimmungen", href: "#link", arrow: true },
        " and ",
        {
          text: "Allgemeine Geschäftsbedingungen für Unternehmenskunden",
          href: "https://example.com/agb",
          external: true,
        },
        " apply. Ask ",
        { text: "J", href: "#link" },
        " for access.",
      ],
      rtl: [
        "اقرأ ",
        {
          text: "سياسة الخصوصية وشروط الاستخدام الخاصة بالشركة",
          href: "https://example.com/ar/privacy",
          external: true,
        },
        " قبل المتابعة، ثم ",
        { text: "الأعمال المختارة", href: "#link", arrow: true },
        ".",
      ],
      footer: [
        { label: "Privacy", href: "#link" },
        {
          label: "Paramètres de confidentialité et de sécurité",
          href: "#link",
        },
        { label: longEmail, href: `mailto:${longEmail}` },
        {
          label: "Rechtsschutzversicherungsgesellschaften",
          href: "https://example.com/rechtsschutz",
          external: true,
        },
        { label: "J", href: "#link" },
        { label: "سياسة الخصوصية", href: "#link" },
      ],
    },
    empty: {
      // A CMS link whose label was never filled in.
      paragraph: [
        "Read the ",
        { text: "", href: "#link", arrow: true },
        " before you start.",
      ],
      rtl: null,
      footer: [],
    },
    one: {
      paragraph: [{ text: "J", href: "#link", arrow: true }],
      rtl: null,
      footer: [{ label: "J", href: "#link" }],
    },
    huge: {
      paragraph: Array.from({ length: 24 }, (_, index): Piece[] => [
        { text: `Release ${index + 1}`, href: "#link", arrow: index % 3 === 0 },
        index === 23 ? "." : ", ",
      ]).flat(),
      rtl: null,
      footer: Array.from({ length: 40 }, (_, index) => ({
        label:
          index % 7 === 3
            ? "Paramètres de confidentialité et de sécurité"
            : `Page ${(index + 1).toLocaleString("en-US")}`,
        href: "#link",
        external: index % 5 === 4,
      })),
    },
  })
}

function Sentence({ pieces, rtl }: { pieces: Piece[]; rtl?: boolean }) {
  return (
    <p
      dir={rtl ? "rtl" : undefined}
      lang={rtl ? "ar" : undefined}
      className="text-sm text-pretty"
    >
      {pieces.map((piece, index) =>
        typeof piece === "string" ? (
          <React.Fragment key={index}>{piece}</React.Fragment>
        ) : (
          <Link
            key={index}
            href={piece.href}
            external={piece.external}
            arrow={piece.arrow}
            variant={piece.variant}
          >
            {piece.text}
          </Link>
        )
      )}
    </p>
  )
}

function LinkFixture({ data }: { data: Dataset }) {
  const copy = linkCopy(data)
  return (
    <Widths real="w-full max-w-md (the lab column)">
      {() => (
        <>
          <Sentence pieces={copy.paragraph} />
          {copy.rtl ? <Sentence pieces={copy.rtl} rtl /> : null}
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-4 gap-y-2 text-sm"
          >
            {copy.footer.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                variant="muted"
                external={item.external}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Prose                                                                    */
/* ------------------------------------------------------------------------ */

function DemoArticle() {
  return (
    <>
      <h1>Field notes from a slower website</h1>
      <p>
        We rebuilt the studio site last spring. The brief was short: load fast,
        read well on a phone, and let the work speak. This is what we kept and{" "}
        <a href="#prose">what we cut</a>.
      </p>
      <h2>What we kept</h2>
      <ul>
        <li>One typeface, at regular weight</li>
        <li>
          A <code>prefers-reduced-motion</code> check on every animation
        </li>
      </ul>
      <blockquote>
        <p>The fastest request is the one you never make.</p>
      </blockquote>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- what an MDX renderer outputs */}
        <img
          src={art.thistle.src}
          alt={art.thistle.alt}
          width={art.thistle.width / 2}
          height={art.thistle.height / 2}
        />
        <figcaption>
          The new home page leads with a single photograph.
        </figcaption>
      </figure>
      <table>
        <thead>
          <tr>
            <th>Page</th>
            <th align="right">Before</th>
            <th align="right">After</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Home</td>
            <td align="right">2.4 MB</td>
            <td align="right">310 KB</td>
          </tr>
        </tbody>
      </table>
      <pre>
        <code>{"npm run build\nnpm run start"}</code>
      </pre>
    </>
  )
}

const wideColumns = [
  "Region",
  "Kundenreferenz",
  "Vertragsbeginn",
  "Monatlicher Umsatz",
  "Jährlicher Umsatz",
  "Kündigungsfrist",
  "Ansprechpartnerin",
  "Status",
]

const wideRows = [
  [
    "EMEA",
    "Rechtsschutzversicherungsgesellschaften GmbH",
    "2026-01-01",
    "€ 12.345.678,90",
    "€ 148.148.146,80",
    "3 Monate",
    "Aleksandra Wiśniewska-Kowalczyk",
    "Aktiv",
  ],
  [
    "APAC",
    "王秀英设计工作室",
    "2026-03-15",
    "€ 0,00",
    "€ 0,00",
    "—",
    "J",
    "Pausiert",
  ],
  [
    "MENA",
    "مؤسسة نور الهدى للتصميم",
    "2025-12-31",
    "€ 1.284,00",
    "€ 15.408,00",
    "1 Monat",
    longEmail,
    "Gekündigt zum 31. Dezember",
  ],
]

function WorstArticle({ id }: { id: string }) {
  return (
    <>
      <h1 id={`${id}-title`}>
        Rechtsschutzversicherungsgesellschaften im Vergleich:
        Datenschutzgrundverordnungskonformität 2026
      </h1>
      <p>
        Read the whole thread at {longUrl} before you reply. Questions go to{" "}
        <a href={`mailto:${longEmail}`}>{longEmail}</a>, or{" "}
        <a href={longUrl}>{longUrl}</a>.
      </p>
      <p dir="rtl" lang="ar">
        يبدأ كل مشروع بقراءة متأنية للموجز.{" "}
        <a href="#prose">اقرأ دليل الأسلوب</a> قبل أن تبدأ، ثم راجع{" "}
        <code>useWorkspaceSettings</code> في المستودع.
      </p>
      <h2 id={`${id}-fr`}>
        <a href={`#${id}-fr`}>
          Paramètres de confidentialité et de sécurité pour les administrateurs
          d’espace de travail
        </a>
      </h2>
      <p>
        Literal markup stays text: <code>{"<script>alert(1)</script>"}</code>,{" "}
        {"&amp;"}, {"**not bold**"} and {"<b>not bold either</b>"}. Call{" "}
        <code>
          useWorkspaceNotificationPreferencesQueryWithOptimisticUpdates()
        </code>{" "}
        once per page, then press <kbd>Strg</kbd> + <kbd>Umschalttaste</kbd> +{" "}
        <kbd>K</kbd>.
      </p>
      <pre>
        <code>
          {`const shareUrl = "${longUrl}&highlight=true&utm_source=newsletter&utm_medium=email" // the link every unresolved thread gets\n\nfetch(shareUrl)`}
        </code>
      </pre>
      <ul>
        <li>
          Benachrichtigungseinstellungen für Arbeitsbereichsadministratoren, die
          mehr als einen Arbeitsbereich verwalten
          <ol>
            <li>
              Level two: {longEmail}
              <ul>
                <li>Level three: Rechtsschutzversicherungsgesellschaften</li>
                <li>
                  <input type="checkbox" defaultChecked disabled /> A task item
                  that wraps onto a second line at narrow widths, like this one
                </li>
              </ul>
            </li>
            <li>
              <p>A loose item with a paragraph.</p>
              <p>And a second paragraph under it.</p>
            </li>
          </ol>
        </li>
        <li>J</li>
      </ul>
      <blockquote>
        <p>
          We measured every page on a mid-range phone over a throttled
          connection, and the numbers below are what a visitor in rural
          Pomerania actually waits for.
        </p>
        <p>
          Christopher Alexander Montgomery III, Senior Product Design Engineer,
          Platform Infrastructure
        </p>
      </blockquote>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- what an MDX renderer outputs */}
        <img
          src={art.marshStrip.src}
          alt="A painted marsh, as a 4000 by 200 strip"
          width={art.marshStrip.width}
          height={art.marshStrip.height}
        />
        <figcaption>
          A 4000×200 panorama.
          IMG_20250914_183022_HDR_panorama_edited_edited.HEIC, exported from the
          camera without a crop.
        </figcaption>
      </figure>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- what an MDX renderer outputs */}
        <img
          src={art.alleyStrip.src}
          alt="A painted alley, as a 200 by 4000 strip"
          width={art.alleyStrip.width}
          height={art.alleyStrip.height}
        />
        <figcaption>A 200×4000 full-page screenshot.</figcaption>
      </figure>
      <h3 id={`${id}-numbers`}>Die Zahlen</h3>
      <table>
        <thead>
          <tr>
            {wideColumns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {wideRows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <figure>
        <iframe
          title="Map of the Northwind offices"
          width={640}
          height={360}
          srcDoc="<p style='font:14px system-ui;margin:16px'>An embedded map, 640 by 360, as a CMS pastes it.</p>"
        />
        <figcaption>
          An embed pasted from the map provider, 640 by 360.
        </figcaption>
      </figure>
      <h4 id={`${id}-h4`}>Anmerkungen zur Methodik und zu den Datenquellen</h4>
      <h5 id={`${id}-h5`}>Fußnoten</h5>
      <h6 id={`${id}-h6`}>Quellen</h6>
      <hr />
      <p>
        <del>
          Das alte Kündigungsformular unter <code>/kuendigung</code>
        </del>{" "}
        ist entfernt.
      </p>
    </>
  )
}

function HugeArticle() {
  return Array.from({ length: 40 }, (_, index) => (
    <React.Fragment key={index}>
      <h2>Section {index + 1}</h2>
      <p>
        Paragraph {index + 1} of a long changelog. Invoices now page by cursor,
        amounts are in cents and dates are ISO strings like{" "}
        <code>2026-10-16</code>.
      </p>
      <ul>
        <li>Item one</li>
        <li>Item two</li>
      </ul>
    </React.Fragment>
  ))
}

function ProseFixture({ data }: { data: Dataset }) {
  return (
    <Widths real="max-w-prose (an article)" className="w-full max-w-prose">
      {(width) => (
        <Prose render={<article />}>
          {by(data, {
            demo: <DemoArticle />,
            worst: <WorstArticle id={`prose-${width}`} />,
            empty: null,
            one: <p>J</p>,
            huge: <HugeArticle />,
          })}
        </Prose>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Marquee                                                                  */
/* ------------------------------------------------------------------------ */

const clients = [
  "Northwind",
  "Halcyon",
  "Juniper & Co",
  "Atlas Freight",
  "Meridian",
  "Copperline",
]

function marqueeItems(data: Dataset) {
  return by(data, {
    demo: clients,
    worst: [
      "Northwind Industries Holdings",
      "J",
      "Kostenloser Versand für alle Bestellungen über 50 € bis zum 31. Dezember – gilt nicht für Sperrgut",
      "王秀英设计工作室",
      "مؤسسة نور الهدى للتصميم",
      "Đặng Thị Ngọc Hân Studio",
      "Rechtsschutzversicherungsgesellschaften",
      "🦊 Fox & Co",
    ],
    empty: [],
    one: ["Now booking for spring"],
    huge: Array.from(
      { length: 30 },
      (_, index) => `${clients[index % clients.length]} ${index + 1}`
    ),
  })
}

function quoteItems(data: Dataset) {
  return by(data, {
    demo: [
      {
        text: "We shipped the redesign in a week and nobody had to ask where anything went.",
        by: "Ana Ruiz, Northwind",
      },
      {
        text: "It reads like a magazine on a phone. That was the whole brief.",
        by: "Lena Park, Meridian",
      },
    ],
    worst: [
      {
        text: "Wir haben den Relaunch in einer Woche ausgeliefert, und niemand musste fragen, wo etwas zu finden ist. Die Seiten laden, bevor ich mit dem Klicken fertig bin, und unsere Absprungrate ist um ein Drittel gesunken – auf allen Geräten, auch auf dem alten Tablet in der Werkstatt.",
        by: "Aleksandra Wiśniewska-Kowalczyk, Leiterin Digitales, Rechtsschutzversicherungsgesellschaften GmbH",
      },
      { text: "👍", by: "J" },
      {
        text: "يبدو الموقع كمجلة على الهاتف. هذا كان الموجز كله.",
        by: "نور الهدى عبد الرحمن",
      },
    ],
    empty: [],
    one: [{ text: "Fast.", by: "J" }],
    huge: Array.from({ length: 30 }, (_, index) => ({
      text: `Quote ${index + 1}: the pages load before I finish clicking.`,
      by: `Customer ${index + 1}`,
    })),
  })
}

function MarqueeFixture({ data }: { data: Dataset }) {
  const items = marqueeItems(data)
  const quotes = quoteItems(data)
  return (
    <Widths real="w-full (a landing page)" className="w-full">
      {() => (
        <>
          <Row label="logos · fade">
            <Marquee fade className="w-full">
              {items.map((name, index) => (
                <span
                  key={index}
                  className="text-base tracking-tight whitespace-nowrap text-muted-foreground"
                >
                  {name}
                </span>
              ))}
            </Marquee>
          </Row>
          <Row label="quotes · gap=sm">
            <Marquee fade speed={30} gap="sm" className="w-full">
              {quotes.map((quote, index) => (
                <figure
                  key={index}
                  className="flex w-72 flex-col gap-3 rounded-xl bg-muted/50 p-4 text-sm wrap-break-word"
                >
                  <blockquote className="text-pretty">{quote.text}</blockquote>
                  <figcaption className="text-muted-foreground">
                    {quote.by}
                  </figcaption>
                </figure>
              ))}
            </Marquee>
          </Row>
          <Row label="links · reverse">
            <Marquee reverse className="w-full">
              {items.map((name, index) => (
                <a
                  key={index}
                  href="#marquee"
                  className="rounded-sm text-sm whitespace-nowrap underline decoration-brand underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {name}
                </a>
              ))}
            </Marquee>
          </Row>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Mobile nav                                                               */
/* ------------------------------------------------------------------------ */

type MenuLink = {
  label: string
  icon?: LucideIcon
  current?: boolean
  disabled?: boolean
}
type MenuGroup = { label?: string; links: MenuLink[]; groups?: MenuGroup[] }
type Menu = { title: string; groups: MenuGroup[]; footer: string[] }

function menu(data: Dataset): Menu {
  return by(data, {
    demo: {
      title: "Acme",
      groups: [
        {
          links: [
            { label: "Product" },
            { label: "Pricing", current: true },
            { label: "Customers" },
            { label: "Changelog" },
          ],
        },
      ],
      footer: ["Sign in", "Start free"],
    },
    worst: {
      title: "Northwind Industries Holdings — Kundenportal für Geschäftskunden",
      groups: [
        {
          links: [
            { label: "Startseite" },
            { label: "Produkte und Lösungen für Unternehmen jeder Größe" },
            { label: "Preise" },
          ],
        },
        {
          label: "Ressourcen und Unterstützung für Teams jeder Größe",
          links: [
            { label: "Dokumentation", icon: BookOpenIcon },
            {
              label: "Rechtsschutzversicherungsgesellschaften",
              icon: FileTextIcon,
            },
            {
              label: "https://status.northwind-industries-holdings.example.com",
              icon: LifeBuoyIcon,
            },
            {
              label:
                "Sicherheit, Compliance und die Auftragsverarbeitungsvereinbarung",
              icon: ShieldCheckIcon,
              current: true,
            },
          ],
          groups: [
            {
              label: "Entwickler",
              links: [
                { label: "API-Referenz", icon: CodeIcon },
                { label: "Webhooks" },
                { label: "Datenschutzgrundverordnungskonformität" },
              ],
            },
          ],
        },
        {
          label: "Entreprise",
          links: [
            { label: "À propos de nous" },
            { label: "Carrières (nous recrutons !)" },
            { label: "Paramètres de confidentialité et de sécurité" },
            { label: "Presse (bientôt)", disabled: true },
            { label: "J" },
          ],
        },
      ],
      footer: [
        "Anmelden als Aleksandra Wiśniewska-Kowalczyk",
        "Kostenlos testen – 30 Tage, ohne Kreditkarte",
      ],
    },
    empty: { title: "", groups: [], footer: [] },
    one: {
      title: "Acme",
      groups: [{ links: [{ label: "Home" }] }],
      footer: [],
    },
    huge: {
      title: "Docs",
      groups: Array.from({ length: 6 }, (_, group) => ({
        label: `Chapter ${group + 1}`,
        links: Array.from({ length: 10 }, (_, index) => ({
          label: `Page ${group * 10 + index + 1}: notes from week ${index + 1}`,
          current: group === 0 && index === 0,
        })),
      })),
      footer: ["Sign in", "Start free"],
    },
  })
}

function MenuGroups({ groups }: { groups: MenuGroup[] }) {
  return groups.map((group, index) => (
    <MobileNavGroup key={index}>
      {group.label ? <MobileNavLabel>{group.label}</MobileNavLabel> : null}
      {group.links.map((link, linkIndex) => (
        <MobileNavLink
          key={linkIndex}
          href={link.disabled ? undefined : "#mobile-nav"}
          aria-current={link.current ? "page" : undefined}
          aria-disabled={link.disabled || undefined}
        >
          {link.icon ? <link.icon aria-hidden="true" /> : null}
          {link.label}
        </MobileNavLink>
      ))}
      {group.groups ? <MenuGroups groups={group.groups} /> : null}
    </MobileNavGroup>
  ))
}

function MobileNavFixture({ data }: { data: Dataset }) {
  const content = menu(data)
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* `breakpoint={null}` keeps it open at any width, so it opens at 1440 too. */}
      <MobileNav breakpoint={null}>
        <MobileNavTrigger variant="outline" data-testid="mobile-nav-open" />
        <MobileNavContent
          title={
            content.title ? (
              <MobileNavTitle>{content.title}</MobileNavTitle>
            ) : undefined
          }
        >
          <MenuGroups groups={content.groups} />
          {content.footer.length ? (
            <MobileNavFooter>
              {content.footer.map((label, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? "outline" : "default"}
                >
                  {label}
                </Button>
              ))}
            </MobileNavFooter>
          ) : null}
        </MobileNavContent>
      </MobileNav>
      <MobileNav breakpoint={null} side="start">
        <MobileNavTrigger variant="outline" size="sm">
          {data === "worst" ? "Menü und Kontoeinstellungen" : "Menu"}
        </MobileNavTrigger>
        <MobileNavContent>
          <MenuGroups groups={content.groups} />
        </MobileNavContent>
      </MobileNav>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Site header                                                              */
/* ------------------------------------------------------------------------ */

type Header = {
  name: string
  links: string[]
  current: string
  cta: string
}

const germanLinks = [
  "Produkte",
  "Lösungen",
  "Preise",
  "Kundenreferenzen",
  "Dokumentation",
  "Unternehmen",
  "Karriere",
  "Kontakt",
]

function header(data: Dataset): Header {
  return by(data, {
    demo: {
      name: "Acme",
      links: ["Work", "Writing", "About"],
      current: "Work",
      cta: "Contact",
    },
    worst: {
      name: "Northwind Industries Holdings",
      links: germanLinks,
      current: "Kundenreferenzen",
      cta: "Kostenlose Testversion starten",
    },
    empty: { name: "", links: [], current: "", cta: "" },
    one: { name: "J", links: ["Work"], current: "Work", cta: "Go" },
    huge: {
      name: "Acme",
      links: Array.from({ length: 15 }, (_, index) => `Section ${index + 1}`),
      current: "Section 1",
      cta: "Contact",
    },
  })
}

function SiteHeaderFixture({ data }: { data: Dataset }) {
  const copy = header(data)
  const links: NavLink[] = copy.links.map((label) => ({
    label,
    href: "#site-header",
  }))

  return (
    <div className="flex flex-col gap-8">
      <Row label="composed like the lab demo · md: breakpoint · CTA">
        <div className="overflow-hidden rounded-xl border">
          <SiteHeader>
            <div className="flex min-h-14 items-center gap-6 px-4 py-2">
              <a href="#site-header" className="text-base tracking-tight">
                {copy.name}
              </a>
              <nav
                aria-label="Main"
                className="hidden flex-wrap items-center gap-x-5 gap-y-1 md:flex"
              >
                {copy.links.map((label) => (
                  <a
                    key={label}
                    href="#site-header"
                    aria-current={label === copy.current ? "page" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="ms-auto flex shrink-0 items-center gap-2">
                {copy.cta ? (
                  <Button size="sm" className="hidden md:inline-flex">
                    {copy.cta}
                  </Button>
                ) : null}
                <MobileNav>
                  <MobileNavTrigger className="md:hidden" />
                  <MobileNavContent>
                    {copy.links.map((label) => (
                      <MobileNavLink
                        key={label}
                        href="#site-header"
                        aria-current={
                          label === copy.current ? "page" : undefined
                        }
                      >
                        {label}
                      </MobileNavLink>
                    ))}
                    {copy.cta ? (
                      <MobileNavFooter>
                        <Button>{copy.cta}</Button>
                      </MobileNavFooter>
                    ) : null}
                  </MobileNavContent>
                </MobileNav>
              </div>
            </div>
          </SiteHeader>
        </div>
      </Row>
      <Widths real="w-full (examples/site-nav)" className="w-full">
        {() => (
          <SiteNav name={copy.name} links={links} current={copy.current} />
        )}
      </Widths>
      <Row label="data-scrolled · render={<div />}">
        <div className="overflow-hidden rounded-xl border">
          <SiteHeader data-scrolled render={<div />}>
            <div className="flex h-14 items-center px-4 text-base tracking-tight">
              {copy.name}
            </div>
          </SiteHeader>
        </div>
      </Row>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Share button                                                             */
/* ------------------------------------------------------------------------ */

function shareCopy(data: Dataset) {
  return by(data, {
    demo: {
      title: "What we kept from the old site",
      host: "ui.bridger.to",
      url: "https://ui.bridger.to/lab/share-button" as string | undefined,
      label: "Share",
      author: "Noor Haddad",
      date: "November 18, 2026",
      count: 1,
    },
    worst: {
      title:
        "Rechtsschutzversicherungsgesellschaften im Vergleich: Datenschutzgrundverordnungskonformität 2026",
      host: "blog.northwind-industries-holdings.example.com",
      // A CMS gives the post's path, not its full address.
      url: "/writing/rechtsschutzversicherungsgesellschaften-im-vergleich-2026",
      label: "Partager l’article",
      author:
        "Aleksandra Wiśniewska-Kowalczyk and Christopher Alexander Montgomery III",
      date: "18. November 2026",
      count: 1,
    },
    empty: {
      title: "",
      host: "",
      // A post whose canonical URL was never filled in.
      url: "",
      label: "Share",
      author: "",
      date: "",
      count: 1,
    },
    one: {
      title: "J",
      host: "j.test",
      url: undefined,
      label: "Share",
      author: "Jo",
      date: "Today",
      count: 1,
    },
    huge: {
      title: "Release notes",
      host: "ui.bridger.to",
      url: `${longUrl}&${Array.from({ length: 24 }, (_, index) => `utm_param_${index}=newsletter-december-2026`).join("&")}`,
      label: "Share",
      author: "Noor Haddad",
      date: "November 18, 2026",
      count: 24,
    },
  })
}

/** Skips the share sheet, so the fixture shows the copy fallback. */
function withoutShareSheet() {
  if (!("share" in navigator)) return
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: undefined,
  })
  setTimeout(() => Reflect.deleteProperty(navigator, "share"))
}

function ShareButtonFixture({ data }: { data: Dataset }) {
  const copy = shareCopy(data)
  const [copied, setCopied] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-8">
      <Widths real="w-full max-w-md (the lab demo's card)">
        {() => (
          <>
            {/* The lab demo's row: it wraps, so the button drops below. */}
            {Array.from({ length: copy.count }, (_, index) => (
              <div
                key={index}
                className="flex w-full flex-wrap items-center justify-between gap-3"
              >
                <div className="grid min-w-0 gap-1 wrap-anywhere">
                  <span className="text-sm">{copy.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {copy.host}
                  </span>
                </div>
                <ShareButton
                  url={copy.url}
                  title={copy.title}
                  variant="outline"
                  size="sm"
                  onClick={withoutShareSheet}
                  onCopied={setCopied}
                  data-testid="share-text"
                >
                  {copy.label}
                </ShareButton>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-2">
              {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map(
                (size) => (
                  <ShareButton
                    key={size}
                    url={copy.url}
                    title={copy.title}
                    size={size}
                    label={copy.label}
                    onClick={withoutShareSheet}
                    onCopied={setCopied}
                  />
                )
              )}
            </div>
          </>
        )}
      </Widths>
      <output
        data-testid="share-copied"
        className="font-mono text-xs break-all text-muted-foreground"
      >
        {copied === null ? "Nothing copied yet." : `Copied: “${copied}”`}
      </output>
      {data === "worst" ? (
        <Widths
          real="w-full max-w-xl (examples/article)"
          className="w-full max-w-xl"
        >
          {() => (
            <Article
              title={copy.title}
              author={copy.author}
              date="2026-11-18"
              dateLabel={copy.date}
              image={{ light: art.themed.light, dark: "" }}
            />
          )}
        </Widths>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Skip link                                                                */
/* ------------------------------------------------------------------------ */

function skipCopy(data: Dataset) {
  return by(data, {
    demo: {
      label: undefined as string | undefined,
      target: "main",
      fixedTarget: "skip-main-real",
      encode: true,
    },
    worst: {
      label: "Direkt zum Hauptinhalt springen",
      // A slugger's id for a German heading, percent-encoded in the href.
      target: "übersicht-der-inhalte",
      // An id from a CMS title, pasted into the href as it is.
      fixedTarget: "rabatt-100%-sicher",
      encode: false,
    },
    empty: {
      label: undefined,
      target: "main",
      fixedTarget: "skip-main-real",
      encode: true,
    },
    one: {
      label: "Skip",
      target: "m",
      fixedTarget: "skip-m-real",
      encode: true,
    },
    huge: {
      label:
        "Passer directement au contenu principal, sans parcourir la navigation, la recherche et les raccourcis de l’espace de travail Northwind Industries Holdings",
      target: "contenu-principal",
      fixedTarget: "skip-contenu-principal-real",
      encode: true,
    },
  })
}

function SkipLinkFixture({ data }: { data: Dataset }) {
  const copy = skipCopy(data)
  return (
    <div className="flex flex-col gap-8">
      {/* The real one: hidden until it has focus, then pinned to the window. */}
      <SkipLink
        href={`#${copy.encode ? encodeURIComponent(copy.fixedTarget) : copy.fixedTarget}`}
        data-testid="skip-fixed"
      >
        {copy.label}
      </SkipLink>
      <Widths real="w-full max-w-lg (the lab demo)" className="w-full max-w-lg">
        {(width) => {
          const id = `skip-${copy.target}-${width}`
          return (
            <>
              <div className="relative w-full overflow-hidden rounded-xl border bg-card">
                <SkipLink
                  href={`#${encodeURIComponent(id)}`}
                  className="absolute"
                  data-testid={`skip-absolute-${width}`}
                >
                  {copy.label}
                </SkipLink>
                <header className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
                  <p className="text-sm">Acme</p>
                  <nav aria-label="Demo" className="flex flex-wrap gap-1">
                    {["Work", "About", "Journal"].map((item) => (
                      <Button key={item} variant="ghost" size="sm">
                        {item}
                      </Button>
                    ))}
                  </nav>
                </header>
                <div
                  id={id}
                  className="flex flex-col items-start gap-3 p-4 outline-none focus:bg-muted/50"
                >
                  <p className="text-sm text-pretty text-muted-foreground">
                    The main content.
                  </p>
                </div>
              </div>
              <div className="relative">
                <SkipLink
                  href={`#${encodeURIComponent(id)}`}
                  className="static not-focus:not-sr-only"
                >
                  {copy.label}
                </SkipLink>
              </div>
            </>
          )
        }}
      </Widths>
      <div id={copy.fixedTarget} className="sr-only">
        The real link’s target.
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Theme toggle                                                             */
/* ------------------------------------------------------------------------ */

function LocalToggle({
  defaultValue,
  ...props
}: Omit<
  React.ComponentProps<typeof ThemeToggle>,
  "value" | "resolvedValue" | "onValueChange"
> & { defaultValue?: string }) {
  const [value, setValue] = React.useState<string | undefined>(defaultValue)
  const resolved =
    value === "light" || value === "dark" ? value : (undefined as undefined)
  return (
    <ThemeToggle
      value={value}
      resolvedValue={resolved}
      onValueChange={(next: ColorSchemeChoice) => setValue(next)}
      {...props}
    />
  )
}

function themeCopy(data: Dataset) {
  return by(data, {
    demo: {
      text: "Dark mode",
      label: "Dark mode",
      value: "light" as string | undefined,
      name: "Acme",
    },
    worst: {
      text: "Activer le mode sombre",
      label: "Dunkles Erscheinungsbild",
      // A custom next-themes theme the toggle doesn't know.
      value: "high-contrast",
      name: "Northwind Industries Holdings",
    },
    // Before the app knows the scheme.
    empty: {
      text: "Dark mode",
      label: "Dark mode",
      value: undefined,
      name: "",
    },
    one: { text: "D", label: "D", value: "dark", name: "J" },
    huge: {
      text: "Dark mode",
      label: "Dark mode",
      value: "system",
      name: "Acme",
    },
  })
}

function ThemeToggleFixture({ data }: { data: Dataset }) {
  const copy = themeCopy(data)
  return (
    <Widths real="w-full max-w-md">
      {() => (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map(
              (size) => (
                <LocalToggle
                  key={size}
                  size={size}
                  label={copy.label}
                  defaultValue={copy.value}
                />
              )
            )}
            <LocalToggle
              variant="outline"
              label={copy.label}
              defaultValue={copy.value}
            />
            <LocalToggle
              label={copy.label}
              disabled
              defaultValue={copy.value}
            />
            <LocalToggle variant="outline" defaultValue={copy.value}>
              {copy.text}
            </LocalToggle>
          </div>
          {/* The actions of examples/site-nav: the toggle beside the name,
              which wraps rather than pushing the toggle out. */}
          <div className="flex min-h-14 items-center gap-6 rounded-xl border px-4 py-2">
            <span className="text-base tracking-tight">{copy.name}</span>
            <div className="ms-auto flex shrink-0 items-center gap-1">
              <LocalToggle label={copy.label} defaultValue={copy.value} />
            </div>
          </div>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Themed image                                                             */
/* ------------------------------------------------------------------------ */

type Picture = {
  note: string
  light: string
  dark: string
  alt: string
  width: number
  height: number
  className: string
  outline?: boolean
}

const scene: Picture = {
  note: "photo · h-auto w-full",
  ...art.themed,
  className: "h-auto w-full",
}

function pictures(data: Dataset): Picture[] {
  return by(data, {
    demo: [
      scene,
      {
        note: "logo · outline={false} · size-16",
        ...art.themedSmall,
        outline: false,
        className: "size-16",
      },
    ],
    worst: [
      {
        ...scene,
        note: "dark is missing (empty string from the CMS)",
        dark: "",
      },
      {
        note: "404 in both themes · long alt",
        light: "/lab/art/cover-2026-q3-final.jpg",
        dark: "/lab/art/cover-2026-q3-final-dark.jpg",
        alt: "Cover photo for “Rechtsschutzversicherungsgesellschaften im Vergleich: Datenschutzgrundverordnungskonformität 2026”, taken at the Hamburg office",
        width: 1600,
        height: 900,
        className: "h-auto w-full",
      },
      {
        note: "4000×200 panorama · h-auto w-full",
        light: art.marshStrip.src,
        dark: art.marshStrip.src,
        alt: "A painted marsh",
        width: art.marshStrip.width,
        height: art.marshStrip.height,
        className: "h-auto w-full",
      },
      {
        note: "200×4000 strip as a cover · aspect-video object-cover",
        light: art.alleyStrip.src,
        dark: art.alleyStrip.src,
        alt: "A painted alley",
        width: art.alleyStrip.width,
        height: art.alleyStrip.height,
        className: "aspect-video w-full object-cover",
      },
      {
        note: "a 4000×200 wordmark as a logo · outline={false} · size-16",
        light: art.marshStrip.src,
        dark: art.marshStrip.src,
        alt: "Northwind Industries Holdings",
        width: art.marshStrip.width,
        height: art.marshStrip.height,
        outline: false,
        className: "size-16",
      },
    ],
    empty: [
      {
        ...scene,
        note: "both sources empty",
        light: "",
        dark: "",
      },
    ],
    one: [scene],
    huge: Array.from({ length: 24 }, (_, index) => ({
      ...(index % 2 ? art.themedSmall : art.themed),
      note: `logo ${index + 1}`,
      outline: false,
      className: "h-10 w-auto",
    })),
  })
}

function ThemedImageFixture({ data }: { data: Dataset }) {
  const list = pictures(data)
  return (
    <Widths real="w-full max-w-md (an article)">
      {() =>
        data === "huge" ? (
          <div className="flex flex-wrap items-center gap-4">
            {list.map((picture, index) => (
              <ThemedImage key={index} {...picture} />
            ))}
          </div>
        ) : (
          list.map(({ note, ...picture }, index) => (
            <Row key={index} label={note}>
              <ThemedImage {...picture} />
            </Row>
          ))
        )
      }
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Video                                                                    */
/* ------------------------------------------------------------------------ */

type Clip = {
  note: string
  poster?: string
  sources: { src: string; type: string }[]
  /** From the CMS: the file's own size, sometimes missing. */
  width?: number
  height?: number
  /** A ratio worked out from `width / height`. */
  computedRatio?: boolean
  ratio?: number
  caption?: string
  autoPlay?: boolean
}

const cloudSources = [
  { src: art.clouds.webm, type: "video/webm" },
  { src: art.clouds.mp4, type: "video/mp4" },
]

function clips(data: Dataset): Clip[] {
  return by(data, {
    demo: [
      {
        note: "autoPlay loop · poster · 960×540",
        poster: art.clouds.poster,
        sources: cloudSources,
        width: 960,
        height: 540,
        autoPlay: true,
      },
    ],
    worst: [
      {
        note: "no poster · portrait 9:16",
        sources: cloudSources,
        ratio: 9 / 16,
        caption:
          "Ein Rundgang durch das neue Büro der Rechtsschutzversicherungsgesellschaften GmbH in Hamburg, aufgenommen im Hochformat mit dem Telefon.",
      },
      {
        note: "missing height from the CMS · width / height = Infinity",
        poster: art.clouds.poster,
        sources: cloudSources,
        width: 1920,
        height: 0,
        computedRatio: true,
      },
      {
        note: "no size at all · 0 / 0 = NaN",
        sources: cloudSources,
        width: 0,
        height: 0,
        computedRatio: true,
      },
      {
        note: "404 source · no poster",
        sources: [
          { src: "/lab/art/launch-film-final-v12.mp4", type: "video/mp4" },
        ],
        ratio: 16 / 9,
        caption: "IMG_20250914_183022_HDR_launch_film_final_v12_edited.MOV",
      },
      {
        note: "32:9 · poster",
        poster: art.clouds.poster,
        sources: cloudSources,
        ratio: 32 / 9,
      },
      {
        note: "a 2400×400 banner loop · autoPlay",
        poster: art.clouds.poster,
        sources: cloudSources,
        width: 2400,
        height: 400,
        autoPlay: true,
      },
    ],
    empty: [{ note: "no sources, no poster", sources: [] }],
    one: [
      {
        note: "one clip",
        poster: art.clouds.poster,
        sources: cloudSources,
      },
    ],
    huge: Array.from({ length: 9 }, (_, index) => ({
      note: `clip ${index + 1}`,
      poster: art.clouds.poster,
      sources: cloudSources,
      ratio: index % 3 === 0 ? 1 : 16 / 9,
    })),
  })
}

function VideoFixture({ data }: { data: Dataset }) {
  const list = clips(data)
  return (
    <div className="flex flex-col gap-8">
      <Widths
        real="w-full max-w-xl (a landing page)"
        className="w-full max-w-xl"
      >
        {() =>
          list.map((clip, index) => (
            <Row key={index} label={clip.note}>
              <figure className="flex flex-col gap-2">
                <Video
                  autoPlay={clip.autoPlay}
                  loop={clip.autoPlay}
                  poster={clip.poster}
                  width={clip.computedRatio ? undefined : clip.width}
                  height={clip.computedRatio ? undefined : clip.height}
                  ratio={
                    clip.computedRatio
                      ? (clip.width ?? 0) / (clip.height ?? 0)
                      : clip.ratio
                  }
                  aria-label={clip.caption ?? clip.note}
                >
                  {clip.sources.map((source) => (
                    <source
                      key={source.src}
                      src={source.src}
                      type={source.type}
                    />
                  ))}
                </Video>
                {clip.caption ? (
                  <figcaption className="text-sm text-pretty wrap-break-word text-muted-foreground">
                    {clip.caption}
                  </figcaption>
                ) : null}
              </figure>
            </Row>
          ))
        }
      </Widths>
      {data === "worst" || data === "demo" ? (
        <Widths real="w-full max-w-xl" className="w-full max-w-xl">
          {() => (
            <YouTubeEmbed
              videoId={data === "worst" ? "not-a-real-id-404" : "aqz-KE-bpKQ"}
              title={
                data === "worst"
                  ? "Rechtsschutzversicherungsgesellschaften im Vergleich: die ganze Folge mit Untertiteln auf Deutsch, Französisch und Arabisch"
                  : "Big Buck Bunny"
              }
              poster={data === "worst" ? undefined : art.hudson.src}
            />
          )}
        </Widths>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------------ */

export const fixtures: StressFixture[] = [
  { name: "site-header", title: "SiteHeader", Render: SiteHeaderFixture },
  { name: "mobile-nav", title: "MobileNav", Render: MobileNavFixture },
  { name: "link", title: "Link", Render: LinkFixture },
  { name: "prose", title: "Prose", Render: ProseFixture },
  { name: "marquee", title: "Marquee", Render: MarqueeFixture },
  { name: "share-button", title: "ShareButton", Render: ShareButtonFixture },
  { name: "skip-link", title: "SkipLink", Render: SkipLinkFixture },
  { name: "theme-toggle", title: "ThemeToggle", Render: ThemeToggleFixture },
  { name: "themed-image", title: "ThemedImage", Render: ThemedImageFixture },
  { name: "video", title: "Video and YouTubeEmbed", Render: VideoFixture },
]
