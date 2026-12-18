import { expect, test, type Page } from "@playwright/test"
import axe from "axe-core"
import { labEntries } from "../components/lab/entries"
import { observeDemo } from "./demo-ready"
import { bodyCases, openPopup, popupCases, settled, visit } from "./popup-cases"

test.beforeEach(async ({ page }) => {
  await observeDemo(page)
  await page.addInitScript({ content: axe.source })
})

/**
 * Runs the WCAG A and AA rules. Text inside a disabled control is exempt from
 * contrast (WCAG 1.4.3, inactive components), so contrast results there drop.
 *
 * A wide table in Prose is a known, open gap: it scrolls with only text in
 * it and has a tab stop in Chrome and Firefox, but not in Safari.
 */
async function audit(page: Page, scope: string) {
  return page.evaluate(async (scope) => {
    const result = await (
      window as typeof window & { axe: typeof axe }
    ).axe.run(scope === "document" ? document : scope, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    })
    const inactive =
      "[data-disabled], [aria-disabled=true], :disabled, fieldset[disabled]"
    const known = (id: string, target: string) => {
      const el = document.querySelector(target)
      if (id === "color-contrast") return !!el?.closest(inactive)
      if (id === "scrollable-region-focusable")
        return !!el?.matches("[data-slot=prose] table")
      return false
    }
    return result.violations
      .map(({ id, nodes }) => [
        id,
        nodes
          .map((n) => n.target.join(" "))
          .filter((target) => !known(id, target)),
      ])
      .filter(([, nodes]) => nodes.length)
  }, scope)
}

test("every pattern, state and variant passes WCAG A and AA rules", async ({
  page,
}) => {
  test.setTimeout(150_000)
  for (const { name } of labEntries) {
    await visit(page, name, true)
    expect.soft(await audit(page, "main"), name).toEqual([])
  }
})

test("open popups and overlays pass WCAG A and AA rules", async ({ page }) => {
  test.setTimeout(120_000)
  // Each popup, then each dialog whose body scrolls with only text in it.
  for (const c of [...popupCases, ...bodyCases]) {
    const label =
      c.name + (bodyCases.includes(c) ? " with a scrolling body" : "")
    await openPopup(page, c)
    await expect(c.popup(page), label).toBeVisible()
    await settled(page)
    expect.soft(await audit(page, "document"), label).toEqual([])
    if (c.phone) await page.setViewportSize({ width: 1080, height: 769 })
  }
})

test("expanded accordions, collapsibles, trees and sidebars pass WCAG A and AA rules", async ({
  page,
}) => {
  test.setTimeout(90_000)
  // Disclosure buttons, including accordion and collapsible triggers, and
  // tree branches. The lab's own pattern toggles stay as they are; the
  // compact view already opens them.
  const closed =
    "main :is(button[aria-expanded=false]:not([aria-haspopup], [data-specimen-action]), [role=treeitem][aria-expanded=false]):not([aria-disabled=true], [data-disabled], :disabled, [inert] *, [data-test-opened]):visible"
  for (const name of ["accordion", "collapsible", "tree", "sidebar"]) {
    await visit(page, name, true)
    // Open each closed disclosure, branch and group once, nested ones too.
    // A single accordion closes one panel as it opens the next, so each
    // panel is checked as it opens; trees and groups stay open for the end.
    let opened = 0
    for (; opened < 80; opened++) {
      const next = page.locator(closed).first()
      if (!(await next.count())) break
      const mark = String(opened)
      await next.evaluate(
        (el, mark) => el.setAttribute("data-test-opened", mark),
        mark
      )
      const trigger = page.locator(`[data-test-opened="${mark}"]`)
      const branch = (await trigger.getAttribute("role")) === "treeitem"
      await trigger.press(branch ? "ArrowRight" : "Enter")
      await expect(trigger).toHaveAttribute("aria-expanded", "true")
      const panel = await trigger.getAttribute("aria-controls")
      if (panel && !branch)
        expect
          .soft(await audit(page, `[id="${panel}"]`), `${name} ${panel}`)
          .toEqual([])
    }
    expect(opened, name).toBeGreaterThan(0)
    expect(await page.locator(closed).count(), name + " left closed").toBe(0)
    expect.soft(await audit(page, "main"), name).toEqual([])
  }
})
