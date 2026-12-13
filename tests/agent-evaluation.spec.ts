import { test, expect } from "@playwright/test"
import { inspectLayout } from "../evaluation/review.mjs"
import { observeDemo, waitForDemo } from "./demo-ready"

test("workflow guidance resolves to public rules and screens", async ({
  request,
}) => {
  const { workflows, recipes, rules } = await (
    await request.get("/composition.json")
  ).json()
  const guide = await (await request.get("/llms.txt")).text()
  expect(workflows).toHaveLength(5)
  for (const flow of workflows) {
    expect(recipes).toContainEqual(
      expect.objectContaining({ kind: "screen", name: flow.screen })
    )
    for (const id of flow.rules)
      expect(rules).toContainEqual(expect.objectContaining({ id }))
    expect(guide).toContain(flow.layout)
    expect(guide).toContain(flow.verify)
  }
})

test("review distinguishes geometric errors from choices to inspect", async ({
  page,
}) => {
  await page.setContent(`<main style="width:120vw">
    <section style="border:1px solid"><div style="border:1px solid">Nested</div></section>
    <ul style="font-size:17px"><li>One</li><li style="margin:8px 0 20px 4px">Two</li><li>Three</li></ul>
    <figure><p style="font-size:64px">Artwork</p></figure>
  </main>`)
  const { failures, review } = await page.evaluate(inspectLayout)
  expect(failures).toEqual([expect.stringContaining("document overflow")])
  for (const message of [
    "type 17px",
    "uneven gaps",
    "row edges",
    "nested frames",
  ])
    expect(review).toContainEqual(expect.stringContaining(message))
  expect(review.join(" ")).not.toContain("Artwork")
})

test.describe("coarse pointer", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 700 } })
  test("unequal choices preserve inset, target and indicator", async ({
    page,
  }) => {
    await observeDemo(page)
    await page.goto("/lab/segmented-control#overflow")
    await waitForDemo(page)
    const group = page.getByRole("radiogroup", { name: "Shift filter" })
    await group.scrollIntoViewIfNeeded()
    await page.evaluate(() => document.fonts.ready)
    const longer = group.getByRole("radio", { name: /Short shifts/ })
    await longer.tap()
    await expect(longer).toBeChecked()
    expect((await page.evaluate(inspectLayout)).failures).toEqual([])
    const indicator = group.locator("[data-slot=segmented-control-indicator]")
    await expect
      .poll(async () =>
        Math.abs(
          (await indicator.boundingBox())!.width -
            (await longer.boundingBox())!.width
        )
      )
      .toBeLessThan(1)
    await longer.press("ArrowLeft")
    await expect(group.getByRole("radio", { name: "All shifts" })).toBeChecked()
    expect(
      await group
        .getByRole("radio")
        .evaluateAll((els) => els.every((el) => el.clientWidth >= 44))
    ).toBe(true)
  })
})
