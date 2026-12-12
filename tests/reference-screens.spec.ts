import { expect, test, type Page } from "@playwright/test"
import { readFile } from "node:fs/promises"

async function visit(page: Page, name: string) {
  await page.goto("/screens/" + name)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  await expect(page.locator("main h1")).toBeVisible()
}
async function download(page: Page, label: string) {
  const pending = page.waitForEvent("download")
  await page
    .getByRole("main")
    .getByRole("link", { name: label })
    .or(page.getByRole("main").getByRole("button", { name: label }))
    .click()
  const file = await pending
  return {
    name: file.suggestedFilename(),
    bytes: await readFile(await file.path()),
  }
}

test("photo edits belong to a single image and export the actual crop", async ({
  page,
}) => {
  await visit(page, "photos")
  const proof = page.locator("canvas[role=img]")
  const adjustment = page.getByRole("slider", { name: "Exposure" })
  await expect(page.getByText("2560 × 1707 px")).toBeVisible()
  const pixel = () =>
    proof.evaluate(
      (el: HTMLCanvasElement) =>
        el.getContext("2d")!.getImageData(30, 30, 1, 1).data[0]
    )
  await expect.poll(pixel).toBeGreaterThan(1)
  const start = await pixel()
  await adjustment.press("PageDown")
  await expect.poll(pixel).toBeLessThan(start)
  await page.getByRole("button", { name: "Undo adjustment" }).click()
  await expect.poll(pixel).toBe(start)
  await page.getByRole("button", { name: "Redo adjustment" }).click()
  await expect.poll(pixel).toBeLessThan(start)
  await page.getByRole("radio", { name: "1:1" }).click()
  await expect(page.getByText("1707 × 1707 px")).toBeVisible()
  await page.getByRole("button", { name: "Next photo" }).click()
  await expect(adjustment).toHaveValue("0")
  await page.getByRole("button", { name: "Previous photo" }).click()
  await expect(page.getByText("1707 × 1707 px")).toBeVisible()
  await page.getByRole("radio", { name: "Original" }).click()
  await expect.poll(pixel).toBe(start)
  await page.getByRole("radio", { name: "Edit", exact: true }).click()
  const result = await download(page, "Export JPEG")
  expect(result.name).toBe("Salt Flats-edit.jpg")
  const size = await page.evaluate(async (data) => {
    const img = new Image()
    img.src = "data:image/jpeg;base64," + data
    await img.decode()
    return [img.naturalWidth, img.naturalHeight]
  }, result.bytes.toString("base64"))
  expect(size).toEqual([1707, 1707])
})

test("photo import recovers from a bad file and rapid keyboard navigation", async ({
  page,
}) => {
  await visit(page, "photos")
  await expect(page.getByText("2560 × 1707 px")).toBeVisible()
  const choose = async () => {
    const picker = page.waitForEvent("filechooser")
    await page.getByRole("button", { name: "Import", exact: true }).click()
    return picker
  }
  const first = await choose()
  await first.setFiles({
    name: "bad.png",
    mimeType: "image/png",
    buffer: Buffer.from("broken"),
  })
  await expect(
    page.getByRole("alert").filter({ hasText: "skipped" })
  ).toBeVisible()
  const retry = await choose()
  await retry.setFiles("public/lab/art/ice.jpg")
  const selected = page.getByRole("button", { name: "ice.jpg", exact: true })
  await expect(selected).toHaveAttribute("aria-pressed", "true")
  await selected.press("ArrowDown")
  await page.keyboard.press("ArrowUp")
  await expect(selected).toBeFocused()
  await expect(page.getByText("960 × 1440 px")).toHaveCount(0)
  await page.getByRole("button", { name: "Rotate clockwise" }).click()
  await expect(page.getByText("960 × 1440 px")).toBeVisible()
  await page.getByRole("button", { name: "Star photo" }).click()
  await page.getByRole("radio", { name: "Starred" }).click()
  await expect(selected).toBeVisible()
  await page.getByLabel("Search photos").fill("zzzzz")
  await page.getByRole("button", { name: "Clear filters" }).click()
  await expect(selected).toBeVisible()
})

test("create an issue, edit it and export the filtered handoff", async ({
  page,
}) => {
  await visit(page, "issues")
  await page.getByRole("button", { name: "New issue" }).click()
  const form = page.getByRole("dialog")
  await form.getByLabel("Title").fill("Check the dark theme")
  await form.getByLabel("Agent brief").fill("Compare both sizes.")
  await form
    .getByLabel("Acceptance criteria")
    .fill("Open the editor\nCompare the pixels")
  await form.getByRole("button", { name: "Create issue" }).click()
  const panel = page.getByRole("complementary", { name: "Issue details" })
  await expect(
    panel.getByRole("heading", { name: "Check the dark theme" })
  ).toBeVisible()
  for (const [label, value] of [
    ["agent", "Codex"],
    ["status", "In progress"],
    ["priority", "High"],
  ]) {
    await panel.getByRole("combobox", { name: "Issue " + label }).click()
    await page.getByRole("option", { name: value, exact: true }).click()
  }
  await panel.getByText("Open the editor", { exact: true }).click()
  await panel.getByLabel("Handoff note").fill("Dark mode ready")
  await panel.getByLabel("Handoff note").press("Enter")
  await panel.getByRole("button", { name: "Edit issue" }).click()
  await expect(form.getByLabel("Title")).toHaveValue("Check the dark theme")
  await form.getByLabel("Title").fill("Verify dark mode")
  await form.getByRole("button", { name: "Save changes" }).click()
  await page.getByLabel("Search issues").fill("BR-219")
  const result = JSON.parse(
    (await download(page, "Download filtered issues")).bytes.toString()
  )
  expect(result).toHaveLength(1)
  expect(result[0]).toMatchObject({
    title: "Verify dark mode",
    agent: "Codex",
    priority: "High",
    status: "In progress",
    checks: [{ done: true }, { done: false }],
  })
  expect(result[0].log).toContain("Dark mode ready")
})

test("issue notes survive filtering, zero results and a cancelled edit", async ({
  page,
}) => {
  await visit(page, "issues")
  const search = page.getByLabel("Search issues")
  const note = page.getByLabel("Handoff note")
  await note.fill("Draft for 218")
  await search.fill("BR-215")
  await expect(note).toHaveValue("")
  await search.fill("not found")
  await page.getByRole("button", { name: "Clear filters" }).click()
  await expect(note).toHaveValue("Draft for 218")
  const edit = page.getByRole("button", { name: "Edit issue" })
  await edit.click()
  await page.keyboard.press("Escape")
  await expect(edit).toBeFocused()
})

test("live print, copied command and lab destination follow the kit selection", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.body.dataset.copy = value
        },
      },
      configurable: true,
    })
  )
  await visit(page, "kit")
  const art = page.getByRole("img", { name: /strips/ })
  await page.getByRole("slider").press("ArrowRight")
  await expect(art).toHaveAccessibleName(/13 strips/)
  await page.getByRole("radio", { name: "Segments" }).click()
  await page.getByRole("radio", { name: "Dusk" }).click()
  await expect(art).toHaveAccessibleName(/Dusk/)
  await page.getByRole("radio", { name: "Switch" }).click()
  await page.getByRole("switch").click()
  await expect(art).toHaveAccessibleName(/monochrome/)
  await page.getByLabel("Copy component command").click()
  await expect(page.locator("body")).toHaveAttribute(
    "data-copy",
    /add @brijr\/switch$/
  )
  await expect(page.getByRole("link", { name: "Open lab" })).toHaveAttribute(
    "href",
    "/lab/switch"
  )
  for (const name of ["issues", "docs", "photos"]) {
    const sample = page.locator('a[href="/screens/' + name + '"] img:visible')
    await expect
      .poll(() => sample.evaluate((e: HTMLImageElement) => e.naturalWidth))
      .toBe(810)
  }
})

test("docs chapter links, cancellation and both local routes work", async ({
  page,
}) => {
  await visit(page, "docs")
  await page.keyboard.press("/")
  const search = page.getByLabel("Search docs")
  await expect(search).toBeFocused()
  await search.fill("Routing")
  await page
    .getByRole("navigation", { name: "Chapters" })
    .getByText("Routing")
    .click()
  await expect(page).toHaveURL(/#routing$/)
  await page.reload()
  await expect(
    page.getByRole("heading", { name: "Routing", exact: true })
  ).toBeVisible()
  const run = page.getByRole("button", { name: "Run agent" })
  await run.click()
  await page.getByRole("button", { name: "Stop run" }).click()
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("Review an invoice")
  await run.click()
  await expect(
    page.getByText("Queued · Review an invoice", { exact: true })
  ).toBeVisible()
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("URGENT fix")
  await run.click()
  await expect(
    page.getByText("Escalated · URGENT fix", { exact: true })
  ).toBeVisible()
  await page.getByRole("radio", { name: "Output" }).click()
  await expect(page.locator("aside pre")).toContainText('"tool": "page"')
  expect((await download(page, "relay.ts")).bytes.toString()).toContain(
    "export function agent"
  )
})

test("chapter navigation brings the new heading into view on phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 700 })
  await visit(page, "docs")
  await page
    .getByRole("navigation", { name: "Chapter navigation" })
    .getByText("Installation")
    .click()
  const title = page.getByRole("heading", { level: 1, name: "Installation" })
  await expect(title).toBeInViewport({ ratio: 1 })
  await expect(title).toBeFocused()
})

test("Auto Height retargets a removal without collapsing the total", async ({
  page,
}) => {
  await page.goto("/lab/auto-height")
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const list = page.locator("#changing-rows [data-slot=auto-height]")
  await page.addStyleTag({
    content: "#changing-rows { --duration-layout: 3s }",
  })
  const start = await list.evaluate((el) =>
    Math.round(el.getBoundingClientRect().height)
  )
  await page.getByRole("button", { name: "Remove row" }).click()
  const half = await list.evaluate((el) => {
    const resize = el.getAnimations()[0]
    resize.pause()
    resize.currentTime = 1500
    return Math.round(el.getBoundingClientRect().height)
  })
  expect(half).toBeLessThan(start)
  expect(half).toBeGreaterThan(start / 2)
  await page.getByRole("button", { name: "Add row" }).click()
  const finish = await list.evaluate((el) => {
    const resize = el.getAnimations()[0]
    resize.pause()
    resize.currentTime = 0
    const from = Math.round(el.getBoundingClientRect().height)
    resize.finish()
    return [from, Math.round(el.getBoundingClientRect().height)]
  })
  expect(finish).toEqual([half, start])
})

test.describe("narrow editor", () => {
  test.use({
    viewport: { width: 375, height: 780 },
    hasTouch: true,
    colorScheme: "dark",
    reducedMotion: "reduce",
  })
  test("touch adjustments leave enough room to see the picture", async ({
    page,
  }) => {
    await visit(page, "photos")
    const canvas = page.locator("canvas[role=img]")
    await expect(page.getByText("2560 × 1707 px")).toBeVisible()
    expect((await canvas.boundingBox())!.height).toBeGreaterThan(180)
    await page.getByRole("radio", { name: "4:5" }).tap()
    await expect(canvas).toBeInViewport()
    await page.getByRole("button", { name: "Rotate clockwise" }).tap()
    await expect(page.getByText("1707 × 2134 px")).toBeVisible()
  })
})

test("a renamed photo can be found by album and exported with its new name", async ({
  page,
}) => {
  await visit(page, "photos")
  await page.getByRole("button", { name: "Photo details" }).click()
  const dialog = page.getByRole("dialog")
  await dialog.getByLabel("Photo name").fill("Evening salt")
  await dialog.getByLabel("Album").fill("December picks")
  await dialog.getByRole("button", { name: "Save changes" }).click()
  const album = page.getByRole("combobox", { name: "Album" })
  await album.click()
  await page.getByRole("option", { name: "December picks" }).click()
  await expect(page.getByRole("button", { name: "Evening salt" })).toBeVisible()
  await expect(page.getByRole("button", { name: "Oceanside" })).toHaveCount(0)
  expect((await download(page, "Export JPEG")).name).toBe(
    "Evening salt-edit.jpg"
  )
})

test("late photo decodes cannot paint over a newer selection", async ({
  page,
}) => {
  let release!: () => void
  const hold = new Promise<void>((done) => {
    release = done
  })
  await page.route("**/lab/art/dolomite-proof.webp", async (route) => {
    await hold
    await route.continue()
  })
  try {
    await page.goto("/screens/photos", { waitUntil: "domcontentloaded" })
    await expect(page.getByText("2560 × 1707 px")).toBeVisible()
    const next = page.getByRole("button", { name: "Next photo" })
    const proof = page.locator("canvas[role=img]")
    const sample = () =>
      proof.evaluate((canvas: HTMLCanvasElement) =>
        Array.from(canvas.getContext("2d")!.getImageData(30, 30, 1, 1).data)
      )
    await expect.poll(sample).not.toEqual([0, 0, 0, 0])
    const salt = await sample()
    const bounds = await proof.boundingBox()
    await next.click()
    await expect(page.getByText("Loading image…")).toBeVisible()
    expect(await sample()).toEqual(salt)
    await next.click()
    await expect.poll(sample).not.toEqual(salt)
    const beach = await sample()
    await expect(page.getByText("2560 × 1713 px")).toBeVisible()
    release()
    await page.waitForLoadState("load")
    expect(await sample()).toEqual(beach)
    expect(await proof.boundingBox()).toEqual(bounds)
    await expect(page.locator("canvas[role=img]")).toHaveAccessibleName(
      "Oceanside, edited"
    )
    await expect(page.getByText("2560 × 1713 px")).toBeVisible()
  } finally {
    release()
  }
})

test("the pills stay in place as the document scrolls and keep the middle clear", async ({
  page,
}) => {
  await visit(page, "article")
  const nav = page.getByRole("navigation", { name: "Screen references" })
  const start = (await nav.boundingBox())!
  const { height } = page.viewportSize()!
  expect(start.y).toBeGreaterThan(height - 80)
  expect(
    await nav.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return el.contains(
        document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
      )
    })
  ).toBe(false)
  await page.keyboard.press("PageDown")
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(100)
  expect(await nav.boundingBox()).toEqual(start)
  const details = nav.getByRole("button", { name: "Details" })
  await details.press("Enter")
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(details).toBeFocused()
  await nav.getByRole("link", { name: /Next screen/ }).click()
  await expect(page).toHaveURL(/screens\/photos$/)
  await expect(page.locator("main h1")).toBeInViewport()
})

test("the first docs chapter fits a laptop without displacing the frame", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1284, height: 898 })
  await visit(page, "docs")
  const chapter = page.getByRole("region", { name: "Chapter", exact: true })
  const next = chapter.getByRole("link", { name: "Installation" })
  await expect(next).toBeInViewport({ ratio: 1 })
  expect(
    await chapter.evaluate((el) => el.scrollHeight - el.clientHeight)
  ).toBe(0)
  await chapter.hover()
  await page.mouse.wheel(0, 750)
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight)
  )
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await expect(page.getByLabel("Search docs")).toBeInViewport({ ratio: 1 })
})

test("long chapters scroll independently and navigation reveals the new title", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1080, height: 640 })
  await visit(page, "docs")
  const chapter = page.getByRole("region", { name: "Chapter", exact: true })
  const fixed = page.locator(
    'main header, nav[aria-label="Chapters"], aside[aria-label="Playground"], nav[aria-label="Screen references"]'
  )
  const positions = () =>
    fixed.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top))
  const before = await positions()
  expect(before).toHaveLength(4)
  await chapter.press("End")
  await expect
    .poll(() => chapter.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(100)
  const next = chapter.getByRole("link", { name: "Installation" })
  await expect(next).toBeInViewport({ ratio: 1 })
  expect(await positions()).toEqual(before)
  await next.click()
  await expect(
    page.getByRole("heading", { name: "Installation", level: 1 })
  ).toBeInViewport({ ratio: 1 })
  expect(await positions()).toEqual(before)
  expect(await page.evaluate(() => scrollY)).toBe(0)
})

test("the editor, docs, queue and conversation keep the document at viewport height", async ({
  page,
}) => {
  for (const name of ["docs", "photos", "issues", "agent"]) {
    await page.goto("/screens/" + name)
    for (const [width, height] of [
      [1024, 590],
      [820, 768],
      [320, 640],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height })
      const overflow = await page.evaluate(() => {
        const root = document.documentElement
        return [
          root.scrollWidth - root.clientWidth,
          root.scrollHeight - root.clientHeight,
        ]
      })
      expect(overflow, name + " at " + width).toEqual([0, 0])
    }
  }
})
