import { expect, test, type Page } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { screens } from "../components/lab/screens/catalog"

// Include recent input. A moving target is a bug even when CLS discounts it.
declare global {
  interface Window {
    shifts: string[]
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.shifts = []
    if (!PerformanceObserver.supportedEntryTypes.includes("layout-shift"))
      return
    new PerformanceObserver((list) => {
      // Chromium can paint a long page before the parser reaches its end, and
      // a half-parsed element then grows as the rest of its HTML arrives. That
      // is the document streaming in, not the page moving, so count from the
      // end of parsing. Fonts, images and scripts are held until after it.
      const [navigation] = performance.getEntriesByType(
        "navigation"
      ) as PerformanceNavigationTiming[]
      const parsed = navigation?.domInteractive || Infinity
      for (const entry of list.getEntries()) {
        if (entry.startTime < parsed) continue
        const { value, sources } = entry as PerformanceEntry & {
          value: number
          sources: { node?: Node }[]
        }
        const source = sources.map(({ node }) =>
          node?.textContent?.trim().slice(0, 32)
        )
        window.shifts.push(
          `${value} at ${entry.startTime}ms, ${source.join(", ")}`
        )
      }
    }).observe({ type: "layout-shift", buffered: true })
  })
})

// Also catch changes below the fold and in engines without LayoutShift.
// Measure stationary frames, leaving a moving track free to animate inside.
async function geometry(page: Page) {
  return page.evaluate(async () => {
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    )
    const anchors = document.querySelectorAll(
      "[data-slot=dialog-shortcut], main nav[aria-label='On this page'] a, main, main h1, main section[id], main article > figure, main [data-slot=marquee], main [data-slot=select-value], main [data-slot=token-input-host]"
    )
    return {
      scroll: [scrollX, scrollY],
      documentHeight: document.documentElement.scrollHeight,
      boxes: [...anchors].map((el) => {
        const { x, y, width, height } = el.getBoundingClientRect()
        return [
          el.id || el.getAttribute("data-slot") || el.tagName,
          x,
          y,
          width,
          height,
        ]
      }),
    }
  })
}

const routes = [
  "/",
  "/examples",
  "/screens",
  ...screens.map(({ name }) => "/screens/" + name),
  ...labEntries.map(({ name }) => "/lab/" + name),
]

for (const width of [1360, 390]) {
  test.describe(`cold load at ${width}px`, () => {
    test.use({
      viewport: { width, height: 940 },
      ...(width === 390
        ? { isMobile: true, hasTouch: true, colorScheme: "dark" }
        : {}),
    })
    test("first paint, media and hydration keep the same anchors", async ({
      page,
      browserName,
    }) => {
      test.setTimeout(180_000)
      for (const path of routes) {
        await test.step(path, async () => {
          const media = Promise.withResolvers<void>()
          const scripts = Promise.withResolvers<void>()
          await page.route("**/*", async (route) => {
            const type = route.request().resourceType()
            if (type === "script") await scripts.promise
            if (
              type === "image" ||
              (type === "font" && browserName === "chromium")
            )
              await media.promise
            await route.continue()
          })
          try {
            await page.goto(path, { waitUntil: "commit" })
            await page.locator("main").first().waitFor()
            await page.waitForFunction(
              () => getComputedStyle(document.body).margin === "0px"
            )
            // Measure the whole document. Scripts are async, so the parser
            // finishes while they're held.
            await page.waitForFunction(() => document.readyState !== "loading")
            // WebKit waits for the blocked scripts before resolving fonts.ready.
            // Load the two faces directly there and compare media and hydration.
            if (browserName !== "chromium") {
              await page.evaluate(async () => {
                await Promise.all([
                  document.fonts.load("14px Inter"),
                  document.fonts.load('12px "Geist Mono"'),
                ])
              })
            }
            const first = await geometry(page)
            if (
              width === 1360 &&
              (path.startsWith("/lab/") || path === "/examples")
            ) {
              const { sections, links } = await page.evaluate(() => ({
                sections: Array.from(
                  // Each section, and each pattern inside it.
                  document.querySelectorAll(
                    "main section[id], main section[id] div[id]:has(> h3)"
                  ),
                  (section) => [
                    "#" + section.id,
                    section.querySelector("h2, h3")?.textContent,
                  ]
                ),
                links: Array.from(
                  document.querySelectorAll('nav[aria-label="On this page"] a'),
                  (link) => [link.getAttribute("href"), link.textContent]
                ),
              }))
              expect(links, path).toEqual(sections.length > 1 ? sections : [])
            }
            media.resolve()
            if (browserName === "chromium")
              await page.evaluate(async () => {
                await document.fonts.ready
              })
            await page.evaluate(async () => {
              await Promise.all(
                [...document.images]
                  .filter(
                    (img) =>
                      img.offsetWidth &&
                      img.getBoundingClientRect().top < innerHeight
                  )
                  .map(async (img) => {
                    // The avatar demo exercises a failed image on purpose.
                    try {
                      await img.decode()
                    } catch (error) {
                      if (!img.src.endsWith("/lab/missing-avatar.png"))
                        throw error
                    }
                  })
              )
            })
            expect.soft(await geometry(page), path + " media").toEqual(first)
            scripts.resolve()
            await page.waitForLoadState("load")
            if (
              path.startsWith("/lab/") &&
              (await page.locator("main section[id]").count()) >= 2
            )
              await expect(
                page.locator('nav[aria-label="On this page"]')
              ).toBeAttached()
            expect
              .soft(await geometry(page), path + " hydration")
              .toEqual(first)
            expect
              .soft(await page.evaluate(() => window.shifts), path)
              .toEqual([])
          } finally {
            media.resolve()
            scripts.resolve()
            await page.unrouteAll({ behavior: "wait" })
          }
        })
      }
    })
  })
}

test("pending labels, theme changes and modal scroll lock keep targets still", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  await page.goto("/lab/button")
  const row = page.locator("#pending")
  const save = row.locator("button").first()
  await save.scrollIntoViewIfNeeded()
  const targets = () =>
    row
      .locator("button")
      .evaluateAll((buttons) =>
        buttons.map((el) => el.getBoundingClientRect().toJSON())
      )
  const idle = await targets()
  await save.click()
  await expect(save).toHaveAttribute("data-pending", "")
  expect(await targets()).toEqual(idle)
  await expect(save).not.toHaveAttribute("data-pending")
  expect(await targets()).toEqual(idle)
  expect(await page.evaluate(() => window.shifts)).toEqual([])

  await page.goto("/lab/dialog")
  const first = await geometry(page)
  await page.getByRole("button", { name: "Toggle dark mode" }).click()
  await expect(page.locator("html")).toHaveClass(/dark/)
  expect(await geometry(page)).toEqual(first)
  const trigger = page.locator("#triggers button").first()
  await trigger.scrollIntoViewIfNeeded()
  const beforeOpen = await geometry(page)
  await trigger.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect(await geometry(page)).toEqual(beforeOpen)
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  expect(await geometry(page)).toEqual(beforeOpen)
  expect(await page.evaluate(() => window.shifts)).toEqual([])
})

test.describe("streamed lab header", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 940 } })

  test("a partial action row never paints at the wrong edge", async ({
    page,
  }) => {
    const path = "/lab/prompt-input"
    await page.route(
      path,
      async (route) => {
        const html = await (await route.fetch()).text()
        const start = html.indexOf('data-lab-press="header"')
        const split = html.indexOf("Copy install command", start)
        expect(start).toBeGreaterThan(0)
        expect(split).toBeGreaterThan(start)
        await route.fulfill({
          contentType: "text/html",
          body: html.slice(0, split),
        })
      },
      { times: 1 }
    )
    await page.goto(path)
    const first = page.locator("main header button").first()
    await expect(first).toBeAttached()
    await expect(first).toBeHidden()
    await page.reload()
    await expect(first).toBeVisible()
    await expect(
      page.getByText("Copy install command", { exact: true }).first()
    ).toBeVisible()
  })
})
