import { expect, test } from "@playwright/test"

test.use({ viewport: { width: 375, height: 812 }, hasTouch: true })

test("the overview opens a study in one tap and search finds the others", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Photo library", exact: true }).tap()
  await expect(page).toHaveURL(/screens\/photos$/)
  await page.getByRole("link", { name: "Screens", exact: true }).tap()
  await page.getByRole("button", { name: "Search pages" }).tap()
  await page
    .getByPlaceholder("Search components and pages")
    .fill("agent issues")
  await page
    .getByRole("dialog")
    .getByText("Agent issues", { exact: true })
    .tap()
  await expect(page).toHaveURL(/screens\/issues$/)
})

test("the page menu jumps straight to a component section", async ({
  page,
}) => {
  await page.goto("/lab/button")
  await page.getByRole("button", { name: /Menu, current page/ }).tap()
  const menu = page.getByRole("dialog")
  await menu.getByRole("radio", { name: "Sections" }).tap()
  await menu.getByText("Sizes", { exact: true }).tap()
  await expect(menu).toBeHidden()
  await expect(page).toHaveURL(/#sizes$/)
  await expect(page.locator("#sizes h2")).toBeInViewport({ ratio: 1 })
})

test("open a ticket, work on it, then return to the filtered list", async ({
  page,
}) => {
  await page.goto("/screens/issues")
  const queue = page.getByLabel("Search issues")
  await queue.fill("BR-21")
  const row = page.getByRole("button", { name: /Trace tool calls/ })
  await row.tap()
  const panel = page.getByRole("dialog", { name: "Issue details" })
  await expect(
    panel.getByRole("heading", { name: /Trace tool/ })
  ).toBeInViewport()
  await panel.getByLabel("Handoff note").fill("Ready")
  await panel.getByRole("button", { name: "Close" }).tap()
  await expect(row).toBeInViewport()
  await expect(row).toBeFocused()
  await expect(queue).toHaveValue("BR-21")
  await row.tap()
  await expect(panel.getByLabel("Handoff note")).toHaveValue("Ready")
})

test("editing starts with a visible slider and keeps the preview in reach", async ({
  page,
}) => {
  await page.goto("/screens/photos")
  await expect(
    page.locator("[data-slot=slider-track]").first()
  ).toBeInViewport()
  await page.getByRole("button", { name: "Library", exact: true }).tap()
  await page.getByRole("dialog").getByLabel("Search photos").fill("Ocean")
  await page.getByRole("button", { name: "Oceanside", exact: true }).tap()
  await expect(page.getByRole("dialog")).toBeHidden()
  await expect(page.locator("canvas[role=img]")).toHaveAccessibleName(
    "Oceanside, edited"
  )
  await expect(
    page.locator("[data-slot=slider-track]").first()
  ).toBeInViewport()
})

test("docs jump to a chapter and its playground without horizontal hunting", async ({
  page,
}) => {
  await page.goto("/screens/docs")
  await page.getByRole("button", { name: "Chapters" }).tap()
  await page.getByRole("dialog").getByText("Runtime API", { exact: true }).tap()
  await expect(page.locator("h1")).toHaveText("Runtime API")
  await page.getByRole("button", { name: "Playground", exact: true }).tap()
  await expect(page.getByRole("button", { name: "Run agent" })).toBeInViewport()
})

test("the floating controls leave the kit links reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto("/screens/kit")
  const bar = page.getByRole("navigation", { name: "Screen references" })
  expect((await bar.boundingBox())!.height).toBeLessThan(54)
  await page.getByRole("link", { name: "Browse components" }).tap()
  await expect(page.locator("#components h2")).toBeInViewport({ ratio: 1 })
})

test("filtering in a drawer leaves the search field under the finger", async ({
  page,
}) => {
  await page.goto("/screens/photos")
  await page.getByRole("button", { name: "Library", exact: true }).tap()
  const field = page.getByRole("dialog").getByLabel("Search photos")
  await field.fill("Salt")
  await expect(
    page.getByRole("button", { name: "Oceanside", exact: true })
  ).toHaveCount(0)
  // Scroll-linked drawer animations stay active for the lifetime of the panel.
  const fieldTop = () =>
    field.evaluate(async (el) => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      )
      const drawer = el.closest("[role=dialog]")!
      await Promise.allSettled(
        drawer
          .getAnimations()
          .filter((a) => a.timeline === document.timeline)
          .map((a) => a.finished)
      )
      return el.getBoundingClientRect().top
    })
  const top = await fieldTop()
  await field.fill("No match")
  await expect(
    page.getByRole("button", { name: "Clear filters" })
  ).toBeVisible()
  expect(await fieldTop()).toBeCloseTo(top, 0)
})

test("changing a filtered ticket keeps its details until dismissal", async ({
  page,
}) => {
  await page.goto("/screens/issues")
  await page.getByRole("combobox", { name: "Filter status" }).tap()
  await page.getByRole("option", { name: "In progress" }).tap()
  const row = page.getByRole("button", { name: /Preserve drafts/ })
  await row.tap()
  const panel = page.getByRole("dialog", { name: "Issue details" })
  await panel.getByRole("combobox", { name: "Issue status" }).tap()
  await page.getByRole("option", { name: "Done" }).tap()
  await expect(
    panel.getByRole("heading", { name: /Preserve drafts/ })
  ).toBeVisible()
  await panel.getByRole("button", { name: "Close" }).tap()
  await expect(panel).toBeHidden()
  await expect(row).toHaveCount(0)
  await expect(page.getByLabel("Search issues")).toBeFocused()
})

test("on short phones the editor and queue make room for the last control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto("/screens/photos")
  const crop = page.getByRole("radio", { name: "4:5" })
  await crop.tap()
  await expect(crop).toBeChecked()
  await expect(
    page.getByRole("button", { name: "Library", exact: true })
  ).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.setViewportSize({ width: 568, height: 320 })
  await page.goto("/screens/issues")
  await page.getByRole("button", { name: /Document local fixtures/ }).tap()
  await expect(
    page.getByRole("dialog", { name: "Issue details" })
  ).toBeVisible()
  expect(await page.evaluate(() => scrollY)).toBe(0)
})
