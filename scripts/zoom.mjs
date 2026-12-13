// Zoom an isolated Chromium profile. A narrow viewport on its own cannot
// check the browser's zoom-dependent pixel rounding or resolution queries.
import { chromium, expect } from "@playwright/test"
import { mkdtempSync, writeFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const site = process.env.TEST_BASE_URL || "https://ui.bridger.to"
const folder = mkdtempSync(join(tmpdir(), "brijr-zoom-"))
let context
try {
  writeFileSync(
    join(folder, "manifest.json"),
    JSON.stringify({
      name: "Catalog zoom test",
      version: "1",
      manifest_version: 3,
      background: { service_worker: "zoom.js" },
    })
  )
  writeFileSync(
    join(folder, "zoom.js"),
    "chrome.runtime.onInstalled.addListener(()=>{})"
  )
  context = await chromium.launchPersistentContext("", {
    channel: "chromium",
    headless: true,
    viewport: { width: 1280, height: 800 },
    args: [
      "--disable-extensions-except=" + folder,
      "--load-extension=" + folder,
    ],
  })
  const worker =
    context.serviceWorkers()[0] || (await context.waitForEvent("serviceworker"))
  const page = context.pages()[0]
  const { components, recipes } = await (
    await fetch(site + "/composition.json")
  ).json()
  await page.addInitScript(() =>
    document.addEventListener(
      "lab-ready",
      (e) => {
        if (e.detail === "demo") window.ready = true
      },
      true
    )
  )
  await page.goto(site + "/lab/input")
  await worker.evaluate(async () => {
    const [tab] = await chrome.tabs.query({ active: true })
    await chrome.tabs.setZoom(tab.id, 2)
  })
  const screens = recipes.filter((item) => item.kind === "screen")
  const pages = [
    ...components.map(({ name }) => "/lab/" + name),
    ...screens.map(({ name }) => "/screens/" + name),
  ]
  for (const path of pages) {
    await page.goto(site + path, { waitUntil: "domcontentloaded" })
    if (path.startsWith("/lab/")) await page.waitForFunction(() => window.ready)
    else await expect(page.locator("main h1")).toBeVisible()
    const dimensions = await page.evaluate(async () => {
      await document.fonts.ready
      // A stable gutter can make scrollWidth smaller than clientWidth.
      // Test actual horizontal travel instead of assuming a scrollbar width.
      window.scrollTo({
        left: document.documentElement.scrollWidth,
        behavior: "instant",
      })
      return [innerWidth, innerHeight, scrollX]
    })
    expect(dimensions, path).toEqual([640, 400, 0])
  }
  console.log(pages.length, "pages fit at 200% browser zoom")
} finally {
  await context?.close()
  rmSync(folder, { recursive: true, force: true })
}
