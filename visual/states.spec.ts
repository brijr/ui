import { test, expect, type Page } from "@playwright/test"
import { observeDemo, waitForDemo } from "../tests/demo-ready"

async function visit(page: Page, name: string) {
  await page.goto("/lab/" + name)
  await waitForDemo(page)
  await page.evaluate(() => document.fonts.ready.then(() => true))
}

for (const width of [375, 1280]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test.describe(width + " " + colorScheme, () => {
      test.use({
        colorScheme,
        viewport: { width, height: 800 },
        hasTouch: width === 375,
        isMobile: width === 375,
      })
      test("interaction frames", async ({ page }) => {
        await observeDemo(page)
        const match = (pixels: Buffer, name: string) =>
          expect
            .soft(pixels)
            .toMatchSnapshot(
              [String(width), colorScheme, "states", name + ".png"],
              { maxDiffPixels: 4 }
            )
        await visit(page, "input")
        const field = page
          .locator("#states")
          .getByRole("textbox", { name: "Invalid", exact: true })
        await field.focus()
        await expect(field).toBeFocused()
        match(
          await page
            .locator("#states")
            .getByRole("group", { name: "Invalid", exact: true })
            .screenshot({ animations: "disabled", caret: "hide" }),
          "invalid-focus"
        )

        for (const [name, role] of [
          ["dropdown-menu", "menu"],
          ["dialog", "dialog"],
          ["select", "listbox"],
        ] as const) {
          await visit(page, name)
          const trigger = page.locator("#example [aria-haspopup]").first()
          await trigger.press("Enter")
          const popup = page.getByRole(role).first()
          await expect(popup).toBeVisible()
          await expect(popup).toHaveCSS("opacity", "1")
          await page.evaluate(
            () =>
              new Promise<void>((done) =>
                requestAnimationFrame(() => requestAnimationFrame(() => done()))
              )
          )
          await page.keyboard.press("ArrowDown")
          match(
            await page.screenshot({ animations: "disabled", caret: "hide" }),
            name
          )
          await page.keyboard.press("Escape")
          await expect(trigger).toBeFocused()
        }

        await visit(page, "toggle")
        const toggle = page.locator("#example [data-slot=toggle]").first()
        await toggle.hover()
        await page.mouse.down()
        match(
          await page.locator("#example").screenshot({ animations: "disabled" }),
          "pressed"
        )
        await page.mouse.up()

        // Seek a real layout animation rather than waiting a nominal 100ms.
        await page.emulateMedia({ reducedMotion: "no-preference" })
        await visit(page, "auto-height")
        await page.addStyleTag({ content: "body { --duration-layout: 3s }" })
        const box = page.locator("#example [data-slot=auto-height]")
        const start = await box.evaluate(
          (el) => el.getBoundingClientRect().height
        )
        // Exercise the row collapse without also starting a pointer-release
        // transition on the button. Press feedback has its own frame above.
        await page.mouse.move(0, 0)
        await page
          .getByRole("button", { name: "Remove row" })
          .evaluate((button: HTMLButtonElement) => button.click())
        await page.waitForFunction(
          () =>
            document
              .querySelector("#example [data-slot=auto-height]")
              ?.getAnimations().length
        )
        const frame = await box.evaluate((el) => {
          for (const a of el.getAnimations({ subtree: true })) {
            a.pause()
            a.currentTime = Number(a.effect!.getTiming().duration) / 2
          }
          return [
            el.getBoundingClientRect().height,
            el.firstElementChild!.getBoundingClientRect().height,
          ]
        })
        expect(frame[0]).toBeLessThan(start)
        expect(frame[0]).toBeGreaterThan(frame[1])
        match(await page.locator("#example").screenshot(), "resize")
      })
    })
  }
}
