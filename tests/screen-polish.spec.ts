import { expect, test, type Page } from "@playwright/test"

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true })

test("clear returns focus to the visible search field", async ({ page }) => {
  for (const name of ["docs", "issues", "photos"]) {
    await page.goto("/screens/" + name)
    const input = page.getByRole("searchbox").first()
    await input.fill("nothing-matches-xyz")
    await button(
      page,
      name === "docs" ? "Clear search" : "Clear filters"
    ).press("Enter")
    await expect(input).toBeFocused()
    await expect(input).toHaveValue("")
  }
})

test("a stopped run stays stopped and an edited input marks the previous result", async ({
  page,
}) => {
  await page.goto("/screens/docs")
  await button(page, "Run agent").click()
  await button(page, "Stop run").click()
  await expect(page.getByRole("status")).toContainText("Run stopped")
  await button(page, "Run agent").click()
  await expect(page.getByRole("status")).toContainText("Escalated")
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("Another question")
  await expect(page.getByRole("status")).toContainText("Message changed")
  await page.getByRole("radio", { name: "Output" }).click()
  await expect(page.getByText("Previous run")).toBeVisible()
})

test("a stopped search, retry and no results leave the next draft alone", async ({
  page,
}) => {
  await page.goto("/screens/agent")
  const composer = page.getByPlaceholder("Search your notes…")
  await composer.fill("xyzzy")
  await expect(button(page, "Send")).toBeEnabled()
  await composer.press("Enter")
  await composer.fill("next note")
  await button(page, "Stop").click()
  await expect(composer).toBeFocused()
  await button(page, "Retry").click()
  await button(page, "Show all notes").click()
  await expect(page.getByText("Edition size", { exact: true })).toBeVisible()
  await expect(composer).toHaveValue("next note")
})

test("arrow navigation follows focus on desktop and waits for Enter on mobile", async ({
  page,
}) => {
  await page.goto("/screens/issues")
  const first = page.locator("#row-BR-218")
  const second = page.locator("#row-BR-217")
  await first.press("ArrowDown")
  await expect(second).toBeFocused()
  await expect(second).toHaveAttribute("aria-pressed", "true")
  const note = page.getByLabel("Handoff note")
  await note.fill("Signed off")
  await button(page, "Add note").click()
  await expect(note).toBeFocused()
  await expect(
    page.getByRole("list", { name: "Issue activity" })
  ).toContainText("Signed off")
  await page.setViewportSize({ width: 375, height: 667 })
  await second.press("Home")
  await expect(first).toBeFocused()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await first.press("Enter")
  await expect(page.getByRole("dialog")).toBeVisible()
})

test("undoing a save leaves notification switches and focus intact on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/screens/settings")
  const name = page.getByLabel("Workspace name")
  const toggle = page.getByRole("switch").first()
  await toggle.click()
  await expect(toggle).not.toBeChecked()
  const before = await toggle.boundingBox()
  await name.fill("Print office")
  await expect(page.getByRole("status")).toHaveText("Unsaved changes")
  await name.press("Control+Enter")
  await expect(page.getByRole("status")).toHaveText("Saved in this preview.")
  expect(await toggle.boundingBox()).toEqual(before)
  await button(page, "Undo save").click()
  await expect(name).toHaveValue("Horizon Press")
  await expect(name).toBeFocused()
  await expect(toggle).not.toBeChecked()
})

test("clearing an invoice selection and restoring source order work on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto("/screens/records")
  const sort = button(page, "Amount")
  const check = page.getByRole("checkbox").first()
  await check.click()
  await expect(button(page, "Clear selection")).toBeInViewport({ ratio: 1 })
  await button(page, "Clear selection").click()
  await expect(page.getByLabel("Search invoices")).toBeFocused()
  await expect(check).not.toBeChecked()
  for (const state of ["ascending", "descending", "none"]) {
    await sort.press("Enter")
    await expect(
      page.getByRole("columnheader", { name: "Amount" })
    ).toHaveAttribute("aria-sort", state)
  }
})

test("proof edits survive a reconnect and shortcuts never undo a search", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/screens/photos")
  const save = button(page, "Export JPEG")
  await expect(save).toBeEnabled()
  const rotate = button(page, "Rotate clockwise")
  await rotate.press("Enter")
  await rotate.press("Control+z")
  await expect(page.getByText("2560 × 1707 px")).toBeVisible()
  await rotate.press("Control+Shift+z")
  const search = page.getByLabel("Search photos")
  await search.press("Control+z")
  await expect(page.getByText("1707 × 2560 px")).toBeVisible()
  await context.setOffline(true)
  await button(page, "Next photo").click()
  await expect(button(page, "Try again")).toBeVisible()
  await context.setOffline(false)
  await expect(save).toBeEnabled()
  await button(page, "Previous photo").click()
  await expect(page.getByText("1707 × 2560 px")).toBeVisible()
})

test("undo reset restores the cut and a reconnect restores only the requested print", async ({
  page,
  context,
}) => {
  await page.goto("/screens/product")
  await expect(button(page, "Save image")).toBeEnabled()
  const slider = page.getByRole("slider").first()
  await slider.press("ArrowRight")
  await expect(slider).toHaveValue("19")
  await button(page, "Reset strips and shift").click()
  await button(page, "Undo reset").click()
  await expect(slider).toHaveValue("19")
  await context.setOffline(true)
  await page.getByRole("radio", { name: "Lake" }).click()
  await expect(button(page, "Try again")).toBeVisible()
  await expect(button(page, "Save image")).toBeDisabled()
  await context.setOffline(false)
  await expect(button(page, "Save image")).toBeEnabled()
  await expect(page.locator("canvas")).toHaveAccessibleName(/mountain lake/)
})

for (const [name, file] of [
  ["article", "dusk.jpg"],
  ["files", "lake.jpg"],
]) {
  test(
    name + " can retry even when an image failed before hydration",
    async ({ page }) => {
      const path = "**/lab/art/" + file
      await page.route(path, (r) => r.abort())
      await page.goto("/screens/" + name)
      const retry = button(page, "Try again")
      await expect(retry).toBeVisible()
      const trigger = page.locator('button[aria-label^="Enlarge"]').first()
      const before = await trigger.boundingBox()
      await page.unroute(path)
      await retry.press("Enter")
      await expect(trigger).toBeFocused()
      await expect
        .poll(() =>
          trigger
            .locator("img:visible")
            .evaluate((el: HTMLImageElement) => el.naturalWidth)
        )
        .toBeGreaterThan(0)
      expect(await trigger.boundingBox()).toEqual(before)
      await trigger.press("Enter")
      await expect(page.getByRole("dialog")).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(trigger).toBeFocused()
    }
  )
}

test("the live kit names the visible image until a failed replacement loads", async ({
  page,
}) => {
  const path = "**/dusk-print.webp"
  await page.route(path, (r) => r.abort())
  await page.goto("/screens/kit")
  await page.getByRole("radio", { name: "Segments" }).click()
  await page.getByRole("radio", { name: "Dusk" }).click()
  await expect(button(page, "Try again")).toBeVisible()
  const art = page.getByRole("img", { name: /strips/ })
  await expect(art).toHaveAccessibleName(/Lake/)
  await page.unroute(path)
  await button(page, "Try again").click()
  await expect(art).toHaveAccessibleName(/Dusk/)
})

test("native edits made before the screen loads become the initial draft", async ({
  page,
}) => {
  for (const screen of [
    "agent",
    "files",
    "records",
    "settings",
    "product",
    "issues",
    "docs",
    "photos",
  ]) {
    await test.step(screen, async () => {
      const scripts = Promise.withResolvers<void>()
      await page.route("**/*", async (route) => {
        if (route.request().resourceType() === "script") await scripts.promise
        await route.continue()
      })
      const search = page.getByRole("searchbox").first()
      const field =
        screen === "agent"
          ? page.getByPlaceholder("Search your notes…")
          : screen === "settings"
            ? page.getByLabel("Workspace name")
            : screen === "product"
              ? page.getByLabel("Print title")
              : search
      try {
        await page.goto("/screens/" + screen, { waitUntil: "commit" })
        await field.fill("xyzzy")
        if (screen === "docs")
          await page
            .getByRole("textbox", { name: "Message", exact: true })
            .fill("Review draft")
        if (screen === "product")
          await page.getByRole("slider").first().press("ArrowRight")
      } finally {
        scripts.resolve()
      }
      await page.waitForLoadState("load")
      await page.unroute("**/*")
      if (screen === "agent") await expect(button(page, "Send")).toBeEnabled()
      else if (screen === "settings")
        await expect(button(page, "Save changes")).toBeEnabled()
      else if (screen === "product") {
        await expect(page.locator("figcaption")).toContainText("xyzzy")
        await expect(page.locator("canvas")).toHaveAccessibleName(/19 strips/)
      } else
        await expect(
          page
            .getByText(
              /^No (matching files|invoices match|issues match|chapters found|matches)/
            )
            .first()
        ).toBeVisible()
      await expect(field).toHaveValue("xyzzy")
      if (screen === "docs")
        await expect(
          page.getByRole("textbox", { name: "Message", exact: true })
        ).toHaveValue("Review draft")
    })
  }
})
