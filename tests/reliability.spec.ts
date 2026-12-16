import { expect, test, type Page } from "@playwright/test"
import axe from "axe-core"
import { labEntries } from "../components/lab/entries"
import { observeDemo, waitForDemo } from "./demo-ready"

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  })
  expect(overflow).toBeLessThanOrEqual(0)
}

test.beforeEach(async ({ page }) => observeDemo(page))
async function visit(page: Page, name: string) {
  await page.goto("/lab/" + name, { waitUntil: "domcontentloaded" })
  await waitForDemo(page)
  await page.evaluate(async () => {
    await document.fonts.ready
    // ResizeObserver sets the keyboard tab stops after the content measures.
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done()))
    )
  })
}

test("the example picker fetches on demand, retries and copies the selected TSX", async ({
  page,
  context,
  request,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 660 })
  if (browserName === "chromium")
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
  const file = "/snippets/input.json"
  let fetched = 0
  await page.route("**" + file, (route) =>
    ++fetched === 1 ? route.abort() : route.continue()
  )
  await visit(page, "input")
  expect(fetched).toBe(0)
  const button = page.getByRole("button", { name: "Example code" })
  await button.click()
  const dialog = page.getByRole("dialog", { name: "Input code" })
  await dialog.getByRole("button", { name: "Try again" }).click()
  await dialog.getByRole("combobox").click()
  await page.getByRole("option", { name: "Types", exact: true }).click()
  const data = await (await request.get(file)).json()
  const selected = data.find((s: { title: string }) => s.title === "Types")
  await expect(dialog.locator("code").last()).toContainText("type=")
  await expect(dialog.locator("code").first()).toHaveText(
    "npx shadcn@latest add " +
      selected.parts.map((n: string) => "@brijr/" + n).join(" ")
  )
  await dialog.getByRole("button", { name: "Copy code" }).click()
  if (browserName === "chromium")
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(selected.code)
  expect(
    await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)
  ).toBeLessThanOrEqual(1)
  await page.keyboard.press("Escape")
  await expect(button).toBeFocused()
})

test("default catalog content passes automated WCAG A and AA rules", async ({
  page,
}) => {
  test.setTimeout(180_000)
  await page.addInitScript({ content: axe.source })
  for (const { name } of labEntries) {
    await visit(page, name)
    const failures = await page.evaluate(async () => {
      const result = await (
        window as typeof window & { axe: typeof axe }
      ).axe.run("main", {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      })
      return result.violations.map(({ id, nodes }) => [
        id,
        nodes.map((n) => n.target),
      ])
    })
    expect.soft(failures, name).toEqual([])
  }
})

test("mixed scripts and unbroken tokens stay inside the phone viewport", async ({
  page,
}) => {
  test.setTimeout(120_000)
  await page.setViewportSize({ width: 320, height: 690 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const { name, fill } of labEntries) {
    // A page that fills the window, like chat, has no example preview.
    if (fill) continue
    await visit(page, name)
    const result = await page.evaluate(() => {
      const preview = document.querySelector("#example [data-preview]")!
      const value =
        "Veröffentlichungsberechtigungen" + "🎉Примерتقرير".repeat(8)
      for (const el of preview.querySelectorAll(
        "button,label,[data-slot$=title],[data-slot=message-content],[data-slot=badge],p,[data-slot=field-description],a,output"
      )) {
        if (el.closest("pre,svg,[aria-hidden=true]")) continue
        const text = Array.from(el.childNodes).find(
          (n) => n.nodeType === 3 && (n.textContent?.trim().length ?? 0) > 2
        )
        if (text) text.textContent = value
      }
      const root = document.documentElement
      return root.scrollWidth - root.clientWidth
    })
    expect.soft(result, name).toBeLessThanOrEqual(0)
  }
})

test("forced colors preserve keyboard focus and the announced checked state", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  await visit(page, "checkbox")
  const group = page.locator("#example")
  const check = group.getByRole("checkbox").first()
  await page.keyboard.press("Tab")
  await check.focus()
  expect(
    await check.evaluate(
      (el) =>
        el.matches(":focus-visible") &&
        getComputedStyle(el).outlineStyle !== "none"
    )
  ).toBe(true)
  await check.press("Space")
  await expect(check).toBeChecked()
  await expect(check).toHaveAccessibleName(/.+/)
  await expect(group.getByRole("checkbox", { checked: true })).toHaveCount(4)
  await check.press("Space")
  await expect(group.getByRole("checkbox", { checked: true })).toHaveCount(0)
})

test("halving the 1280 by 800 CSS viewport preserves the 200% zoom return path", async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 400 })
  for (const name of ["dialog", "sheet"]) {
    await visit(page, name)
    const edit = page
      .locator("#example")
      .getByRole("button", { name: "Edit profile" })
    await edit.press("Enter")
    const modal = page.getByRole("dialog", { name: "Edit profile" })
    const save = modal.getByRole("button", { name: "Save changes" })
    await save.focus()
    await expect(save).toBeInViewport()
    await expect(modal).toHaveAccessibleDescription(/comments/)
    await page.keyboard.press("Escape")
    await expect(edit).toBeFocused()
    await expectNoOverflow(page)
  }
})

test("streamed text stays quiet and a completed answer is exposed once", async ({
  page,
}) => {
  await visit(page, "chat")
  const input = page.locator("#chat textarea")
  await input.fill("Which invoices are open?")
  await input.press("Enter")
  const reply = page.locator('#chat [data-from="assistant"]').last()
  const spoken = page
    .locator("[data-ui-sdk-announcer][aria-live=polite]")
    .filter({ hasText: "1042" })
  await expect(reply).toHaveAttribute("data-status", "streaming")
  await expect(spoken).toHaveCount(0)
  await expect(reply).toHaveAttribute("aria-busy", "true")
  await expect(reply).toContainText("invoices")
  await expect(reply).toHaveAttribute("data-status", "done")
  await expect(spoken).toHaveCount(1)
})

test("large prices, missing amounts and bidirectional filenames stay usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 670 })
  await visit(page, "number-input")
  const output = page.locator("#example output")
  const price = page.locator("#example [data-slot=number-input-control]")
  await price.fill("")
  await price.blur()
  await expect(output).toContainText("No price")
  await price.fill("999999999.99")
  await price.blur()
  // The price commits to the closest $50 step on blur.
  await expect(output).toContainText("3,000,000,000.00")
  await expectNoOverflow(page)
  await visit(page, "file-input")
  await page.evaluate(() => (document.documentElement.dir = "rtl"))
  const name = "مراجعة-" + "الوثائق".repeat(12) + "-最終版.csv"
  await page
    .locator('#example input[type="file"]')
    .setInputFiles({ name, mimeType: "text/csv", buffer: Buffer.from("1") })
  const item = page
    .locator("#example [data-slot=file-input-item]")
    .filter({ hasText: name })
  const remove = item.getByRole("button")
  await expect(remove).toHaveAccessibleName(new RegExp(name))
  await remove.click()
  await expect(item).toHaveCount(0)
  await expectNoOverflow(page)
})

test("listbox metadata follows selection on a tinted row", async ({ page }) => {
  await page.addInitScript({ content: axe.source })
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme })
    await visit(page, "listbox")
    await page
      .getByRole("button", { name: /^States/ })
      .first()
      .click()
    // Axe composites text with every ancestor. Let the States panel finish
    // its entrance so we measure the selected rows at their actual contrast.
    await expect(page.locator("#states-body")).toHaveCSS("opacity", "1")
    const choices = page.getByRole("listbox", { name: "Recorded clips" })
    const options = choices.getByRole("option")
    for (const i of [0, 1]) {
      await options.nth(i).click()
      await expect(options.nth(i)).toHaveAttribute("aria-selected", "true")
      const result = await choices.evaluate(async (el) => {
        const report = await (
          window as typeof window & { axe: typeof axe }
        ).axe.run(el, {
          runOnly: ["color-contrast"],
        })
        return report.violations.map((violation) =>
          violation.nodes.map((node) => node.failureSummary)
        )
      })
      expect(result).toEqual([])
    }
  }
})
