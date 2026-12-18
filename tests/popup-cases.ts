import { expect, type Locator, type Page } from "@playwright/test"
import { waitForDemo } from "./demo-ready"

// Transitions and the focus ring's entrance finish at once, so a single frame
// shows the settled state.
const settle =
  "*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important;animation-duration:0s!important;animation-delay:0s!important}"

/**
 * Opens a lab page. `all` opens every pattern at once, as the compact view
 * does, so the states and variants below the example are on the page too.
 */
export async function visit(page: Page, name: string, all = false) {
  await page.goto("/lab/" + name, { waitUntil: "domcontentloaded" })
  await waitForDemo(page)
  await page.addStyleTag({ content: settle })
  await page.evaluate(async (all) => {
    if (all)
      document.documentElement.toggleAttribute("data-compact-specimens", true)
    await document.fonts.ready
    // ResizeObserver sets the keyboard tab stops after the content measures.
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done()))
    )
  }, all)
}

/**
 * Focuses an element with the Tab key: out to the stop before it and back,
 * so it matches :focus-visible and sees the keyboard as the browser does.
 */
export async function keyboardFocus(page: Page, target: Locator) {
  await target.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(target).toBeFocused()
}

export type PopupCase = {
  name: string
  /** The page section that holds the trigger. */
  where: string
  trigger: (scope: Locator) => Locator
  /**
   * The key that opens it. Empty when keyboard focus alone does.
   * `contextmenu` sends the event Shift+F10 and the Menu key send, which
   * Chrome on macOS doesn't send for them.
   */
  key: string
  popup: (page: Page) => Locator
  /** Where focus is once it opens. */
  focus: "popup" | "trigger"
  modal?: boolean
  /** Open every pattern first. */
  all?: boolean
  phone?: boolean
}

const example = "#example [data-preview]"

export const popupCases: PopupCase[] = [
  {
    name: "dropdown-menu",
    where: example,
    trigger: (s) => s.getByRole("button", { name: "More" }),
    key: "Enter",
    popup: (p) => p.getByRole("menu"),
    focus: "popup",
  },
  {
    name: "context-menu",
    where: example,
    trigger: (s) => s.locator("[data-slot=menu-context-trigger]"),
    key: "contextmenu",
    popup: (p) => p.getByRole("menu"),
    focus: "popup",
  },
  {
    name: "menubar",
    where: example,
    trigger: (s) => s.getByRole("menuitem", { name: "File" }),
    key: "Enter",
    popup: (p) => p.getByRole("menu"),
    focus: "popup",
  },
  {
    name: "navigation-menu",
    where: example,
    trigger: (s) => s.locator("[data-slot=navigation-menu-trigger]").first(),
    key: "Enter",
    popup: (p) => p.locator("[data-slot=navigation-menu-content]:visible"),
    focus: "trigger",
  },
  {
    name: "select",
    where: example,
    trigger: (s) => s.getByRole("combobox"),
    key: "Enter",
    popup: (p) => p.getByRole("listbox"),
    focus: "popup",
  },
  {
    name: "combobox",
    where: example,
    trigger: (s) => s.getByRole("combobox"),
    key: "ArrowDown",
    popup: (p) => p.getByRole("listbox"),
    focus: "trigger",
  },
  {
    name: "autocomplete",
    where: example,
    trigger: (s) => s.getByRole("combobox"),
    key: "ArrowDown",
    popup: (p) => p.getByRole("listbox"),
    focus: "trigger",
  },
  {
    name: "command",
    where: example,
    trigger: (s) => s.getByRole("button", { name: /^Search/ }),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "popover",
    where: example,
    trigger: (s) => s.locator("[aria-haspopup]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
  },
  {
    name: "hover-card",
    where: example,
    trigger: (s) => s.locator("[data-slot=hover-card-trigger]"),
    key: "",
    popup: (p) => p.locator("[data-slot=hover-card-content]:visible"),
    focus: "trigger",
  },
  {
    name: "tooltip",
    where: example,
    trigger: (s) => s.getByRole("button").first(),
    key: "",
    popup: (p) => p.getByRole("tooltip"),
    focus: "trigger",
  },
  {
    name: "dialog",
    where: example,
    trigger: (s) => s.locator("[aria-haspopup=dialog]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "alert-dialog",
    where: example,
    trigger: (s) => s.locator("[aria-haspopup=dialog]"),
    key: "Enter",
    popup: (p) => p.getByRole("alertdialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "sheet",
    where: example,
    trigger: (s) => s.locator("[aria-haspopup=dialog]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "drawer",
    where: example,
    trigger: (s) => s.locator("[aria-haspopup=dialog]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "date-picker",
    where: example,
    trigger: (s) => s.locator("[data-slot=date-picker-trigger]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
  },
  {
    name: "color-picker",
    where: "#popover",
    trigger: (s) => s.locator("[aria-haspopup=dialog]"),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    all: true,
  },
  {
    name: "lightbox",
    where: "#in-a-row",
    trigger: (s) => s.locator("[aria-haspopup=dialog]").first(),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
  {
    name: "mobile-nav",
    where: "#in-a-header",
    trigger: (s) => s.getByRole("button", { name: "Menu" }),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
    phone: true,
  },
  {
    name: "toast",
    where: example,
    trigger: (s) => s.getByRole("button", { name: "Simulate failed payment" }),
    key: "Enter",
    popup: (p) => p.locator("[data-slot=toast]"),
    focus: "trigger",
  },
]

/**
 * A dialog, alert dialog, sheet and drawer whose body scrolls with only text
 * in it.
 */
export const bodyCases: PopupCase[] = [
  {
    name: "dialog",
    where: "#content",
    trigger: (s) => s.getByRole("button", { name: "Terms" }),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
    all: true,
  },
  {
    name: "alert-dialog",
    where: "#content",
    trigger: (s) => s.getByRole("button", { name: "Long list" }),
    key: "Enter",
    popup: (p) => p.getByRole("alertdialog"),
    focus: "popup",
    modal: true,
    all: true,
  },
  {
    name: "sheet",
    where: "#content",
    trigger: (s) => s.getByRole("button", { name: "Scrolling body" }),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
    all: true,
  },
  {
    name: "drawer",
    where: example,
    trigger: (s) => s.getByRole("button", { name: "Explore nearby places" }),
    key: "Enter",
    popup: (p) => p.getByRole("dialog"),
    focus: "popup",
    modal: true,
  },
]

/** Waits for open popups to finish their entrance. */
export async function settled(page: Page) {
  await expect(page.locator("[data-starting-style]")).toHaveCount(0)
  await page.evaluate(
    () =>
      new Promise<void>((done) =>
        requestAnimationFrame(() => requestAnimationFrame(() => done()))
      )
  )
}

/** Opens a case's popup from the keyboard and returns its trigger. */
export async function openPopup(page: Page, c: PopupCase) {
  if (c.phone) await page.setViewportSize({ width: 390, height: 760 })
  await visit(page, c.name, c.all)
  const trigger = c.trigger(page.locator(c.where))
  await trigger.scrollIntoViewIfNeeded()
  await keyboardFocus(page, trigger)
  if (c.key === "contextmenu")
    await trigger.evaluate((el) => {
      const r = el.getBoundingClientRect()
      el.dispatchEvent(
        new MouseEvent("contextmenu", {
          bubbles: true,
          cancelable: true,
          clientX: r.left + r.width / 2,
          clientY: r.top + r.height / 2,
        })
      )
    })
  else if (c.key) await page.keyboard.press(c.key)
  return trigger
}
