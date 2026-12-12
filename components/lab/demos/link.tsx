import NextLink from "next/link"

import { Link } from "@/components/ui/link"

import { Case, Demo, Pattern } from "../demo"

export default function LinkDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full max-w-md">
          <p className="text-sm text-pretty">
            Work In Progress is a studio run by{" "}
            <Link href="https://bridger.to" external>
              Bridger Tower
            </Link>
            . Recent work is on the{" "}
            <Link href="#link" arrow>
              work page
            </Link>
            , and the kit itself is <Link href="#link">documented here</Link>.
          </p>
        </div>
      </Demo>
      <Demo
        title="Variants"
        note="The default is underlined in the brand color and dims on hover. Muted is gray until hovered, for footers and lists where the color alone marks the link."
      >
        <Case label="default">
          <Link href="#link">Read the changelog</Link>
        </Case>
        <Case label="muted">
          <Link href="#link" variant="muted">
            Privacy
          </Link>
        </Case>
      </Demo>
      <Demo
        title="Arrows"
        note="External links open a new tab and announce it. Use arrow for a same-tab link with ↗. Reduced motion keeps the arrow still."
      >
        <Case label="external">
          <Link href="https://github.com/brijr/ui" external>
            GitHub
          </Link>
        </Case>
        <Case label="arrow">
          <Link href="#link" arrow>
            Selected work
          </Link>
        </Case>
        <Case label="muted · external">
          <Link href="https://example.com" variant="muted" external>
            Status
          </Link>
        </Case>
        <Case label="muted · arrow">
          <Link href="#link" variant="muted" arrow>
            Writing
          </Link>
        </Case>
        <Case label="arrow · RTL">
          <span dir="rtl" lang="ar">
            <Link href="#link" arrow>
              أعمال مختارة
            </Link>
          </span>
        </Case>
        <Case label="external · arrow={false}">
          <Link href="https://github.com/brijr/ui" external arrow={false}>
            Source
          </Link>
        </Case>
        <Case label='newTabLabel="nueva pestaña"'>
          <Link
            href="https://github.com/brijr/ui"
            external
            newTabLabel="nueva pestaña"
          >
            Código
          </Link>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In text"
          layout="stack"
          note="Links sit in a sentence, so they keep the line's size. In the narrow column the arrow wraps with the last word instead of starting a line alone."
        >
          <Case label="narrow · long text" className="w-40">
            <p className="text-sm">
              <Link href="https://github.com/brijr/ui" external>
                The registry source and its issue tracker
              </Link>
            </p>
          </Case>
          <Case label="right to left" className="w-full max-w-md">
            <p dir="rtl" className="text-sm">
              اقرأ{" "}
              <Link href="https://github.com/brijr/ui" external>
                المصدر
              </Link>{" "}
              أو{" "}
              <Link href="#link" arrow>
                الأعمال
              </Link>
            </p>
          </Case>
        </Pattern>
        <Pattern
          title="Composition"
          note="Pass a router link to render. The arrow and focus treatment stay on the destination."
        >
          <Case label="render={<NextLink />}">
            <Link render={<NextLink href="/lab/button" />} arrow>
              Button
            </Link>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
