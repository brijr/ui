import { expect, test, type Page } from "@playwright/test"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

// Hold back the framework and the dynamically imported demo. The first
// press must land on the real server HTML, before React can listen.
async function coldLoad(page: Page, name: string, press: () => Promise<void>) {
  const scripts = Promise.withResolvers<void>()
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise
    await route.continue()
  })
  try {
    await page.goto("/lab/" + name, { waitUntil: "commit" })
    await page.locator("main section").first().waitFor()
    expect(await page.evaluate(() => window.demoReady)).toBeUndefined()
    await press()
  } finally {
    scripts.resolve()
  }
  await page.waitForLoadState("load")
}

test("an early click opens one confirmation and Escape returns focus", async ({
  page,
}) => {
  const publish = page.locator("#confirm button").first()
  await coldLoad(page, "overlay-host", () => publish.click())
  const dialog = page.getByRole("alertdialog")
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(publish).toBeFocused()
  await expect(page.locator("#confirm output")).toHaveText("Canceled.")
})

test("an early keyboard press toggles once and the next press still works", async ({
  page,
}) => {
  const control = page.locator("#sizes [role=switch]").first()
  await coldLoad(page, "switch", () => control.press("Space"))
  await expect(control).toBeChecked()
  await control.press("Space")
  await expect(control).not.toBeChecked()
})

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test("an early tap copies the share link once", async ({ page }) => {
    const copies: string[] = []
    await page.exposeFunction("recordCopy", (value: string) => {
      copies.push(value)
    })
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { value: undefined })
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: (value: string) =>
            Reflect.get(window, "recordCopy")(value),
        },
      })
    })
    const share = page.locator("#icon button").first()
    await coldLoad(page, "share-button", () => share.tap())
    await expect(share).toHaveAttribute("data-status", "copied")
    expect(copies).toEqual(["https://ui.bridger.to/lab/share-button"])
  })
})

test("Escape cancels a pending press before the demo loads", async ({
  page,
}) => {
  const publish = page.locator("#confirm button").first()
  await coldLoad(page, "overlay-host", async () => {
    await publish.click()
    await page.keyboard.press("Escape")
  })
  await waitForDemo(page)
  await expect(page.getByRole("alertdialog")).toHaveCount(0)
  await publish.click()
  await expect(page.getByRole("alertdialog")).toBeVisible()
})

for (const [name, selector, attribute, value] of [
  [
    "accordion",
    "#open-state [data-slot=accordion-trigger]",
    "aria-expanded",
    "true",
  ],
  ["button", "#example [data-preview] button", "data-pending", ""],
  ["checkbox", "#states [role=checkbox]", "aria-checked", "true"],
  ["radio-group", "#items [role=radio]", "aria-checked", "true"],
  ["theme-toggle", "#states button", "aria-pressed", "true"],
]) {
  test("an early press works in " + name, async ({ page }) => {
    const button = page.locator(selector).first()
    await coldLoad(page, name, () => button.click())
    await expect(button).toHaveAttribute(attribute, value)
  })
}

test("an early dialog press returns focus on dismissal", async ({ page }) => {
  const opener = page.locator("#example [aria-haspopup=dialog]").first()
  await coldLoad(page, "dialog", () => opener.click())
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(opener).toBeFocused()
})

test("only the latest early copy request runs", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => {} },
    })
  })
  const buttons = page.locator("#icon button")
  await coldLoad(page, "copy-button", async () => {
    await buttons.first().click()
    await buttons.nth(1).click()
  })
  await expect(buttons.nth(1)).toHaveAttribute("data-status", "copied")
  await expect(buttons.first()).toHaveAttribute("data-status", "idle")
})

test("the page header handles an early theme change", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" })
  const toggle = page.getByRole("button", { name: "Toggle dark mode" })
  await coldLoad(page, "switch", () => toggle.click())
  await expect(page.locator("html")).toHaveClass(/dark/)
  await toggle.click()
  await expect(page.locator("html")).not.toHaveClass(/dark/)
})

test("sidebar search opens even if the demo has not loaded", async ({
  page,
}) => {
  const search = page.locator('nav[aria-label="Lab pages"] button').first()
  await coldLoad(page, "switch", () => search.click())
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(search).toBeFocused()
})

test("an early mobile menu press opens the page list", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const menu = page.getByRole("button", { name: /Menu, current page/ })
  await coldLoad(page, "switch", () => menu.click())
  await expect(page.getByRole("dialog")).toBeVisible()
})

test("a stale press cannot open a dialog after a slow load", async ({
  page,
}) => {
  await page.clock.install()
  const publish = page.locator("#confirm button").first()
  await coldLoad(page, "overlay-host", async () => {
    await publish.click()
    await page.clock.fastForward(2100)
  })
  await waitForDemo(page)
  await expect(page.getByRole("alertdialog")).toHaveCount(0)
  await publish.click()
  await expect(page.getByRole("alertdialog")).toBeVisible()
})

test("mobile search returns focus to the trigger", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const search = page.getByRole("button", { name: "Search pages" })
  await coldLoad(page, "switch", () => search.click())
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(search).toBeFocused()
})

for (const [platform, chord] of [
  ["MacIntel", "⌘K"],
  ["Win32", "Ctrl+K"],
]) {
  test(
    "the sidebar shows " +
      chord +
      " and the complete outline from the first paint",
    async ({ page }) => {
      await page.setViewportSize({ width: 1360, height: 819 })
      await page.addInitScript(
        (value) => Object.defineProperty(navigator, "platform", { value }),
        platform
      )
      await page.goto("/lab/checkbox")
      await waitForDemo(page)
      const key = page.locator('nav[aria-label="Lab pages"] kbd').first()
      const outline = page.getByRole("navigation", { name: "On this page" })
      const read = async () => ({
        shortcut: await key.innerText(),
        headings: await outline.getByRole("link").allTextContents(),
        current: await outline.locator('[aria-current="location"]').innerText(),
      })
      const hydrated = await read()
      expect(hydrated.shortcut).toBe(chord)
      expect(hydrated.headings).toEqual(["Example", "States", "Patterns"])
      expect(hydrated.current).toBe("Example")
      const scripts = Promise.withResolvers<void>()
      await page.route("**/*", async (route) => {
        if (route.request().resourceType() === "script") await scripts.promise
        await route.continue()
      })
      try {
        await page.reload({ waitUntil: "commit" })
        await expect(outline).toBeVisible()
        expect(await read()).toEqual(hydrated)
      } finally {
        scripts.resolve()
      }
      await waitForDemo(page)
      expect(await read()).toEqual(hydrated)
    }
  )
}

test.describe("screen drawers", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } })
  for (const [screen, button, field] of [
    ["docs", "Chapters", "Search docs"],
    ["photos", "Library", "Search photos"],
  ]) {
    test(
      button + " accepts the first tap before its script arrives",
      async ({ page }) => {
        const scripts = Promise.withResolvers<void>()
        await page.route("**/*", async (route) => {
          if (route.request().resourceType() === "script") await scripts.promise
          await route.continue()
        })
        const trigger = page.getByRole("button", { name: button, exact: true })
        try {
          await page.goto("/screens/" + screen, { waitUntil: "commit" })
          await trigger.tap()
          await expect(page.getByRole("dialog")).toHaveCount(0)
        } finally {
          scripts.resolve()
        }
        await expect(page.getByRole("dialog").getByLabel(field)).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(trigger).toBeFocused()
      }
    )
  }
})

test("the view switch and disclosures accept the first press before hydration", async ({
  page,
}) => {
  await coldLoad(page, "input", () =>
    page.getByRole("button", { name: "Compact view" }).click()
  )
  await expect(
    page.getByRole("button", { name: "Showcase view" })
  ).toBeVisible()
  await page.goto("/lab/slider")
  await waitForDemo(page)
  await expect(page.locator("#ruler-body")).toBeVisible()
  await page.getByRole("button", { name: "Showcase view" }).click()
  await expect(page.locator("#ruler-body")).toBeHidden()
  await coldLoad(page, "slider", () =>
    page.getByRole("button", { name: "Ruler", exact: true }).click()
  )
  await expect(page.locator("#ruler-body")).toBeVisible()
})

for (const [screen, role, name, initial] of [
  ["settings", "switch", "Comments", true],
  ["records", "checkbox", "Select all visible invoices", false],
] as const) {
  test(
    "cold screen press on " + screen + " takes effect exactly once",
    async ({ page }) => {
      const scripts = Promise.withResolvers<void>()
      await page.route("**/*", async (route) => {
        if (route.request().resourceType() === "script") await scripts.promise
        await route.continue()
      })
      const toggle = page.getByRole(role, { name })
      try {
        await page.goto("/screens/" + screen, { waitUntil: "commit" })
        await expect(toggle).toBeChecked({ checked: initial })
        await toggle.click()
      } finally {
        scripts.resolve()
      }
      await expect(toggle).toBeChecked({ checked: !initial })
      await toggle.press("Space")
      await expect(toggle).toBeChecked({ checked: initial })
    }
  )
}

test("an early keyboard step wraps the filmstrip once and keeps focus", async ({
  page,
}) => {
  const scripts = Promise.withResolvers<void>()
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise
    await route.continue()
  })
  const previous = page.getByRole("button", { name: "Previous photo" })
  const last = page.getByRole("button", { name: "Sky", exact: true })
  try {
    await page.goto("/screens/photos", { waitUntil: "commit" })
    await previous.press("Enter")
    await expect(last).toHaveAttribute("aria-pressed", "false")
  } finally {
    scripts.resolve()
  }
  await expect(last).toHaveAttribute("aria-pressed", "true")
  await expect(previous).toBeFocused()
  await page.getByRole("button", { name: "Next photo" }).press("Enter")
  await expect(
    page.getByRole("button", { name: "Salt Flats", exact: true })
  ).toHaveAttribute("aria-pressed", "true")
})
