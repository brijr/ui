import { expect, test, type Locator } from "@playwright/test"
import { screens } from "../components/lab/screens/catalog"

async function scrollTop(pane: Locator) {
  return pane.evaluate((el) => el.scrollTop)
}

test("workspace panels own overflow and editorial pages keep document scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 510 })
  for (const screen of screens) {
    await page.goto("/screens/" + screen.name)
    const height = await page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight)
      return window.scrollY
    })
    if (screen.profile === "Editorial")
      expect(height, screen.name).toBeGreaterThan(0)
    else expect(height, screen.name).toBe(0)
  }
})

test("returning to a chapter restores the reading position and playground draft", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1080, height: 540 })
  await page.goto("/screens/docs")
  const chapter = page.getByRole("region", { name: "Chapter", exact: true })
  const input = page.getByRole("textbox", { name: "Message" })
  await input.fill("Draft a reply")
  await chapter.evaluate((el) => (el.scrollTop = 172))
  await expect.poll(() => scrollTop(chapter)).toBe(172)
  await page
    .getByRole("navigation", { name: "Chapters" })
    .getByText("Installation")
    .click()
  await expect(page.locator("h1")).toHaveText("Installation")
  expect(await scrollTop(chapter)).toBe(0)
  await page.goBack()
  await expect(page.locator("h1")).toHaveText("Your first agent")
  await expect.poll(() => scrollTop(chapter)).toBe(172)
  await expect(input).toHaveValue("Draft a reply")
  await page.goForward()
  await expect(page.locator("h1")).toHaveText("Installation")
  await expect.poll(() => scrollTop(chapter)).toBe(0)
})

test("an inspector restores the right draft and scroll position for each ticket", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1080, height: 530 })
  await page.goto("/screens/issues")
  const inspector = page.getByRole("complementary", { name: "Issue details" })
  const note = inspector.getByLabel("Handoff note")
  await note.fill("Bring the screenshot")
  await inspector.evaluate((el) => (el.scrollTop = 100))
  const start = await scrollTop(inspector)
  expect(start).toBeGreaterThan(50)
  await page.getByRole("button", { name: /Trace tool calls/ }).click()
  await expect(note).toHaveValue("")
  await expect.poll(() => scrollTop(inspector)).toBe(0)
  await note.fill("Separate note")
  await page.getByRole("button", { name: /Preserve drafts/ }).click()
  await expect(note).toHaveValue("Bring the screenshot")
  await expect.poll(() => scrollTop(inspector)).toBe(start)
})

test("stepping across the ends of the filmstrip follows the selection without stealing focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1080, height: 560 })
  await page.goto("/screens/photos")
  const prev = page.getByRole("button", { name: "Previous photo" })
  await prev.press("Enter")
  await expect(
    page.getByRole("button", { name: "Sky", exact: true })
  ).toBeInViewport({ ratio: 1 })
  await expect(prev).toBeFocused()
  await page.getByRole("button", { name: "Next photo" }).press("Enter")
  await expect(
    page.getByRole("button", { name: "Salt Flats", exact: true })
  ).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => scrollY)).toBe(0)
})

test("even at high zoom the conversation and composer are reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 190 })
  await page.goto("/screens/agent")
  const thread = page.getByRole("region", { name: "Conversation" })
  expect((await thread.boundingBox())!.height).toBeGreaterThanOrEqual(96)
  const composer = page.getByPlaceholder("Search your notes…")
  await composer.scrollIntoViewIfNeeded()
  await composer.click()
  await composer.pressSequentially("cover")
  await expect(composer).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => scrollY)).toBe(0)
})

test.describe("touch", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true })
  test("changing width keeps the chapter search and dismisses its narrow overlay", async ({
    page,
  }) => {
    await page.goto("/screens/docs")
    await page.getByRole("button", { name: "Chapters", exact: true }).tap()
    const drawer = page.getByRole("dialog")
    await drawer.getByLabel("Search docs").fill("Routing")
    await page.setViewportSize({ width: 1080, height: 650 })
    await expect(drawer).toBeHidden()
    const search = page.getByRole("searchbox", { name: "Search docs" })
    await expect(search).toHaveValue("Routing")
    await expect(search).toBeFocused()
    await search.clear()
    await expect(page.getByRole("link", { name: "Routing" })).toBeVisible()
  })

  test("a filtered filmstrip takes over search focus on resize", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/screens/photos")
    await page.getByRole("button", { name: "Library", exact: true }).tap()
    const drawer = page.getByRole("dialog")
    await drawer.getByLabel("Search photos").fill("Salt")
    await page.setViewportSize({ width: 1080, height: 650 })
    await expect(drawer).toBeHidden()
    const field = page.getByRole("searchbox", { name: "Search photos" })
    await expect(field).toHaveValue("Salt")
    await expect(field).toBeFocused()
  })

  test("the inspector takes over a mobile note on resize", async ({ page }) => {
    await page.goto("/screens/issues")
    const row = page.getByRole("button", { name: /Trace tool calls/ })
    await row.tap()
    const drawer = page.getByRole("dialog")
    await drawer.getByLabel("Handoff note").fill("Keep the trace")
    await page.setViewportSize({ width: 1080, height: 650 })
    await expect(drawer).toBeHidden()
    await expect(
      page
        .getByRole("complementary", { name: "Issue details" })
        .getByLabel("Handoff note")
    ).toHaveValue("Keep the trace")
    await expect(row).toBeFocused()
  })

  test("the floating controls keep their clearance in short and narrow windows", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" })
    await page.goto("/screens/docs")
    const controls = page.getByRole("navigation", { name: "Screen references" })
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [1024, 768],
    ]) {
      await page.setViewportSize({ width, height })
      for (const dir of ["ltr", "rtl"]) {
        await page.evaluate((d) => (document.documentElement.dir = d), dir)
        const { gap, inset, clearance, targets } = await controls.evaluate(
          (el) => {
            const [a, b] = Array.from(el.children, (c) =>
              c.getBoundingClientRect()
            ).sort((x, y) => x.left - y.left)
            const frame = el.parentElement!
            return {
              gap: b.left - a.right,
              inset: innerHeight - a.bottom,
              clearance:
                a.top - frame.lastElementChild!.getBoundingClientRect().bottom,
              targets: Array.from(el.querySelectorAll("a,button"))
                .filter((c) => c.clientHeight)
                .map((c) =>
                  Math.min(
                    c.getBoundingClientRect().width,
                    c.getBoundingClientRect().height
                  )
                ),
            }
          }
        )
        expect(gap).toBeGreaterThanOrEqual(8)
        expect(clearance).toBeCloseTo(inset, 0)
        expect(Math.min(...targets)).toBeGreaterThanOrEqual(44)
      }
    }
  })

  test("the keyboard only yields when rotation leaves no visual viewport", async ({
    page,
  }) => {
    await page.goto("/screens/issues")
    const search = page.getByLabel("Search issues")
    await search.fill("Trace")
    const resize = async (height: number) =>
      page.evaluate(async (value) => {
        const v = visualViewport!
        Object.defineProperty(v, "height", { configurable: true, value })
        v.dispatchEvent(new Event("resize"))
        await new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done))
        )
        Reflect.deleteProperty(v, "height")
      }, height)
    await resize(250)
    await expect(search).toBeFocused()
    await resize(-44)
    await expect(search).not.toBeFocused()
    await expect(search).toHaveValue("Trace")
  })
})

test("hydration preserves the selection that the first keystroke replaces", async ({
  page,
}) => {
  const scripts = Promise.withResolvers<void>()
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise
    await route.continue()
  })
  const message = page.getByRole("textbox", { name: "Message" })
  try {
    await page.goto("/screens/docs", { waitUntil: "commit" })
    // A visible search result confirms React has adopted both fields below.
    await page.getByRole("searchbox").fill("xyzzy")
    await message.selectText()
    // Exercise the gap between React writing the server default and running
    // layout effects. A first keystroke here must replace the whole selection.
    const selection = await message.evaluate((field: HTMLTextAreaElement) => {
      const original = field.defaultValue
      field.defaultValue = original
      return field.value.slice(field.selectionStart, field.selectionEnd)
    })
    expect(selection).toBe("Urgent payment failure")
  } finally {
    scripts.resolve()
  }
  await expect(page.getByText("No chapters found")).toBeVisible()
  await expect(message).toBeFocused()
  await page.keyboard.insertText("Draft a reply")
  await expect(message).toHaveValue("Draft a reply")
})
