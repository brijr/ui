import { readFile } from "node:fs/promises"
import { expect, test, type Page } from "@playwright/test"

function media(page: Page) {
  const paths = new Set<string>()
  page.on("request", (request) => {
    const { pathname } = new URL(request.url())
    if (pathname.startsWith("/lab/")) paths.add(pathname)
  })
  return paths
}

test("phone gallery downloads only visible-theme previews", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: "light" })
  const paths = media(page)
  await page.goto("/screens")
  await expect
    .poll(() => paths.has("/lab/screens/product-light.webp"))
    .toBe(true)
  await page
    .locator("main img:visible")
    .first()
    .evaluate((image: HTMLImageElement) => image.decode())
  expect([...paths].filter((p) => /\/art\/|-dark\.webp/.test(p))).toEqual([])
  await page.emulateMedia({ colorScheme: "dark" })
  await expect
    .poll(() => paths.has("/lab/screens/product-dark.webp"))
    .toBe(true)
})

test("alternate prints load with the plate picker", async ({ page }) => {
  const paths = media(page)
  await page.goto("/screens/kit")
  const prints = () => [...paths].filter((p) => p.endsWith("-print.webp"))
  await expect.poll(prints).toEqual(["/lab/art/lake-print.webp"])
  await page.getByRole("radio", { name: "Segments" }).click()
  await page.getByRole("radio", { name: "Dusk" }).click()
  await expect.poll(prints).toContain("/lab/art/dusk-print.webp")
})

test("editor defers originals and keeps edits usable after an export failure", async ({
  page,
}) => {
  const paths = media(page)
  await page.route("**/lab/art/salt.webp", (route) => route.abort(), {
    times: 1,
  })
  await page.goto("/screens/photos")
  const save = page.getByRole("button", { name: "Export JPEG" })
  await expect(save).toBeEnabled()
  await expect.poll(() => paths.has("/lab/art/salt-proof.webp")).toBe(true)
  expect(
    [...paths].filter((p) =>
      /\/art\/(salt|dolomite|beach)\.webp$|\.jpg$/.test(p)
    )
  ).toEqual([])
  await save.click()
  await expect(page.getByText(/couldn’t save the jpeg/i)).toBeVisible()
  await expect(save).toBeEnabled()
  const download = page.waitForEvent("download")
  await save.click()
  expect((await download).suggestedFilename()).toMatch(/-edit\.jpg$/)
  await expect(page.getByText(/couldn’t save the jpeg/i)).toHaveCount(0)
})

// Decoded bytes. /examples holds 54 pieces at about 38 KB each, every file's
// source included once so Copy works without a request.
for (const [path, folder, name, title, budget] of [
  ["/examples", "examples", "sign-in", "Sign in", 2300000],
  ["/screens/photos", "screens", "photos", "Photo library", 350000],
] as const) {
  test(`${path} defers highlighting and keeps exact source`, async ({
    page,
  }) => {
    const original = await readFile(
      `components/lab/${folder}/${name}.tsx`,
      "utf8"
    )
    const requests: string[] = []
    page.on("request", (r) => {
      if (r.url().includes("/highlights/"))
        requests.push(new URL(r.url()).pathname)
    })
    const response = await page.goto(path)
    expect((await response!.body()).byteLength).toBeLessThan(budget)
    expect(requests).toEqual([])
    await page
      .getByRole("button", { name: "Show the code for " + title, exact: true })
      .click()
    const source = page.getByRole("dialog").locator("pre code").last()
    await expect(source.locator("span[style]").first()).toBeAttached()
    expect(await source.textContent()).toBe(original)
    expect(requests).toEqual([`/highlights/${folder}-${name}`])
  })
}

test("plain source survives stale highlighting", async ({ page }) => {
  await page.route("**/highlights/examples-sign-in", (route) =>
    route.fulfill({ body: "<span>Old source</span>" })
  )
  await page.goto("/examples")
  await page
    .getByRole("button", { name: "Show the code for Sign in", exact: true })
    .click()
  const source = page.getByRole("dialog").locator("pre code").last()
  await expect(source).toBeVisible()
  expect(await source.textContent()).toBe(
    await readFile("components/lab/examples/sign-in.tsx", "utf8")
  )
})
