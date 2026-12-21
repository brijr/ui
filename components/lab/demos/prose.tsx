import { CodeBlock } from "@/components/ui/code-block"
import { Kbd } from "@/components/ui/kbd"
import { Prose } from "@/components/ui/prose"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

/** Stands in for an article a CMS or MDX renders: plain HTML, no classes. */
function Article() {
  return (
    <>
      <h1 id="field-notes">Field notes from a slower website</h1>
      <p>
        We rebuilt the studio site last spring. The brief was short: load fast,
        read well on a phone, and let the work speak. This is what we kept, what
        we cut, and the <a href="#what-we-cut">one decision</a> we would make
        again.
      </p>
      <h2 id="what-we-kept">
        <a href="#what-we-kept">What we kept</a>
      </h2>
      <p>
        Most of the old site survived. The type scale, the grid and the{" "}
        <strong>case study format</strong> all carried over, with one change:
        every page now starts with the work, <em>then</em> the words.
      </p>
      <ul>
        <li>One typeface, at regular weight</li>
        <li>
          Images at their real ratio
          <ul>
            <li>No cropping to fit a card</li>
            <li>A faint edge, so white photos keep their shape</li>
          </ul>
        </li>
        <li>
          A <code>prefers-reduced-motion</code> check on every animation
        </li>
      </ul>
      <h3 id="what-we-cut">What we cut</h3>
      <p>
        The carousel went first. Then the cookie banner, once we dropped the
        analytics that needed it.
      </p>
      <ol>
        <li>Remove the tracking script</li>
        <li>
          Delete the consent banner
          <p>It only existed for the script, so it went the same day.</p>
        </li>
        <li>Check the page weight again</li>
      </ol>
      <blockquote>
        <p>The fastest request is the one you never make.</p>
        <p>Every studio that has rebuilt a site</p>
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
      <h4 id="numbers">The numbers</h4>
      <p>Measured on a mid-range phone over a throttled connection.</p>
      <table>
        <thead>
          <tr>
            <th>Page</th>
            <th align="right">Before</th>
            <th align="right">After</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Home</td>
            <td align="right">2.4 MB</td>
            <td align="right">310 KB</td>
            <td>One image, served at the size it shows</td>
          </tr>
          <tr>
            <td>Work</td>
            <td align="right">5.1 MB</td>
            <td align="right">780 KB</td>
            <td>Thumbnails load as they scroll in</td>
          </tr>
        </tbody>
      </table>
      <hr />
      <h2 id="build">
        <a href="#build">The build</a>
      </h2>
      <p>
        Pages are MDX. A plain fence keeps the CodeBlock look without any
        wiring. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search, or <Kbd>/</Kbd>{" "}
        with the kit’s own Kbd.
      </p>
      <pre>
        <code>{"npm run build\nnpm run start"}</code>
      </pre>
      <p>A CodeBlock child keeps its own header and copy button:</p>
      <CodeBlock
        code={'export const metadata = { title: "Field notes" }'}
        language="ts"
      />
      <figure>
        <video
          className="aspect-video w-full"
          controls
          muted
          playsInline
          preload="none"
          poster={art.clouds.poster}
        >
          <source src={art.clouds.webm} type="video/webm" />
          <source src={art.clouds.mp4} type="video/mp4" />
        </video>
        <figcaption>A walkthrough of the new case study page.</figcaption>
      </figure>
      <p>
        Thanks to everyone who read the drafts. Questions go to{" "}
        <a href="mailto:studio@example.com">studio@example.com</a>.
      </p>
    </>
  )
}

export default function ProseDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="article"
        note="Prose sets no width. This one adds max-w-prose for a readable line, and renders an article."
        preview="paper"
      >
        <Prose render={<article />} className="max-w-prose">
          <Article />
        </Prose>
      </Demo>
      <Demo
        title="Size"
        layout="stack"
        note="sm is the size Markdown uses in chat. Headings and table headers stay regular at both sizes."
      >
        <Case label="sm" className="w-full max-w-md">
          <Prose size="sm">
            <h2 id="sm-heading">Release notes</h2>
            <p>
              Invoices now page by cursor. Pass <code>after</code> with the last
              id you saw. <a href="#sm-heading">Read the guide</a>.
            </p>
            <h4 id="sm-small">Also in this release</h4>
            <ul>
              <li>Amounts are in cents</li>
              <li>
                Dates are ISO strings, like <code>2026-10-16</code>
              </li>
            </ul>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- what an MDX renderer outputs */}
              <img
                src={art.hudson.src}
                alt={art.hudson.alt}
                width={320}
                height={180}
              />
              <figcaption>Captions drop to text-xs at this size.</figcaption>
            </figure>
          </Prose>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Edges" layout="stack">
          <Case
            label="wide table scrolls · narrow column"
            className="w-full max-w-3xs"
          >
            <Prose size="sm">
              {/* Safari gives a scrolling table no tab stop of its own. */}
              <table tabIndex={0}>
                <thead>
                  <tr>
                    <th>Endpoint</th>
                    <th>Before</th>
                    <th>After</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Create</td>
                    <td>POST /invoice</td>
                    <td>POST /v2/invoices</td>
                  </tr>
                  <tr>
                    <td>List</td>
                    <td>GET /invoices</td>
                    <td>GET /v2/invoices</td>
                  </tr>
                </tbody>
              </table>
            </Prose>
          </Case>
          <Case label="wrapped table" className="w-full max-w-3xs">
            <Prose size="sm">
              <div>
                <table tabIndex={0}>
                  <tbody>
                    <tr>
                      <td>A table inside a wrapper</td>
                      <td>scrolls the same way</td>
                      <td>with no extra classes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Prose>
          </Case>
          <Case
            label="first and last child add no margin"
            className="w-full max-w-md"
          >
            <div className="rounded-lg bg-muted/50 p-4">
              <Prose>
                <h2 id="edge-first">A heading first</h2>
                <p>
                  The box above and below this text has only its own padding.
                </p>
              </Prose>
            </div>
          </Case>
          <Case label="long word" className="w-full max-w-xs">
            <Prose>
              <p>
                See
                https://example.com/a-very-long-address-without-any-spaces-in-it
                for the details.
              </p>
            </Prose>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
