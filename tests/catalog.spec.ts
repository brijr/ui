import { expect, test } from "@playwright/test"
import { labGroups } from "../components/lab/entries"

test("the overview shows every component as a tile, in the sidebar's groups", async ({
  page,
}) => {
  await page.goto("/")
  const index = page.locator("#components")
  for (const { title, entries } of labGroups) {
    const group = index
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: title, exact: true }) })
    expect(
      await group
        .getByRole("link")
        .evaluateAll((links) => links.map((el) => el.getAttribute("href")))
    ).toEqual(entries.map((entry) => "/lab/" + entry.name))
  }
  // Every tile draws something.
  expect(
    await index
      .locator("[data-preview]")
      .evaluateAll((tiles) =>
        tiles
          .filter((tile) => !tile.firstElementChild?.childElementCount)
          .map((tile) => tile.getAttribute("data-preview"))
      )
  ).toEqual([])
})

test("a reference fragment opens the correct group even on the first visit", async ({
  page,
}) => {
  for (const id of ["form", "install"]) {
    await page.goto("about:blank")
    await page.goto("/#" + id)
    const section = page.locator("#" + id)
    await expect(section.locator("h2").first()).toBeInViewport({ ratio: 1 })
    await expect(
      page.locator("main h2 button[aria-expanded=true]")
    ).toHaveCount(1)
  }
})

test("sidebar disclosures follow cross-group navigation and keyboard focus", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1340, height: 850 })
  await page.goto("/lab/button")
  const nav = page.getByRole("navigation", { name: "Lab pages" })
  const group = (name: string) => nav.getByRole("button", { name, exact: true })
  await expect(group("Actions")).toHaveAttribute("aria-expanded", "true")
  await expect(group("Forms")).toHaveAttribute("aria-expanded", "false")
  await group("Forms").press("Space")
  // On macOS, WebKit uses Option-Tab to include links.
  await page.keyboard.press(
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab"
  )
  const first = nav.getByRole("link", { name: "Autocomplete", exact: true })
  await expect(first).toBeFocused()
  await first.press("Enter")
  await expect(page).toHaveURL(/lab\/autocomplete$/)
  await expect(first).toHaveAttribute("aria-current", "page")
  await expect(group("Actions")).toHaveAttribute("aria-expanded", "false")
  await page.goBack()
  await expect(
    nav.getByRole("link", { name: "Button", exact: true })
  ).toBeInViewport()
})

test("a pending example has a stable face, and copying uses the actual install command", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 850 })
  const copies: string[] = []
  await page.exposeFunction("captureCommand", (s: string) => copies.push(s))
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: (
          window as unknown as { captureCommand: (s: string) => void }
        ).captureCommand,
      },
    })
  )
  await page.goto("/lab/button")
  const button = page.locator("#example [data-preview] button")
  await expect(
    page.getByRole("navigation", { name: "On this page" })
  ).toBeAttached()
  const box = await button.boundingBox()
  await button.click()
  await expect(button).toHaveAttribute("data-pending", "")
  await expect.poll(() => button.boundingBox()).toEqual(box)
  await expect(button).not.toHaveAttribute("data-pending")
  await expect(button).toHaveAccessibleName(/Saved/)
  expect(await button.boundingBox()).toEqual(box)
  await page.getByRole("button", { name: "Copy install command" }).click()
  await expect
    .poll(() => copies)
    .toEqual(["npx shadcn@latest add @brijr/button"])
})

test.describe("phone controls", () => {
  test.use({ viewport: { width: 320, height: 680 }, hasTouch: true })
  test("the install drawer exposes source and command without crowding the title", async ({
    page,
  }) => {
    await page.goto("/lab/combobox")
    const install = page.getByRole("button", { name: "Install", exact: true })
    const title = page.getByRole("heading", {
      name: "Combobox",
      exact: true,
      level: 1,
    })
    expect(
      Math.abs(
        (await install.boundingBox())!.y - (await title.boundingBox())!.y
      )
    ).toBeLessThan(10)
    await install.tap()
    const sheet = page.getByRole("dialog", { name: "Install Combobox" })
    await expect(sheet.getByRole("link", { name: "Source" })).toHaveAttribute(
      "href",
      /components\/ui\/combobox.tsx$/
    )
    await expect(sheet.locator("code")).toHaveText(
      "npx shadcn@latest add @brijr/combobox"
    )
    await sheet.getByRole("button", { name: "Close" }).tap()
    await expect(sheet).toBeHidden()
    await expect(install).toBeFocused()
  })
  test("both corner pills fit a small phone with full touch targets", async ({
    page,
  }) => {
    await page.goto("/screens/photos")
    const bar = page.getByRole("navigation", { name: "Screen references" })
    const [back, actions] = await bar
      .locator(":scope > div")
      .evaluateAll((pills) =>
        pills.map((pill) => {
          const { left, right, bottom, height } = pill.getBoundingClientRect()
          return {
            left,
            right,
            bottom,
            height,
            radius: parseFloat(getComputedStyle(pill).borderRadius),
          }
        })
      )
    expect(back.bottom).toBe(actions.bottom)
    expect(back.bottom).toBe(680 - back.left)
    expect(back.left).toBe(320 - actions.right)
    expect(back.left).toBeGreaterThanOrEqual(8)
    expect(actions.left - back.right).toBeGreaterThanOrEqual(8)
    for (const pill of [back, actions]) {
      expect(pill.height).toBeLessThan(54)
      expect(pill.radius).toBeGreaterThanOrEqual(pill.height / 2)
    }
    const targets = await bar
      .locator("button:visible, a:visible")
      .evaluateAll((els) =>
        els.map((el) => {
          const { width, height } = el.getBoundingClientRect()
          return Math.min(width, height)
        })
      )
    expect(targets).toHaveLength(4)
    expect(Math.min(...targets)).toBeGreaterThanOrEqual(44)
    await bar.getByRole("button", { name: "Details" }).tap()
    const dialog = page.getByRole("dialog")
    await dialog.getByRole("button", { name: "Toggle dark mode" }).tap()
    await expect(page.locator("html")).toHaveClass(/dark/)
    await dialog.getByRole("button", { name: "Close", exact: true }).tap()
    await expect(dialog).toBeHidden()
  })
})

test("a phone can browse categories and return to the selected component", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.goto("/")
  const menu = page.getByRole("button", { name: /Menu, current page/ })
  const sheet = page.getByRole("dialog", { name: "Browse brijr/ui" })
  await menu.click()
  await sheet.getByRole("button", { name: "Forms", exact: true }).click()
  const item = sheet.getByRole("link", { name: "File Input", exact: true })
  await item.click()
  await expect(page).toHaveURL(/lab\/file-input$/)
  await expect(sheet).toBeHidden()
  await menu.click()
  await expect(item).toHaveAttribute("aria-current", "page")
  await expect(item).toBeInViewport({ ratio: 1 })
  expect(await sheet.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
})
