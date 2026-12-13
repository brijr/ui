import { expect, test } from "@playwright/test"
import { labEntries } from "../components/lab/entries"
import { screens } from "../components/lab/screens/catalog"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

test("agent guidance resolves to the same pages and parts as the lab", async ({
  request,
}) => {
  const response = await request.get("/composition.json")
  expect(response.ok()).toBe(true)
  const { components, recipes, rules } = await response.json()
  const known = new Set(labEntries.map(({ name }) => name))
  expect(components.map(({ name }: { name: string }) => name)).toEqual([
    ...known,
  ])
  for (const [i, entry] of labEntries.entries()) {
    const item = components[i]
    expect(item.page).toBe("https://ui.bridger.to/lab/" + entry.name)
    expect(item.purpose).toBeTruthy()
    expect(item.sections[0]).toBe("example")
    expect(item.install).toEqual(
      (entry.parts ?? [entry.name]).map((n) => "@brijr/" + n)
    )
    for (const part of item.demoParts) expect(known.has(part), part).toBe(true)
  }
  for (const screen of screens) {
    expect(recipes).toContainEqual(
      expect.objectContaining({
        page: "https://ui.bridger.to/screens/" + screen.name,
      })
    )
  }
  for (const recipe of recipes) {
    expect(recipe.source).toBeTruthy()
    expect(recipe.parts.length).toBeGreaterThan(0)
    for (const part of recipe.parts) expect(known.has(part), part).toBe(true)
  }
  expect(rules.length).toBeGreaterThan(0)
  for (const rule of rules) {
    expect(rule.when && rule.do && rule.avoid).toBeTruthy()
    for (const part of rule.use) expect(known.has(part), part).toBe(true)
  }
})

for (const type of ["dialog", "sheet"]) {
  test(
    type + " commits edits only on save and returns focus",
    async ({ page }) => {
      await page.goto("/lab/" + type)
      await waitForDemo(page)
      const example = page.locator("#example")
      const trigger = example.getByRole("button", { name: "Edit profile" })
      const editor = page.getByRole("dialog")
      const name = editor.getByLabel("Name", { exact: true })
      await trigger.click()
      await name.fill("Grace Hopper")
      await editor.getByText("Save changes").click()
      await expect(trigger).toBeFocused()
      await expect(example).toContainText("Grace Hopper")
      await trigger.click()
      await expect(name).toHaveValue("Grace Hopper")
      await name.fill("Discard me")
      await editor.getByText("Cancel").click()
      await expect(trigger).toBeFocused()
      await expect(example).toContainText("Grace Hopper")
      await trigger.click()
      await expect(name).toHaveValue("Grace Hopper")
    }
  )
}

for (const preference of ["reduce", "no-preference"] as const) {
  test(
    "collection keeps its controls steady with motion set to " + preference,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: preference })
      await page.goto("/lab/segmented-control")
      await waitForDemo(page)
      await page.addStyleTag({ content: "body { --duration-layout: 3s }" })
      const example = page.locator("#example")
      const grid = example.getByText("Grid", { exact: true })
      const layout = example.locator("[data-slot=auto-height]")
      const start = await grid.boundingBox()
      await grid.click()
      await expect(example.getByRole("list")).toHaveCSS(
        "grid-template-columns",
        /^\S+px \S+px$/
      )
      const animating = () =>
        layout.evaluate((el) =>
          el
            .getAnimations()
            .some((a) =>
              (a.effect as KeyframeEffect).getKeyframes().some((f) => f.height)
            )
        )
      await expect.poll(animating).toBe(preference !== "reduce")
      await example.getByText("Board", { exact: true }).click()
      await expect(example.getByText("In review")).toBeVisible()
      await expect(grid).toBeVisible()
      expect(await grid.boundingBox()).toEqual(start)
    }
  )
}

test.describe("narrow touch layouts", () => {
  test.use({ viewport: { width: 320, height: 690 }, hasTouch: true })
  test("price and total fit with room for both steppers", async ({ page }) => {
    await page.goto("/lab/number-input")
    await waitForDemo(page)
    const example = page.locator("#example")
    await example.getByRole("button", { name: "Increase" }).tap()
    await expect(example.locator("output")).toContainText("$3,900.00")
    const field = example.locator("[data-slot=number-input-control]")
    expect(
      await field.evaluate((el) => el.scrollWidth - el.clientWidth)
    ).toBeLessThanOrEqual(1)
  })

  test("breadcrumb hit areas reach 44px and stay separate", async ({
    page,
  }) => {
    await page.goto("/lab/breadcrumb")
    await waitForDemo(page)
    const targets = await page.locator("#example a").evaluateAll((links) =>
      links.map((link) => {
        const box = link.getBoundingClientRect()
        const after = getComputedStyle(link, "::after")
        const left = box.left + parseFloat(after.left)
        const width = parseFloat(after.width)
        return {
          left,
          right: left + width,
          width,
          height: parseFloat(after.height),
        }
      })
    )
    expect(targets).toHaveLength(2)
    for (const target of targets) {
      expect(target.width).toBeGreaterThanOrEqual(44)
      expect(target.height).toBeGreaterThanOrEqual(44)
    }
    expect(targets[0].right).toBeLessThanOrEqual(targets[1].left)
  })

  test("the view button stays in place when its label changes", async ({
    page,
  }) => {
    await page.goto("/lab/input")
    await waitForDemo(page)
    const compact = page.getByRole("button", { name: "Compact view" })
    const start = await compact.boundingBox()
    await compact.tap()
    const showcase = page.getByRole("button", { name: "Showcase view" })
    await expect(showcase).toBeVisible()
    // The press feedback scales the face until release.
    await expect.poll(() => showcase.boundingBox()).toEqual(start)
  })

  test("the focused chat draft survives a keyboard-sized viewport", async ({
    page,
  }) => {
    await page.goto("/lab/chat")
    await waitForDemo(page)
    const composer = page.locator("#chat textarea")
    await composer.tap()
    await composer.fill("Show overdue invoices")
    await page.setViewportSize({ width: 320, height: 420 })
    await expect(page.locator("#chat [data-slot=prompt-input]")).toBeInViewport(
      { ratio: 1 }
    )
    await expect(composer).toBeFocused()
    await page.setViewportSize({ width: 320, height: 690 })
    await expect(composer).toHaveValue("Show overdue invoices")
  })
})
