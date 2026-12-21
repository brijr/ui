import { expect, test, type Locator, type Page } from "@playwright/test"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

async function open(page: Page, path: string) {
  if (path.startsWith("/lab/"))
    await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  await page.goto(path)
  if (path.startsWith("/lab/")) {
    await waitForDemo(page)
  }
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    )
  })
  // Allow time to seek to a precise frame even on a busy runner.
  await page.addStyleTag({ content: "body { --duration-layout: 3s }" })
}

const height = (box: Locator) =>
  box.evaluate((el) => el.getBoundingClientRect().height)

async function frame(box: Locator, progress: number) {
  return box.evaluate((el, fraction) => {
    const motions = el
      .getAnimations({ subtree: true })
      .filter((a) =>
        (a.effect as KeyframeEffect)
          .getKeyframes()
          .some((f) => f.height || f.translate)
      )
    for (const motion of motions) {
      if (fraction === 1) motion.finish()
      else {
        motion.pause()
        motion.currentTime =
          Number(motion.effect!.getTiming().duration) * fraction
      }
    }
    const rect = el.getBoundingClientRect()
    return {
      height: rect.height,
      top: rect.top,
      next: el.nextElementSibling?.getBoundingClientRect().top,
      row: el
        .querySelector("[data-slot=file-input-item]")
        ?.getBoundingClientRect().top,
      scroll: scrollY,
    }
  }, progress)
}

async function changesHeight(box: Locator, action: () => Promise<unknown>) {
  const start = await height(box)
  await action()
  const mid = await frame(box, 0.5)
  const end = await frame(box, 1)
  expect(mid.height).toBeGreaterThan(Math.min(start, end.height))
  expect(mid.height).toBeLessThan(Math.max(start, end.height))
  return end.height
}

const files = "#default [data-slot=file-input]"
const remove = "[data-slot=file-input-item-remove]"
const item = "[data-slot=file-input-item]"

test("removing files moves the surviving row, label and last gap together", async ({
  page,
}) => {
  await open(page, "/lab/file-input")
  const box = page.locator(files).nth(1)
  await box.evaluate((el) => el.scrollIntoView({ block: "center" }))
  const row = await box.locator(item).last().boundingBox()
  const start = await frame(box, 0)
  await box.locator(remove).first().click()
  await expect(box.locator(item)).toHaveCount(1)
  const mid = await frame(box, 0.5)
  const end = await frame(box, 1)
  expect(mid.top).toBe(start.top)
  expect(mid.scroll).toBe(start.scroll)
  expect(mid.height).toBeLessThan(start.height)
  expect(mid.height).toBeGreaterThan(end.height)
  expect(Math.abs(row!.y - mid.row! - (start.next! - mid.next!))).toBeLessThan(
    1
  )
  expect(end.row).toBeCloseTo(start.row!, 0)
  await box.locator(item).focus()
  const empty = await changesHeight(box, () => page.keyboard.press("Delete"))
  await expect(box.locator("[data-slot=file-input-trigger]")).toBeFocused()
  expect(empty).toBe(await height(page.locator(files).first()))
  await changesHeight(box, () =>
    box.locator("input[type=file]").setInputFiles({
      name: "report.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("demo"),
    })
  )
})

test("a second deletion continues from the visible frame", async ({ page }) => {
  await open(page, "/lab/file-input")
  const box = page.locator(files).nth(1)
  await box.locator(item).first().press("Delete")
  const halfway = await frame(box, 0.5)
  await page.keyboard.press("Delete")
  await expect(box.locator(item)).toHaveCount(0)
  expect((await frame(box, 0)).height).toBeCloseTo(halfway.height, 0)
  expect((await frame(box, 1)).height).toBeLessThan(halfway.height)
})

test("reduced motion removes the last row and its gap immediately", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await open(page, "/lab/file-input")
  const box = page.locator(files).nth(2)
  await box.locator(remove).click()
  expect(await height(box)).toBe(await height(page.locator(files).first()))
  expect(await box.evaluate((el) => el.getAnimations().length)).toBe(0)
})

test("wrapped attachments and multiline messages move the composer", async ({
  page,
}) => {
  await page.setViewportSize({ width: 330, height: 790 })
  await open(page, "/lab/prompt-input")
  const box = page
    .locator("#attachments [data-slot=file-input-dropzone]")
    .last()
  await changesHeight(box, () => box.locator(remove).first().click())
  const text = page.locator("#default textarea").first()
  await changesHeight(text, () => text.fill("one\ntwo\nthree\nfour\nfive"))
  await changesHeight(text, () => text.fill(""))
})

test("switching back to a longer tab reverses from the current height", async ({
  page,
}) => {
  await open(page, "/lab/tabs")
  const box = page.locator("#content [data-slot=tabs]")
  const original = await height(box)
  await box.getByRole("tab", { name: "Privacy" }).click()
  const mid = await frame(box, 0.5)
  expect(mid.height).toBeLessThan(original)
  await box.getByRole("tab", { name: "Terms" }).click()
  expect((await frame(box, 0)).height).toBeCloseTo(mid.height, 0)
  expect((await frame(box, 1)).height).toBe(original)
})

test("inline errors and wrapped chips resize their own fields", async ({
  page,
}) => {
  await open(page, "/lab/file-input")
  await changesHeight(page.locator("#form [data-slot=field]"), () =>
    page.locator("#form [type=submit]").click()
  )
  // Clearing the error and adding the first file is one net increase.
  const field = page.locator("#form [data-slot=field]")
  const invalid = await height(field)
  const valid = await changesHeight(field, () =>
    field.locator("input[type=file]").setInputFiles({
      name: "valid.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("demo"),
    })
  )
  expect(valid).toBeGreaterThan(invalid)
  await open(page, "/lab/combobox")
  const chips = page.locator("#multiple [data-slot=combobox-chips]").first()
  await chips.evaluate(async (el) => {
    el.style.width = "145px"
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    )
  })
  await changesHeight(chips, () =>
    chips.locator("[data-slot=combobox-chip-remove]").first().click()
  )
})

test("filters resize inline results, file lists and invoice tables", async ({
  page,
}) => {
  await open(page, "/lab/command")
  await changesHeight(page.locator("#inline [data-slot=command]").first(), () =>
    page.locator("#inline input").first().fill("prof")
  )
  for (const [path, slot, label] of [
    ["files", "listbox", "Starred"],
    ["records", "table-container", "Open"],
  ]) {
    await open(page, "/screens/" + path)
    await changesHeight(page.locator("[data-slot=" + slot + "]").first(), () =>
      page.getByText(label, { exact: true }).first().click()
    )
  }
})

test("removing the last file at the document end keeps the bottom in view", async ({
  page,
}) => {
  await open(page, "/lab/file-input")
  const box = page.locator("#form [data-slot=file-input]")
  await box.locator("input[type=file]").setInputFiles({
    name: "a.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("file"),
  })
  await frame(box, 1)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  const start = await frame(box, 1)
  await box.locator(remove).click()
  const mid = await frame(box, 0.5)
  const end = await frame(box, 1)
  expect(mid.scroll).toBeLessThan(start.scroll)
  expect(mid.scroll).toBeGreaterThan(end.scroll)
  expect(
    Math.abs(start.scroll - mid.scroll - (start.height - mid.height))
  ).toBeLessThan(2)
})

test("token rows and lab feedback open and close their space", async ({
  page,
}) => {
  await open(page, "/lab/token-input")
  const tokens = page.locator("#tokens [data-slot=token-input-editor]").first()
  await tokens.evaluate(async (el) => {
    el.style.width = "110px"
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    )
  })
  await changesHeight(tokens, () =>
    tokens.locator("[data-slot=token-input-token-remove]").first().click()
  )
  await open(page, "/lab/prompt-input")
  const text = page.locator("#default textarea").first()
  await text.fill("Hello")
  await changesHeight(page.locator("#default output").first(), () =>
    text.press("Enter")
  )
})

test("zero results move the count and total in one direction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 769 })
  for (const [name, label] of [
    ["files", "Search files"],
    ["records", "Search invoices"],
  ]) {
    await open(page, "/screens/" + name)
    const search = page.getByLabel(label)
    const top = () =>
      page
        .locator("[role=status]:visible")
        .filter({ hasText: /files|invoice/ })
        .last()
        .evaluate((el) => el.getBoundingClientRect().top + scrollY)
    const initial = await top()
    for (const query of ["zzzz", ""]) {
      const before = await top()
      await search.fill(query)
      await frame(page.locator("main"), 0)
      expect(await top()).toBeCloseTo(before, 0)
      await frame(page.locator("main"), 0.5)
      const mid = await top()
      await frame(page.locator("main"), 1)
      const end = await top()
      expect(mid).toBeGreaterThan(Math.min(before, end))
      expect(mid).toBeLessThan(Math.max(before, end))
    }
    expect(await top()).toBeCloseTo(initial, 0)
  }
})
