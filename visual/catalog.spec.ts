import { platform, release } from "node:os"
import { test, expect } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { observeDemo, waitForDemo } from "../tests/demo-ready"

// Darwin 24 rasterizes a few glyph edges differently. Only these eight
// captures need their own reference, with the same four-pixel limit.
const macOS15 = platform() === "darwin" && release().startsWith("24.")
function reference(name: string, width: number) {
  const alternate =
    name === "scroll-area" ||
    (width === 1280 && (name === "listbox" || name === "markdown"))
  return name + (macOS15 && alternate ? "-macos15.png" : ".png")
}

for (const width of [375, 1280]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test.describe(width + " " + colorScheme, () => {
      test.use({
        colorScheme,
        viewport: { width, height: 900 },
        isMobile: width === 375,
        hasTouch: width === 375,
      })
      test("catalog", async ({ page }) => {
        await observeDemo(page)
        for (const { name, fill } of labEntries) {
          await test.step(name, async () => {
            // Chromium can scroll a looping track during a full-page capture.
            // Give it room before mounting and capture without resizing it.
            const loop = name === "carousel"
            if (loop) await page.setViewportSize({ width, height: 4400 })
            await page.goto("/lab/" + name, { waitUntil: "domcontentloaded" })
            await waitForDemo(page)
            if (loop) {
              // The looping track reorders slides once it measures the viewport.
              await page.waitForFunction(
                () => {
                  const viewport = document.querySelector(
                    "#example [data-slot=carousel-viewport]"
                  )!
                  const first = viewport.querySelector(
                    "[data-slot=carousel-item]"
                  )!
                  return (
                    Math.abs(
                      first.getBoundingClientRect().left -
                        viewport.getBoundingClientRect().left
                    ) < 1 &&
                    !!document.querySelector(
                      "#example [data-slot=carousel-indicator]:first-child[data-selected]"
                    )
                  )
                },
                null,
                { timeout: 4000 }
              )
            }
            if (name === "image-cropper") {
              // Decoding finishes before the cropper positions the selection.
              // Wait for the SDK to publish the crop in both visible modes.
              const croppers = page.locator(
                "main section [data-slot=image-cropper]:visible"
              )
              await expect(croppers).not.toHaveCount(0)
              await expect(
                croppers.and(page.locator("[data-loading]"))
              ).toHaveCount(0)
              // The States pattern shows two broken photos on purpose.
              await expect(
                croppers.and(page.locator("[data-error]"))
              ).toHaveCount(2)
            }
            // Capture every section, including the state rows and the patterns.
            // Leave the sticky site chrome outside the crop.
            // A page that fills the window, like chat, has no sections.
            const content = fill ? "main" : "main section[id]"
            const clip = await page.evaluate(async (content) => {
              const sections = document.querySelectorAll(content)
              const first = sections[0]
              const last = sections[sections.length - 1]
              await document.fonts.ready
              await Promise.all(
                Array.from(
                  document.querySelectorAll<HTMLImageElement>(
                    "main section img"
                  )
                )
                  .filter(
                    (img) =>
                      img.getBoundingClientRect().height &&
                      getComputedStyle(img).visibility === "visible"
                  )
                  .map(async (img) => {
                    img.loading = "eager"
                    const src = img.getAttribute("src")
                    const broken =
                      src === "/lab/missing-avatar.png" ||
                      src === "data:image/png;base64,AAAA"
                    if (!broken) await img.decode()
                  })
              )
              await new Promise<void>((done) =>
                requestAnimationFrame(() => requestAnimationFrame(() => done()))
              )
              const { left, top, width } = first.getBoundingClientRect()
              return {
                x: left + scrollX,
                y: top + scrollY,
                width,
                height: last.getBoundingClientRect().bottom - top + 6,
              }
            }, content)
            const pixels = await page.screenshot({
              fullPage: !loop,
              clip,
              animations: "disabled",
              caret: "hide",
              // Chromium paints a platform-specific loading glyph over native
              // media controls. The video box and poster still participate.
              style:
                "video::-webkit-media-controls { display: none !important }",
            })
            if (loop) await page.setViewportSize({ width, height: 900 })
            expect
              .soft(pixels, name)
              .toMatchSnapshot(
                [String(width), colorScheme, reference(name, width)],
                {
                  maxDiffPixels: 4,
                }
              )
          })
        }
      })
    })
  }
}
