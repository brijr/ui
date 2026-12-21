import { expect, test } from "@playwright/test"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

test("a pattern link, a reset and a view change preserve unrelated edits", async ({
  page,
}) => {
  await page.goto("/lab/input#types")
  await waitForDemo(page)
  await expect(page.locator("#types")).toBeInViewport()
  const input = page.getByLabel("Display name", { exact: true }).first()
  await input.fill("Grace")
  const example = page.locator("#types input").first()
  await example.fill("Draft")
  const filled = page.locator("#states").getByLabel("Filled", { exact: true })
  await filled.fill("Test")
  await page.getByRole("button", { name: "Reset states" }).click()
  await expect(filled).toHaveValue("ada@example.com")
  await page.getByRole("button", { name: "Compact view" }).click()
  await expect(example).toHaveValue("Draft")
  await expect(input).toHaveValue("Grace")
  await page.getByRole("button", { name: "Showcase view" }).click()
  await expect(example).toHaveValue("Draft")
  await page.evaluate(() => {
    location.hash = "content"
  })
  await expect(page.locator("#content")).toBeInViewport()
})

test("table selection, row highlights and the mixed state stay in sync", async ({
  page,
}) => {
  await page.goto("/lab/table#selection")
  await waitForDemo(page)
  const table = page.locator("#example table")
  const all = table.getByRole("checkbox", { name: "Select all" })
  const selected = table.locator("tr[data-state=selected]")
  await expect(selected).toHaveCount(2)
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await all.press("Space")
  await expect(selected).toHaveCount(3)
  await table.getByRole("checkbox", { name: "Select Grace Hopper" }).click()
  await expect(selected).toHaveCount(2)
  await expect(all).toHaveAttribute("aria-checked", "mixed")
})

test.describe("mobile", () => {
  test.use({
    viewport: { width: 320, height: 850 },
    isMobile: true,
    hasTouch: true,
  })
  test("shown skip links leave the view switch reachable", async ({ page }) => {
    await page.goto("/lab/skip-link")
    await waitForDemo(page)
    await page
      .getByRole("button", { name: "Compact view" })
      .tap({ timeout: 3000 })
    await expect(
      page.getByRole("button", { name: "Showcase view" })
    ).toBeVisible()
  })
})

test("patterns show, and a link reaches one, before hydration", async ({
  page,
}) => {
  const scripts = Promise.withResolvers<void>()
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise
    await route.continue()
  })
  try {
    await page.goto("/lab/button#pending", { waitUntil: "commit" })
    await expect(page.locator("#pending")).toBeInViewport()
    await expect(page.locator("#disabled button").first()).toBeVisible()
    expect(await page.evaluate(() => window.demoReady)).toBeUndefined()
  } finally {
    scripts.resolve()
  }
  await waitForDemo(page)
  await expect(page.locator("#pending")).toBeInViewport()
})
