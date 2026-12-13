import { expect } from "@playwright/test"

// Exercise installed files on the consumer's own origin, with no lab shell.
export async function checkScreens(page, url, recipes) {
  const failed = []
  page.on("response", (r) => {
    if (r.request().resourceType() === "image" && r.status() >= 400)
      failed.push([r.status(), r.url()])
  })
  for (const { name, profile } of recipes) {
    for (const width of [320, 1080]) {
      await page.setViewportSize({ width, height: 750 })
      await page.goto(url + "/?screen=" + name)
      await expect(page.locator("h1"), name).toBeVisible()
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          [...document.images]
            .filter((i) => i.clientWidth)
            .map((i) => {
              i.loading = "eager"
              return i.decode()
            })
        )
      })
      const bounds = await page.evaluate(() => {
        const root = document.documentElement
        return [
          root.scrollWidth - root.clientWidth,
          root.scrollHeight - root.clientHeight,
        ]
      })
      expect(bounds[0], name).toBeLessThanOrEqual(0)
      if (profile !== "Editorial")
        expect(bounds[1], name).toBeLessThanOrEqual(0)
    }
    const button = (name) => page.getByRole("button", { name, exact: true })
    switch (name) {
      case "photos":
      case "product": {
        const download = page.waitForEvent("download")
        await button(name === "photos" ? "Export JPEG" : "Save image").click()
        expect((await download).suggestedFilename()).toMatch(/\.jpg$/)
        break
      }
      case "settings":
        await page.getByLabel("Workspace name").fill("Kitchen")
        await button("Save changes").click()
        await expect(page.getByText("Saved in this preview.")).toBeVisible()
        break
      case "files":
        await page.getByLabel("Search files").fill("thistle")
        await expect(button("Enlarge thistle.jpg")).toBeVisible()
        break
      case "agent": {
        const input = page.getByPlaceholder("Search your notes…")
        await input.fill("cover")
        await input.press("Enter")
        await expect(input).toHaveValue("")
        break
      }
      case "records":
        await page.getByRole("checkbox").first().click()
        await expect(page.getByRole("checkbox").nth(1)).toBeChecked()
        break
      case "article":
        await page.getByLabel(/^Enlarge plate 01/).click()
        await expect(page.getByRole("dialog")).toBeVisible()
        break
      case "issues":
        await button("New issue").click()
        await expect(page.getByRole("dialog").getByLabel("Title")).toBeVisible()
        break
      case "kit":
        await page.getByRole("radio", { name: "Segments" }).click()
        await page.getByRole("radio", { name: "Dusk" }).click()
        break
      case "docs":
        await page.getByRole("link", { name: "Installation" }).last().click()
        await expect(page.locator("h1")).toHaveText("Installation")
        break
      default:
        throw Error("Add a consumer interaction for " + name)
    }
    console.log("Installed screen verified", name)
  }
  expect(failed).toEqual([])
}
