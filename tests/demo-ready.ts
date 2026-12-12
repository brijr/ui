import type { Page } from "@playwright/test"

declare global {
  interface Window {
    demoReady?: boolean
  }
}

// Observe the actual handoff for the lazy demo, independent of the server HTML.
export async function observeDemo(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener(
      "lab-ready",
      (event) => {
        if ((event as CustomEvent).detail === "demo") window.demoReady = true
      },
      { capture: true }
    )
  })
}

export async function waitForDemo(page: Page) {
  await page.waitForFunction(() => window.demoReady)
}
