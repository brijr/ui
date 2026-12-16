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
    expect(item.choices.length).toBeGreaterThan(0)
    for (const id of item.choices)
      expect(rules).toContainEqual(
        expect.objectContaining({
          id,
          use: expect.arrayContaining([entry.name]),
        })
      )
    for (const slug of item.screens)
      expect(recipes).toContainEqual(
        expect.objectContaining({
          name: slug,
          kind: "screen",
          parts: expect.arrayContaining([entry.name]),
        })
      )
    // A page that fills the window, like chat, has no specimen sections.
    expect(item.sections[0]).toBe(entry.fill ? undefined : "example")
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
  expect(new Set(rules.map((r: { id: string }) => r.id)).size).toBe(
    rules.length
  )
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

test("screen decisions resolve to portable registry blocks", async ({
  request,
}) => {
  const { recipes } = await (await request.get("/composition.json")).json()
  const index = await (await request.get("/r/registry.json")).json()
  const names = screens.map((s) => s.name)
  const blocks = index.items.filter(
    (i: { type: string }) => i.type === "registry:block"
  )
  expect(blocks).toHaveLength(names.length)
  for (const name of names) {
    const recipe = recipes.find(
      (r: { kind: string; name: string }) =>
        r.kind === "screen" && r.name === name
    )
    const { decision } = recipe
    expect(names).toContain(decision.instead)
    expect(decision.instead).not.toBe(name)
    for (const key of ["when", "boundary", "compose", "narrow", "verify"])
      expect(decision[key]).toBeTruthy()
    const response = await request.get(new URL(recipe.registry).pathname)
    expect(response.ok()).toBe(true)
    const block = await response.json()
    expect(blocks).toContainEqual(
      expect.objectContaining({ name: block.name, meta: block.meta })
    )
    expect(block.meta.command).toEqual(recipe.command)
    expect(block.files[0].target).toBe("@components/screens/" + name + ".tsx")
    expect(block.files[0].content).not.toMatch(
      /["'`][/]lab[/]|@[/]components[/]lab/
    )
    expect(
      block.registryDependencies.map((url: string) => new URL(url).pathname)
    ).toEqual(recipe.parts.map((part: string) => "/r/" + part + ".json"))
    expect(recipe.command).toContain("@brijr/screen-" + name)
    if (recipe.assets) expect(recipe.command).toContain(recipe.assets.bundle)
  }
})

test("screen install command is readable on a phone", async ({
  page,
  context,
  request,
  browserName,
}) => {
  if (browserName === "chromium")
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto("/screens/photos")
  await page
    .getByRole("button", { name: "Show the code for Photo library" })
    .click()
  const dialog = page.getByRole("dialog")
  const command = dialog.locator("pre code").first()
  await expect(command).toContainText("@brijr/screen-photos")
  await expect(command).toContainText("/screen-assets/photos.tar")
  const usage = 'import Screen from "@/components/screens/photos"'
  await expect(dialog.locator("pre code").nth(1)).toHaveText(usage)
  if (browserName === "chromium") {
    const block = await (await request.get("/r/screen-photos.json")).json()
    for (const [name, text] of [
      ["Copy install command", block.meta.command],
      ["Copy import", usage],
    ]) {
      await dialog.getByRole("button", { name, exact: true }).click()
      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(text)
    }
  }
  expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
})
