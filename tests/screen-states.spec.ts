import { expect, test, type Page } from "@playwright/test"

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true })
const row = (page: Page, id: number) => page.locator("#row-BR-" + id)

test.describe("agent issues", () => {
  test.beforeEach(({ page }) => page.goto("/screens/issues").then(() => {}))

  test("the sidebar filters the queue and still names its icons when collapsed", async ({
    page,
  }) => {
    const nav = page.getByRole("navigation", { name: "Filter issues" })
    const agent = nav.getByRole("button", { name: "Codex" })
    await agent.click()
    await expect(agent).toHaveAttribute("aria-current", "true")
    await expect(row(page, 218)).toBeVisible()
    await expect(row(page, 217)).toHaveCount(0)
    await button(page, "Toggle sidebar").click()
    await expect(nav.getByRole("button", { name: "Claude" })).toHaveAttribute(
      "title",
      "Claude"
    )
    // The picture stays while the label beside it fades.
    await expect(agent.locator("img").first()).toBeVisible()
    await expect(agent.locator("i")).toHaveCSS("opacity", "1")
  })

  test("a command moves the open issue and Undo puts it back", async ({
    page,
  }) => {
    await expect(button(page, "Commands")).toBeEnabled()
    await page.keyboard.press("ControlOrMeta+k")
    const input = page.getByRole("combobox", { name: "Search commands" })
    await expect(input).toBeFocused()
    await input.fill("move to done")
    await input.press("Enter")
    await expect(input).toHaveCount(0)
    await expect(row(page, 218)).toContainText("Done")
    await button(page, "Undo").click()
    await expect(row(page, 218)).toContainText("In progress")
  })

  test("a row's menu moves its own issue and closes", async ({ page }) => {
    await row(page, 216).click({ button: "right" })
    await page.getByRole("menuitem", { name: "Move to" }).press("ArrowRight")
    await page.getByRole("menuitemradio", { name: "Done" }).press("Enter")
    await expect(page.getByRole("menu")).toHaveCount(0)
    await expect(row(page, 216)).toContainText("Done")
    await expect(row(page, 218)).toHaveAttribute("aria-pressed", "true")
  })

  test("deleting moves focus to the next issue and can be undone", async ({
    page,
  }) => {
    await button(page, "More actions").click()
    await page.getByRole("menuitem", { name: "Delete" }).click()
    await expect(row(page, 218)).toHaveCount(0)
    await expect(row(page, 217)).toBeFocused()
    await button(page, "Undo").click()
    await expect(row(page, 218)).toHaveAttribute("aria-pressed", "true")
  })
})

test.describe("invoices", () => {
  test.beforeEach(({ page }) => page.goto("/screens/records").then(() => {}))

  test("a date range filters every page and clears", async ({ page }) => {
    const footer = page.getByText(/^\d+ invoices?$/)
    await expect(footer).toHaveText("20 invoices")
    await page
      .getByRole("navigation", { name: /pagination/i })
      .getByText("3", { exact: true })
      .click()
    await expect(
      page.getByRole("cell", { name: "#1029", exact: true })
    ).toBeVisible()
    const from = page.getByLabel("Due from")
    const to = page.getByLabel("Due to")
    await from.fill("11/01/2026")
    await from.press("Tab")
    await to.fill("11/30/2026")
    await to.press("Enter")
    await expect(footer).toHaveText("7 invoices")
    await expect(
      page.getByRole("cell", { name: "#1040", exact: true })
    ).toBeVisible()
    await button(page, "Clear dates").click()
    await expect(footer).toHaveText("20 invoices")
  })

  test("an invoice opens, is marked as paid and is reopened by Undo", async ({
    page,
  }) => {
    await button(page, "Juniper Press, invoice 1048").click()
    const sheet = page.getByRole("dialog", { name: "Juniper Press" })
    await expect(sheet.getByText("Trimming and folding")).toBeVisible()
    await sheet.getByRole("button", { name: "Mark as paid" }).click()
    await expect(sheet.getByText("Paid", { exact: true })).toBeVisible()
    await button(page, "Undo").click()
    await expect(sheet.getByText("Open", { exact: true })).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(button(page, "Juniper Press, invoice 1048")).toBeFocused()
  })

  test("the selection bar fits a small phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page
      .getByRole("checkbox", { name: "Select all visible invoices" })
      .click()
    const bar = page.getByRole("status").filter({ hasText: "8 selected" })
    expect(
      await bar.evaluate((el) => el.scrollWidth - el.clientWidth)
    ).toBeLessThanOrEqual(0)
    await button(page, "Mark paid").click()
    await expect(page.getByText("3 invoices marked as paid")).toBeVisible()
    await expect(page.getByLabel("Search invoices")).toBeFocused()
  })
})

for (const [name, thing] of [
  ["issues", "issues"],
  ["records", "invoices"],
]) {
  test(`${name} shows its empty, loading and error states`, async ({
    page,
  }) => {
    await page.goto("/screens/" + name)
    const pick = async (label: string) => {
      await page.getByRole("button", { name: /^State: / }).click()
      await page.getByRole("menuitemradio", { name: label }).click()
      await page.keyboard.press("Escape")
    }
    await pick("Empty")
    await expect(
      page.getByRole("heading", { name: `No ${thing} yet` })
    ).toBeVisible()
    await pick("Loading")
    await expect(page).toHaveURL(/state=loading/)
    await expect(
      page.getByRole("status").filter({ hasText: "Loading " + thing })
    ).toHaveCount(1)
    await page.goto(`/screens/${name}?state=error`)
    await expect(
      page.getByRole("heading", { name: `Couldn’t load ${thing}` })
    ).toBeVisible()
    await button(page, "Try again").click()
    await expect(page).not.toHaveURL(/state=/)
    await expect(
      name === "issues"
        ? row(page, 218)
        : page.getByRole("cell", { name: "#1048", exact: true })
    ).toBeVisible()
  })
}
