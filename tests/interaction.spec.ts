import { expect, test, type Page } from "@playwright/test"
import { observeDemo, waitForDemo } from "./demo-ready"

test.beforeEach(async ({ page }) => observeDemo(page))

async function openDemo(page: Page, lab: string) {
  await page.goto("/lab/" + lab)
  await waitForDemo(page)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
}

declare global {
  interface Window {
    pressFrame: Promise<(number | string)[]>
  }
}

test("press feedback is visible on the first animation frame", async ({
  page,
}) => {
  for (const [lab, selector] of [
    ["button", "#variants button"],
    ["switch", "#sizes [role=switch]"],
    ["checkbox", "#states [role=checkbox]"],
    ["radio-group", "#items [role=radio]"],
  ] as const) {
    await openDemo(page, lab)
    const control = page.locator(selector).first()
    await control.hover()
    const idle = await control.evaluate((el) => {
      function measure() {
        const face = getComputedStyle(
          el.querySelector("[data-slot=switch-thumb]") ?? el
        )
        return [Number(face.scale) || 1, face.width, face.boxShadow]
      }
      window.pressFrame = new Promise((resolve) => {
        el.addEventListener(
          "pointerdown",
          () => requestAnimationFrame(() => resolve(measure())),
          { once: true }
        )
      })
      return measure()
    })
    await page.mouse.down()
    expect(await page.evaluate(() => window.pressFrame), lab).not.toEqual(idle)
    await page.mouse.up()
  }
})

test("a second track press retargets the moving thumb, then arrows take over", async ({
  page,
}) => {
  await openDemo(page, "slider")
  // Stretch the transition so the second press cannot miss it on a busy runner.
  await page.addStyleTag({ content: "#values { --duration-layout: 3s }" })
  const area = page.locator("#values [data-slot=slider-control]").first()
  const track = area.locator("[data-slot=slider-track]")
  const input = area.getByRole("slider")
  const box = (await track.boundingBox())!
  const press = (fraction: number) =>
    page.mouse.click(box.x + box.width * fraction, box.y + box.height / 2)
  await press(0.9)
  await expect(input).toHaveValue("90")
  await press(0.65)
  await expect(input).toHaveValue("65")
  const gliding = await area.evaluate(async (el) => {
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    )
    return el.hasAttribute("data-gliding")
  })
  expect(gliding).toBe(true)
  await input.press("ArrowRight")
  await expect(input).toHaveValue("66")
  await expect(area).not.toHaveAttribute("data-gliding")
  await press(0.1)
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, {
    steps: 4,
  })
  await expect(area).not.toHaveAttribute("data-gliding")
  await page.mouse.up()
  await expect(input).toHaveValue("80")
})

test("reduced motion keeps icon swaps to opacity, even on reversal", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const [lab, selector] of [
    ["theme-toggle", "#states button"],
    ["password-input", "#in-a-field [data-slot=password-input-toggle]"],
    ["prompt-input", "#default button"],
  ] as const) {
    await openDemo(page, lab)
    if (lab === "prompt-input")
      await page.locator("#default textarea").nth(1).fill("Hello")
    const control = page.locator(selector).nth(lab === "prompt-input" ? 1 : 0)
    const parts = control
      .locator("[data-shown]")
      .locator("..")
      .locator(":scope > *")
    await expect(parts).toHaveCount(2)
    for (let i = 0; i < 2; i++) {
      await control.press("Enter")
      await expect(control.locator("[data-shown]")).toHaveCount(1)
      for (const part of await parts.all()) {
        await expect(part).toHaveCSS("transition-property", "opacity")
        await expect(part).toHaveCSS("scale", "none")
        await expect(part).toHaveCSS("filter", "none")
      }
    }
    await expect(control.locator("[data-shown]")).toHaveCSS("opacity", "1")
  }
})

for (const lab of ["copy-button", "share-button"]) {
  test(
    lab + " ignores stale clipboard feedback after a retry",
    async ({ page }) => {
      await page.addInitScript(() => {
        let first = true
        Object.defineProperty(navigator, "share", { value: undefined })
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText() {
              if (!first) return Promise.resolve()
              first = false
              return new Promise((_, reject) =>
                window.addEventListener(
                  "fail-first",
                  () => reject(new Error("Denied")),
                  { once: true }
                )
              )
            },
          },
        })
      })
      await openDemo(page, lab)
      const button = page.locator("main section [data-status]").first()
      await button.click()
      await button.click()
      await expect(button).toHaveAttribute("data-status", "copied")
      await page.evaluate(async () => {
        window.dispatchEvent(new Event("fail-first"))
        await new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done))
        )
      })
      await expect(button).toHaveAttribute("data-status", "copied")
    }
  )
}

test("only the latest failed send can restore a draft", async ({ page }) => {
  await openDemo(page, "prompt-input")
  const text = page.locator("#default textarea").nth(2)
  const send = page.locator("#default button").nth(2)
  for (const message of ["First", "Second"]) {
    await text.fill(message)
    await send.press("Enter")
    await expect(text).toHaveValue("")
  }
  await expect(text).toHaveValue("Second")
  await send.press("Enter")
  await text.fill("A new draft")
  await expect(page.locator("#default output").last()).toContainText("Not sent")
  await expect(text).toHaveValue("A new draft")
})

test("a wrapped failure message leaves the next section in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await openDemo(page, "prompt-input")
  const text = page.locator("#default textarea").nth(2)
  await text.fill("Test")
  const nextTop = () =>
    page
      .locator("#attachments")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const before = await nextTop()
  await page.locator("#default button").nth(2).click()
  await expect(page.locator("#default output").last()).toContainText("Not sent")
  await expect(text).toHaveValue("Test")
  expect(await nextTop()).toBe(before)
})

test("answers and theme labels leave the next mobile target in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: "dark" })
  for (const [lab, id] of [
    ["theme-toggle", "states"],
    ["overlay-host", "confirm"],
  ]) {
    await openDemo(page, lab)
    const section = page.locator("#" + id)
    const snapshot = () =>
      section.evaluate((el) =>
        [el, ...el.querySelectorAll("button")].map((child) => {
          const box = child.getBoundingClientRect()
          return [box.x, box.y, box.width, box.height]
        })
      )
    const original = await snapshot()
    await section.locator("button").first().click()
    if (lab === "overlay-host") {
      await expect(page.getByRole("alertdialog")).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(section.locator("output")).toHaveText("Canceled.")
      await expect(page.getByRole("alertdialog")).toHaveCount(0)
    } else
      await expect(section.locator("button").first()).toHaveAttribute(
        "aria-pressed",
        "true"
      )
    await expect.poll(snapshot, { message: lab }).toEqual(original)
  }
})

test("toggle families acknowledge contact immediately and reverse a release in place", async ({
  page,
}) => {
  for (const lab of ["toggle", "toggle-group"]) {
    await openDemo(page, lab)
    const button = page.locator("#example [aria-pressed]").first()
    await page.addStyleTag({ content: "body { --duration-state: 3s }" })
    await button.hover()
    const color = () =>
      button.evaluate((el) => getComputedStyle(el).backgroundColor)
    await button.evaluate((el) => el.getAnimations().forEach((a) => a.finish()))
    const hover = await color()
    const bounds = await button.boundingBox()
    await page.mouse.down()
    const press = await color()
    expect(press).not.toBe(hover)
    expect(
      await button.evaluate((el) =>
        el
          .getAnimations()
          .some(
            (a) =>
              a instanceof CSSTransition &&
              a.transitionProperty === "background-color"
          )
      )
    ).toBe(false)
    // Drag out to cancel without changing the selection, then re-enter.
    await page.mouse.move(0, 0)
    await page.mouse.up()
    await button.hover()
    await page.mouse.down()
    expect(await color()).toEqual(press)
    expect(await button.boundingBox()).toEqual(bounds)
    await page.mouse.up()
    await expect
      .poll(() =>
        button.evaluate((el) =>
          el
            .getAnimations()
            .some(
              (a) =>
                a instanceof CSSTransition &&
                a.transitionProperty === "background-color"
            )
        )
      )
      .toBe(true)
    await button.evaluate((el) => el.getAnimations().forEach((a) => a.finish()))
    expect(await color()).not.toBe(press)
  }
})
