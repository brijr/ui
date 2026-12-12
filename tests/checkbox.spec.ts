import { expect, test } from "@playwright/test"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

test("the parent follows its children and Reset only restores the samples", async ({
  page,
}) => {
  await page.goto("/lab/checkbox")
  await waitForDemo(page)
  const example = page.locator("#example")
  const parent = example.getByRole("checkbox", { name: "Email notifications" })
  await expect(parent).toHaveAttribute("aria-checked", "mixed")
  await example.getByText("Tasks assigned to me").click()
  await expect(parent).toBeChecked()
  await expect(example).toContainText("3 / 3")
  await parent.press("Space")
  await expect(example).toContainText("0 / 3")
  const states = page.getByRole("table", { name: "Checkbox states" })
  await expect(states.getByRole("checkbox")).toHaveCount(15)
  const first = states.getByRole("checkbox", { name: "Default unchecked" })
  await first.click()
  await expect(first).toBeChecked()
  const readOnly = states.getByRole("checkbox", { name: "Read only checked" })
  await readOnly.press("Space")
  await expect(readOnly).toBeChecked()
  await page.getByRole("button", { name: "Reset states" }).click()
  await expect(first).not.toBeChecked()
  await expect(example).toContainText("0 / 3")
})

test("the view preserves edits, keeps previous links and survives a cold reload", async ({
  page,
}) => {
  await page.goto("/lab/checkbox#with-label")
  await waitForDemo(page)
  const trigger = page.getByRole("button", { name: "Labels, hints and errors" })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  const terms = page.getByRole("checkbox", {
    name: "Accept terms and conditions",
  })
  await terms.click()
  await trigger.press("Enter")
  await expect(terms).toBeHidden()
  await page.getByRole("button", { name: "Compact view" }).click()
  await expect(terms).toBeChecked()
  await expect(
    page.getByText("Select all", { exact: true }).first()
  ).toBeVisible()
  await page.goto("/lab/checkbox")
  await waitForDemo(page)
  const showcase = page.getByRole("button", { name: "Showcase view" })
  await expect(showcase).toBeVisible()
  const scripts = Promise.withResolvers<void>()
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise
    await route.continue()
  })
  try {
    await page.reload({ waitUntil: "commit" })
    await expect(showcase).toBeVisible()
    await expect(terms).toBeVisible()
  } finally {
    scripts.resolve()
  }
  await waitForDemo(page)
  await showcase.click()
  await expect(terms).toBeHidden()
})

test.describe("small screens", () => {
  test.use({
    viewport: { width: 320, height: 670 },
    hasTouch: true,
    reducedMotion: "reduce",
    colorScheme: "dark",
  })
  test("all specimens fit a narrow screen and the old group link opens the example", async ({
    page,
  }) => {
    await page.goto("/lab/checkbox#group-with-parent")
    await waitForDemo(page)
    const group = page.getByRole("group", { name: "Interactive group" })
    await group.getByRole("checkbox", { name: "Select all" }).tap()
    await expect(group.getByRole("checkbox", { checked: true })).toHaveCount(5)
    for (const mode of ["Compact view", "Showcase view"]) {
      await page.getByRole("button", { name: mode }).tap()
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBeLessThanOrEqual(320)
    }
  })
})
