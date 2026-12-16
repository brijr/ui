import { expect, test, type Locator, type Page } from "@playwright/test"
import axe from "axe-core"
import { labEntries } from "../components/lab/entries"
import { screens } from "../components/lab/screens/catalog"

async function visit(page: Page, path: string) {
  const response = await page.goto(path)
  expect(response?.status(), path).toBe(200)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
}

const phone = {
  viewport: { width: 320, height: 680 },
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce",
} as const

for (const theme of ["light", "dark"] as const) {
  test.describe(theme, () => {
    test.use({ colorScheme: theme, ...(theme === "dark" ? phone : {}) })

    test("every lab and reference page fits the viewport", async ({ page }) => {
      test.setTimeout(180_000)
      const errors: string[] = []
      page.on("pageerror", (error) =>
        errors.push(page.url() + " " + error.message)
      )
      const paths = [
        ...labEntries.map((entry) => "/lab/" + entry.name),
        ...screens.map((screen) => "/screens/" + screen.name),
        "/foundations",
      ]
      // A page that fills the window, like chat, has no specimen sections.
      const filled = new Set(
        labEntries.filter((entry) => entry.fill).map((e) => "/lab/" + e.name)
      )
      for (const path of paths) {
        await test.step(path, async () => {
          await visit(page, path)
          const sectioned = path.startsWith("/lab/") && !filled.has(path)
          const content = sectioned ? "main section[id]" : "main"
          await expect(page.locator(content).first()).toBeVisible()
          if (sectioned) {
            const sections = page.locator(content)
            await expect(sections.first()).toHaveAttribute("id", "example")
            expect(await sections.count(), path).toBeLessThanOrEqual(4)
            await expect(
              sections.first().locator("[data-preview]")
            ).toBeVisible()
            await expect(
              sections.first().getByRole("button", { name: "Compact view" })
            ).toBeVisible()
          }
          const { width, dark, inter } = await page.evaluate(() => ({
            width: document.documentElement.scrollWidth,
            dark: document.documentElement.classList.contains("dark"),
            inter: [...document.fonts].some(
              (font) => font.status === "loaded" && font.family === "Inter"
            ),
          }))
          expect
            .soft(width, path)
            .toBeLessThanOrEqual(page.viewportSize()!.width)
          expect.soft(dark, path).toBe(theme === "dark")
          expect.soft(inter, path).toBe(true)
        })
      }
      expect(errors).toEqual([])
    })
  })

  test.describe("desktop " + theme, () => {
    test.use({ colorScheme: theme })
    test("button and toggle specimens", async ({ page }) => {
      test.skip(
        process.platform !== "darwin",
        "Reference pixels use macOS Chromium."
      )
      for (const [name, section] of [
        ["button", "sizes"],
        ["toggle", "variants"],
      ]) {
        await visit(page, "/lab/" + name)
        await expect(page.locator("#" + section)).toHaveScreenshot(
          name + "-" + theme + ".png",
          { animations: "disabled" }
        )
      }
    })

    test("selected toggles distinguish hover and press", async ({ page }) => {
      await visit(page, "/lab/toggle")
      const toggles = page.locator("#variants [aria-pressed=true]")
      await expect(toggles).toHaveCount(2)
      for (const toggle of await page
        .locator("#variants [data-slot=toggle]")
        .all()) {
        if ((await toggle.getAttribute("aria-pressed")) !== "true") continue
        const color = () =>
          toggle.evaluate(async (el) => {
            void getComputedStyle(el).backgroundColor
            await Promise.all(
              el.getAnimations().map((animation) => animation.finished)
            )
            return getComputedStyle(el).backgroundColor
          })
        const rest = await color()
        await toggle.hover()
        const hover = await color()
        await page.mouse.down()
        const pressed = await color()
        await page.mouse.up()
        await expect(toggle).toHaveAttribute("aria-pressed", "false")
        expect(new Set([rest, hover, pressed]).size).toBe(3)
      }
    })
  })
}

test("button corners follow the theme and leave circular controls round", async ({
  page,
}) => {
  for (const [name, selector] of [
    ["button", "#sizes button"],
    ["toggle", "#variants button"],
  ]) {
    await visit(page, "/lab/" + name)
    const actions = page.locator(selector)
    await expect(actions.first()).toBeVisible()
    const cases = await actions.evaluateAll((els) => {
      const smooth = CSS.supports("corner-shape", "superellipse(1.25)")
      return els.map((el) => {
        const style = getComputedStyle(el)
        const compact = el.getBoundingClientRect().height === 28
        const expected = 7 * (compact ? 0.8 : 1) * (smooth ? 1.15 : 1)
        return {
          expected,
          radius: parseFloat(style.borderTopLeftRadius),
          curve: style.getPropertyValue("corner-shape"),
          smooth,
        }
      })
    })
    for (const { radius, expected, curve, smooth } of cases) {
      expect(radius).toBeCloseTo(expected, 2)
      if (smooth) expect(curve).toBe("superellipse(1.25)")
    }
    const first = actions.first()
    await first.evaluate((el) => el.classList.add("rounded-full"))
    expect(
      await first.evaluate((el) =>
        getComputedStyle(el).getPropertyValue("corner-shape")
      )
    ).not.toBe("superellipse(1.25)")
    await page
      .locator("html")
      .evaluate((el) => el.style.setProperty("--radius", "0px"))
    await expect(actions.nth(1)).toHaveCSS("border-top-left-radius", "0px")
  }
})

test("icons and controls align to the first line of text", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  for (const [name, selector] of [
    ["accordion", "#content [data-slot=accordion-trigger]"],
    ["alert", "[data-slot=alert]"],
    ["message", "[data-slot=message-error]"],
    ["field", "#layout [data-slot=field][data-orientation=horizontal]"],
  ]) {
    await visit(page, "/lab/" + name)
    const offsets = await page.locator(selector).evaluateAll(
      (rows, isField) =>
        rows.flatMap((row) => {
          const icon = row.querySelector(
            isField
              ? ":scope > :is([data-slot=checkbox],[data-slot=radio],[data-slot=switch])"
              : "svg"
          )
          const label =
            row.querySelector(
              "[data-slot=alert-title],[data-slot=field-label],span:not([aria-hidden])"
            ) ?? row
          const text = [...label.childNodes].find(
            (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim()
          )
          if (!text || !icon) return []
          const range = new Range()
          range.selectNodeContents(text)
          const line = range.getClientRects()[0]
          const box = icon.getBoundingClientRect()
          return [Math.abs(box.y + box.height / 2 - line.y - line.height / 2)]
        }),
      name === "field"
    )
    expect(offsets.length, name).toBeGreaterThan(0)
    expect(Math.max(...offsets), name).toBeLessThanOrEqual(0.5)
  }
})

test("keyboard link cues mirror in RTL and respect reduced motion", async ({
  page,
}) => {
  await visit(page, "/lab/link")
  await page.keyboard.press("Tab")
  for (const [selector, translation] of [
    ["#arrows a", "1px -1px"],
    ["#arrows [dir=rtl] a", "-1px -1px"],
  ]) {
    const link = page.locator(selector).first()
    await link.focus()
    await expect(link.locator("svg")).toHaveCSS("translate", translation)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await expect(link.locator("svg")).toHaveCSS("translate", "none")
    await page.emulateMedia({ reducedMotion: "no-preference" })
  }
})

test("clipboard failure and retry keep a stable width and a quiet fade", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.addInitScript(() => {
    let denied = true
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText() {
          if (denied) {
            denied = false
            throw new DOMException("Not allowed", "NotAllowedError")
          }
        },
      },
    })
  })
  await visit(page, "/lab/copy-button")
  const button = page.locator("#status-labels [data-status]").first()
  const icon = button.locator("svg:not([data-shown])").first()
  await expect(icon).toHaveCSS("transition-property", "opacity")
  await expect(icon).toHaveCSS("filter", "none")
  await expect(icon).toHaveCSS("scale", "none")
  const width = () => button.evaluate((el) => el.getBoundingClientRect().width)
  const initial = await width()
  for (const status of ["failed", "copied"]) {
    await button.click()
    await expect(button).toHaveAttribute("data-status", status)
    expect(await width()).toBe(initial)
  }
})

test.describe("touch", () => {
  test.use(phone)
  // Include every pattern in touch target and localization checks.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("lab-view", "compact"))
  })
  const menus = [
    ["dropdown-menu", "#parts button", "menu-item"],
    ["context-menu", "#parts [data-slot=menu-context-trigger]", "menu-item"],
    ["menubar", "#orientation [data-slot=menu-trigger]", "menu-item"],
    ["select", "#long-value [data-slot=select-trigger]", "select-item"],
    ["autocomplete", "#parts input", "autocomplete-item"],
    ["combobox", "#parts input", "combobox-item"],
    ["command", null, "command-item"],
    ["listbox", null, "listbox-item"],
    ["tree", null, "tree-label"],
    [
      "navigation-menu",
      "[aria-label=Vertical] [data-slot=navigation-menu-trigger]",
      "navigation-menu-link",
    ],
    ["token-input", "[data-slot=token-input-editor]", "trigger-menu-item"],
  ] as const
  for (const [name, selector, slot] of menus) {
    test(name + " offers 44px rows", async ({ page }) => {
      await visit(page, "/lab/" + name)
      expect(
        await page.evaluate(() => matchMedia("(pointer:coarse)").matches)
      ).toBe(true)
      if (selector) {
        const trigger = page.locator(selector + ":visible").first()
        if (name === "context-menu") await trigger.click({ button: "right" })
        else await trigger.tap()
        if (name === "token-input") await page.keyboard.type("@")
        if (name === "autocomplete" || name === "combobox")
          await page.keyboard.press("ArrowDown")
      }
      const rows = page.locator("[data-slot=" + slot + "]:visible")
      await expect(rows.first()).toBeVisible()
      const heights = await rows.evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().height)
      )
      expect(Math.min(...heights)).toBeGreaterThanOrEqual(44)
    })
  }

  test("localized vertical labels wrap without clipping", async ({ page }) => {
    for (const name of ["tabs", "segmented-control"]) {
      await visit(page, "/lab/" + name)
      const text = page
        .getByText("Benachrichtigungseinstellungen", { exact: true })
        .first()
      await expect(text).toBeVisible()
      const fit = await text.evaluate((el) => {
        const range = new Range()
        range.selectNodeContents(el)
        return {
          lines: range.getClientRects().length,
          overflow: el.scrollWidth - el.clientWidth,
        }
      })
      expect(fit.lines).toBeGreaterThan(1)
      expect(fit.overflow).toBeLessThanOrEqual(0)
    }
  })

  test("carousel dots keep their hit areas in RTL", async ({ page }) => {
    await visit(page, "/lab/carousel")
    await page.locator("html").evaluate((el) => el.setAttribute("dir", "rtl"))
    const dots = page.locator("#horizontal [data-slot=carousel-indicator]")
    await expect(dots.first()).toBeVisible()
    const sizes = await dots.evaluateAll((els) =>
      els.map((el) => {
        const style = getComputedStyle(el, "::after")
        return Math.min(parseFloat(style.width), parseFloat(style.height))
      })
    )
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(320)
  })
})

for (const [name, trigger] of [
  ["dialog", "Terms"],
  ["alert-dialog", "Long list"],
  ["drawer", "Explore nearby places"],
  ["sheet", "Scrolling body"],
]) {
  test(
    name + " scrolls inside the frame and returns focus on Escape",
    async ({ page }) => {
      await page.setViewportSize({ width: 820, height: 520 })
      await visit(page, "/lab/" + name)
      if (name !== "drawer") {
        await page.getByRole("button", { name: "Content", exact: true }).click()
      }
      const opener = page
        .locator("main section")
        .getByText(trigger, { exact: true })
        .first()
      await expect(opener).toBeVisible()
      await opener.press("Enter")
      const body = page.locator("[data-slot=" + name + "-body]:visible").first()
      await expect(body).toBeVisible()
      await expect(body).toHaveCSS("overflow-y", "auto")
      expect(
        await body.evaluate((el) => el.scrollHeight > el.clientHeight)
      ).toBe(true)
      await page.keyboard.press("Escape")
      await expect(body).toBeHidden()
      await expect(opener).toBeFocused()
    }
  )
}

test("type specimens preserve Inter metrics and natural code spacing", async ({
  page,
}) => {
  await visit(page, "/foundations")
  const type = await page.locator("#typography dd p").evaluateAll((nodes) =>
    nodes.map((el) => {
      const css = getComputedStyle(el)
      return [
        css.fontFamily.split(",")[0].replaceAll('"', ""),
        css.fontSize,
        css.lineHeight,
        css.letterSpacing,
      ]
    })
  )
  expect(type).toEqual([
    ["Inter", "36px", "38px", "-1.8px"],
    ["Inter", "18px", "21px", "-0.63px"],
    ["Inter", "16px", "19px", "-0.32px"],
    ["Inter", "14px", "17px", "-0.224px"],
    ["Inter", "13px", "16px", "-0.182px"],
    ["Inter", "12px", "15px", "-0.12px"],
    ["Geist Mono", "12px", "15px", "normal"],
  ])
})

async function typeMetrics(lines: Locator) {
  return lines.evaluateAll((nodes) =>
    nodes.map((el) => {
      const s = getComputedStyle(el)
      return {
        metrics: [
          s.fontFamily,
          s.fontSize,
          s.fontWeight,
          s.letterSpacing,
          s.lineHeight,
        ],
        color: s.color,
      }
    })
  )
}

async function expectPair(lines: Locator) {
  await expect(lines).toHaveCount(2)
  const [main, support] = await typeMetrics(lines)
  expect(main.metrics[2]).toBe("400")
  expect(support.metrics).toEqual(main.metrics)
  expect(support.color).not.toEqual(main.color)
}

test("page introductions, cards and overlays distinguish context with color", async ({
  page,
}) => {
  await visit(page, "/lab/card")
  await expectPair(
    page.locator(
      "main header[data-lab-press=header] h1, main header[data-lab-press=header] + p"
    )
  )
  for (const card of [
    "#example",
    "#sizes [data-size=default]",
    "#sizes [data-size=sm]",
  ]) {
    await expectPair(
      page
        .locator(card)
        .locator("[data-slot=card-title], [data-slot=card-description]")
    )
  }
  for (const [name, trigger] of [
    ["dialog", "Edit profile"],
    ["alert-dialog", "Delete project"],
    ["sheet", "Edit profile"],
    ["drawer", "Explore nearby places"],
  ]) {
    await visit(page, "/lab/" + name)
    const button = page
      .locator("#example")
      .getByRole("button", { name: trigger })
    await button.click()
    const header = page.locator(`[data-slot="${name}-header"]:visible`)
    await expectPair(header.locator("h2, p"))
    await page.keyboard.press("Escape")
    await expect(button).toBeFocused()
  }
})

for (const theme of ["light", "dark"] as const) {
  test(`paired lines share type and retain readable contrast in ${theme}`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.addInitScript({ content: axe.source })
    await page.setViewportSize({
      width: theme === "dark" ? 320 : 1280,
      height: 760,
    })
    await visit(page, "/foundations#typography")
    const specimen = page
      .locator("#typography section")
      .filter({ has: page.getByRole("heading", { name: "Process" }) })
    await expect(specimen).toBeVisible()
    await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${theme}\\b`))
    const [label, statement, support] = await typeMetrics(
      specimen.locator("h3, p")
    )
    expect(label).toEqual(statement)
    expect(support.metrics).toEqual(statement.metrics)
    expect(support.color).not.toEqual(statement.color)
    const violations = await specimen.evaluate(async (el) => {
      const result = await (
        window as typeof window & { axe: typeof axe }
      ).axe.run(el, { runOnly: ["color-contrast"] })
      return result.violations.map((v) => v.nodes.map((n) => n.failureSummary))
    })
    expect(violations).toEqual([])
  })
}

test.describe("narrow layouts", () => {
  test.use(phone)

  test("table headings stay regular in data and prose", async ({ page }) => {
    for (const [name, selector] of [
      ["table", 'th[scope="row"]'],
      ["prose", "th"],
    ]) {
      await visit(page, "/lab/" + name)
      const headers = page.locator("main section[id] " + selector + ":visible")
      await expect(headers.first()).toBeVisible()
      const weights = await headers.evaluateAll((els) =>
        els.map((el) => getComputedStyle(el).fontWeight)
      )
      expect([...new Set(weights)], name).toEqual(["400"])
    }
  })

  test("pagination leaves each tap a separate 44px target", async ({
    page,
  }) => {
    await visit(page, "/lab/pagination")
    const controls = page.locator(
      "main section[id] [data-slot^=pagination-]:is(button,a):visible"
    )
    await expect(controls.first()).toBeVisible()
    for (const dir of ["ltr", "rtl"]) {
      await page
        .locator("html")
        .evaluate((el, value) => el.setAttribute("dir", value), dir)
      const problems = await controls.evaluateAll((els) => {
        const boxes = els.map((el) => el.getBoundingClientRect())
        return boxes.flatMap((box, index) => {
          const other = boxes.findIndex(
            (b, i) =>
              i !== index &&
              b.left < box.right &&
              b.right > box.left &&
              b.top < box.bottom &&
              b.bottom > box.top
          )
          if (box.width >= 44 && box.height >= 44 && other === -1) return []
          return [{ index, width: box.width, height: box.height, other }]
        })
      })
      expect(problems, dir).toEqual([])
    }
    const pages = page.getByRole("navigation", {
      name: "Default content",
      exact: true,
    })
    const second = pages.getByText("2", { exact: true })
    await second.tap()
    await expect(second).toHaveAttribute("aria-current", "page")
    const first = pages.getByText("1", { exact: true })
    await first.press("Enter")
    await expect(first).toHaveAttribute("aria-current", "page")
  })

  test("invoice amounts fit inside the table and align with the total", async ({
    page,
  }) => {
    await visit(page, "/screens/records")
    const table = page.getByRole("table", { name: "December invoices" })
    const amounts = table.locator("tbody td:last-child > div")
    await expect(amounts.first()).toBeVisible()
    const overflow = await table.evaluate((el) => {
      const frame = el.parentElement!
      return frame.scrollWidth - frame.clientWidth
    })
    expect(overflow).toBe(0)
    const total = page.locator('[role="status"] > span:last-child').last()
    const edge = await total.evaluate((el) => el.getBoundingClientRect().right)
    const ends = await amounts.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().right)
    )
    for (const end of ends) expect(Math.abs(end - edge)).toBeLessThanOrEqual(1)
    await table
      .getByRole("checkbox", { name: "Select all visible invoices" })
      .tap()
    await expect(page.getByText(/^[0-9]+ selected$/)).toBeVisible()
    const search = page.getByLabel("Search invoices")
    await search.fill("no such client")
    await page.getByRole("button", { name: "Clear filters" }).tap()
    await expect(search).toBeFocused()
    await expect(amounts.first()).toBeVisible()
  })

  test("charts fit before hydration", async ({ page }) => {
    await page.route("**/*", (route) =>
      route.request().resourceType() === "script"
        ? route.abort()
        : route.continue()
    )
    await visit(page, "/lab/chart")
    await expect(page.locator(".recharts-wrapper").first()).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(320)
  })

  test("RTL page numbers and calendar grids fit their parents", async ({
    page,
  }) => {
    for (const [name, selector] of [
      [
        "pagination",
        '[aria-label="Very many pages"] [data-slot=pagination-link]',
      ],
      ["calendar", "#modes table"],
    ]) {
      await visit(page, "/lab/" + name)
      await page.locator("html").evaluate((el) => el.setAttribute("dir", "rtl"))
      if (name === "pagination") await page.locator("#range > h3 button").tap()
      const parts = page.locator(selector)
      await expect(parts.first()).toBeVisible()
      const overflow = await parts.evaluateAll((els) =>
        els.map((el) => {
          const part = el.getBoundingClientRect()
          const parent = el.parentElement!.getBoundingClientRect()
          return Math.max(parent.left - part.left, part.right - parent.right)
        })
      )
      expect(Math.max(...overflow), name).toBeLessThanOrEqual(0.5)
    }
  })
})
