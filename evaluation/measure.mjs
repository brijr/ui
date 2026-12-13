import { chromium } from "@playwright/test"
import axe from "axe-core"
import { join } from "node:path"
import { exercise } from "./flows.mjs"
import { inspectLayout } from "./review.mjs"

async function sample(page, path, focus) {
  await page.evaluate(async () => {
    await document.fonts.ready
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
    await frame()
    await frame()
    await Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().endTime < 2000)
        .map((a) => a.finished)
    )
    await frame()
  })
  const result = await page.evaluate(inspectLayout)
  if (focus && !(await focus.evaluate((el) => el === document.activeElement)))
    result.failures.push("focus did not reach " + focus)
  await page.screenshot({ path, caret: "hide" })
  result.axe = await page.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    })
    return violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({
        target,
        failureSummary,
      })),
    }))
  })
  return result
}

export async function measure(url, output, ids) {
  const browser = await chromium.launch()
  try {
    const runs = []
    for (const id of ids) {
      runs.push(
        ...(await Promise.all(
          [320, 1080].flatMap((width) =>
            ["light", "dark"].map(async (theme) => {
              const phone = width === 320
              const page = await browser.newPage({
                viewport: { width, height: phone ? 700 : 800 },
                hasTouch: phone,
                colorScheme: theme,
                reducedMotion: phone ? "reduce" : "no-preference",
              })
              const key = [id, width, theme].join("-")
              const run = { key, errors: [], steps: {} }
              page.setDefaultTimeout(5000)
              page.on("pageerror", (e) => run.errors.push(e.message))
              try {
                await page.goto(url + "/?" + id)
                await page.evaluate(
                  (dark) =>
                    document.documentElement.classList.toggle("dark", dark),
                  theme === "dark"
                )
                await page.addScriptTag({ content: axe.source })
                await exercise(id, page, async (step, focus) => {
                  run.steps[step] = await sample(
                    page,
                    join(output, key + "-" + step + ".png"),
                    focus
                  )
                })
              } catch (e) {
                run.errors.push(e.stack.slice(0, 1500))
                await page
                  .screenshot({ path: join(output, key + "-error.png") })
                  .catch(() => {})
              } finally {
                await page.close()
              }
              return run
            })
          )
        ))
      )
    }
    return { browser: browser.version(), runs }
  } finally {
    await browser.close()
  }
}
