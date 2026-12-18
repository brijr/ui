import { expect, test, type Locator, type Page } from "@playwright/test"

// Every control that holds a form value, in a real form inside a Field with
// its label, description and error. The harness is components/lab/harness/forms.tsx.
// A production build serves it only with this header.
test.use({ extraHTTPHeaders: { "x-harness": "forms" } })

type Control = {
  id: string
  label: string
  /** The element the Field names and describes, by its data-slot. */
  slot: string
  /** What the default submits. */
  initial: string[]
  /** Changes the default through its own UI. */
  change: (field: Locator, page: Page) => Promise<void>
  /** What it submits after that change. */
  changed: string[]
  /** What the controlled copy submits at first, and after the harness changes it. */
  controlled: [string[], string[]]
  /** What the empty, required copy holds. Left out where it can't be empty. */
  empty?: string[]
}

const controls: Control[] = [
  {
    id: "input",
    label: "Text",
    slot: "input",
    initial: ["Ada Lovelace"],
    change: (field) => field.getByRole("textbox").fill("Grace Hopper"),
    changed: ["Grace Hopper"],
    controlled: [["Grace"], ["Hopper"]],
    empty: [""],
  },
  {
    id: "input-group",
    label: "Handle",
    slot: "input",
    initial: ["ada"],
    change: (field) => field.getByRole("textbox").fill("hopper"),
    changed: ["hopper"],
    controlled: [["grace"], ["hopper"]],
    empty: [""],
  },
  {
    id: "textarea",
    label: "Notes",
    slot: "textarea",
    initial: ["First line"],
    change: (field) => field.getByRole("textbox").fill("Second line"),
    changed: ["Second line"],
    controlled: [["Draft"], ["Final"]],
    empty: [""],
  },
  {
    id: "otp",
    label: "Code",
    slot: "otp-input-control",
    initial: ["1234"],
    change: (field) => field.getByRole("textbox").fill("9876"),
    changed: ["9876"],
    controlled: [["5678"], ["4321"]],
    empty: [""],
  },
  {
    id: "number",
    label: "Quantity",
    slot: "number-input-control",
    initial: ["3"],
    change: (field) => field.getByRole("button", { name: "Increase" }).click(),
    changed: ["4"],
    controlled: [["10"], ["12"]],
    empty: [""],
  },
  {
    id: "password",
    label: "Password",
    slot: "password-input-control",
    initial: ["correct horse"],
    change: (field) =>
      field.locator("[data-slot=password-input-control]").fill("tr0ub4dor"),
    changed: ["tr0ub4dor"],
    controlled: [["battery"], ["staple"]],
    empty: [""],
  },
  {
    id: "date-input",
    label: "Birthday",
    slot: "date-input",
    initial: ["2026-03-14"],
    change: (field) =>
      field.getByRole("spinbutton", { name: "day" }).press("ArrowUp"),
    changed: ["2026-03-15"],
    controlled: [["2026-07-04"], ["2026-12-25"]],
    empty: [""],
  },
  {
    id: "date-picker",
    label: "Due date",
    slot: "date-picker-input",
    initial: ["2026-04-01"],
    change: async (field) => {
      await field.getByRole("textbox").fill("04/20/2026")
      await field.getByRole("textbox").press("Tab")
    },
    changed: ["2026-04-20"],
    controlled: [["2026-05-01"], ["2026-06-15"]],
    empty: [""],
  },
  {
    id: "date-range",
    label: "Stay",
    slot: "date-picker-group",
    initial: ["2026-04-01", "2026-04-07"],
    change: async (field) => {
      const start = field.getByRole("textbox").first()
      await start.fill("04/02/2026")
      await start.press("Tab")
    },
    changed: ["2026-04-02", "2026-04-07"],
    controlled: [
      ["2026-05-01", "2026-05-03"],
      ["2026-06-01", "2026-06-05"],
    ],
    empty: ["", ""],
  },
  {
    id: "time-input",
    label: "Start time",
    slot: "time-input",
    initial: ["09:30"],
    change: (field) =>
      field.getByRole("spinbutton", { name: "minute" }).press("ArrowUp"),
    changed: ["09:31"],
    controlled: [["14:00"], ["18:45"]],
    empty: [""],
  },
  {
    id: "color",
    label: "Accent",
    slot: "color-picker",
    initial: ["#f97316"],
    change: async (field) => {
      const text = field.getByRole("textbox", { name: "Color" })
      await text.fill("#22c55e")
      await text.press("Tab")
    },
    changed: ["#22c55e"],
    controlled: [["#0ea5e9"], ["#22c55e"]],
  },
  {
    id: "file",
    label: "Attachments",
    slot: "file-input-trigger",
    initial: ["notes.txt (13)"],
    change: (field) =>
      field.locator("input[type=file]").setInputFiles({
        name: "agenda.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("Agenda"),
      }),
    changed: ["notes.txt (13)", "agenda.txt (6)"],
    controlled: [["agenda.txt (6)"], ["minutes.txt (14)"]],
    // A native file input with no file submits an empty one.
    empty: [" (0)"],
  },
  {
    id: "token",
    label: "Prompt",
    slot: "token-input-editor",
    initial: ["Ask [@Ada](mention:ada) first"],
    change: async (field, page) => {
      // Type at the end. End doesn't move the caret on macOS.
      await field.getByRole("textbox").evaluate((editor) => {
        ;(editor as HTMLElement).focus()
        getSelection()?.selectAllChildren(editor)
        getSelection()?.collapseToEnd()
      })
      await page.keyboard.type(" now")
    },
    changed: ["Ask [@Ada](mention:ada) first now"],
    controlled: [["Draft"], ["Final"]],
    empty: [""],
  },
  {
    id: "checkbox",
    label: "Accept terms",
    slot: "checkbox",
    initial: ["yes"],
    change: (field) => field.getByRole("checkbox").click(),
    changed: [],
    controlled: [[], ["yes"]],
    empty: [],
  },
  {
    id: "checkbox-group",
    label: "Channels",
    slot: "checkbox-group",
    initial: ["email", "push"],
    change: (field) => field.getByRole("checkbox", { name: "sms" }).click(),
    changed: ["email", "sms", "push"],
    controlled: [["sms"], ["email", "push"]],
    empty: [],
  },
  {
    id: "radio",
    label: "Plan",
    slot: "radio-group",
    initial: ["monthly"],
    change: (field) => field.getByRole("radio", { name: "yearly" }).click(),
    changed: ["yearly"],
    controlled: [["yearly"], ["monthly"]],
    empty: [],
  },
  {
    id: "switch",
    label: "Two-factor",
    slot: "switch",
    initial: ["on"],
    change: (field) => field.getByRole("switch").click(),
    changed: [],
    controlled: [[], ["on"]],
    empty: [],
  },
  {
    id: "toggle-group",
    label: "Days",
    slot: "toggle-group",
    initial: ["sat", "mon"],
    change: (field) => field.getByRole("button", { name: "sun" }).click(),
    // In the order of the toggles.
    changed: ["sat", "sun", "mon"],
    controlled: [["sun"], ["sat", "sun"]],
  },
  {
    id: "segmented",
    label: "Range",
    slot: "segmented-control",
    initial: ["week"],
    change: (field) => field.getByRole("radio", { name: "month" }).click(),
    changed: ["month"],
    controlled: [["day"], ["month"]],
    empty: [],
  },
  {
    id: "select",
    label: "Country",
    slot: "select-trigger",
    initial: ["ca"],
    change: async (field) => {
      await field.getByRole("combobox").click()
      await field.getByRole("option", { name: "Japan" }).click()
    },
    changed: ["jp"],
    controlled: [["fr"], ["jp"]],
    empty: [""],
  },
  {
    id: "select-multiple",
    label: "Topics",
    slot: "select-trigger",
    initial: ["design", "research"],
    change: async (field, page) => {
      await field.getByRole("combobox").click()
      await field.getByRole("option", { name: "Sales" }).click()
      await page.keyboard.press("Escape")
    },
    changed: ["design", "research", "sales"],
    controlled: [["sales"], ["design", "sales"]],
    empty: [],
  },
  {
    id: "combobox",
    label: "Ship to",
    slot: "combobox-input",
    initial: ["ca"],
    change: async (field) => {
      await field.getByRole("combobox").fill("Spa")
      await field.getByRole("option", { name: "Spain" }).click()
    },
    changed: ["es"],
    controlled: [["fr"], ["jp"]],
    empty: [""],
  },
  {
    id: "combobox-multiple",
    label: "Also ship to",
    slot: "combobox-input",
    initial: ["fr", "jp"],
    change: async (field, page) => {
      await field.getByRole("combobox").fill("Spa")
      await field.getByRole("option", { name: "Spain" }).click()
      await page.keyboard.press("Escape")
    },
    changed: ["fr", "jp", "es"],
    controlled: [["es"], ["ca", "jp"]],
    empty: [],
  },
  {
    id: "autocomplete",
    label: "Fruit",
    slot: "autocomplete-input",
    initial: ["Apple"],
    change: async (field) => {
      await field.getByRole("combobox").fill("Kiwi")
      await field.getByRole("combobox").press("Tab")
    },
    changed: ["Kiwi"],
    controlled: [["Mango"], ["Pear"]],
    empty: [""],
  },
  {
    id: "listbox",
    label: "Topping",
    slot: "listbox",
    initial: ["cheese"],
    change: (field) => field.getByRole("option", { name: "olive" }).click(),
    changed: ["olive"],
    controlled: [["olive"], ["basil"]],
    empty: [""],
  },
  {
    id: "listbox-multiple",
    label: "Toppings",
    slot: "listbox",
    initial: ["basil", "olive"],
    change: (field) => field.getByRole("option", { name: "cheese" }).click(),
    // In the order they were chosen.
    changed: ["basil", "olive", "cheese"],
    controlled: [["cheese"], ["basil", "olive"]],
    empty: [],
  },
  {
    id: "slider",
    label: "Volume",
    slot: "slider-thumb-input",
    initial: ["40"],
    change: (field) => field.getByRole("slider").press("ArrowRight"),
    changed: ["41"],
    controlled: [["10"], ["70"]],
  },
  {
    id: "slider-range",
    label: "Price",
    slot: "slider",
    initial: ["20/80"],
    change: (field) =>
      field.getByRole("slider", { name: "Minimum price" }).press("ArrowRight"),
    changed: ["21/80"],
    controlled: [["30/60"], ["10/90"]],
  },
  {
    id: "rating",
    label: "Score",
    slot: "rating",
    initial: ["3"],
    change: (field) => field.getByRole("radio", { name: "5 stars" }).click(),
    changed: ["5"],
    controlled: [["4"], ["2"]],
    empty: [],
  },
]

type Entries = [string, string][]

async function open(page: Page) {
  await page.goto("/harness/forms")
  // The harness is a client component: wait until it reacts.
  const invalid = page.getByLabel("Mark fields invalid")
  await expect(async () => {
    await invalid.check()
    await expect(page.locator("#values [data-invalid]").first()).toBeVisible({
      timeout: 200,
    })
  }).toPass()
  await invalid.uncheck()
}

/** Submits a form with its button and returns what it sent. */
async function submit(page: Page, form: "values" | "required") {
  const output = page.locator(`#${form}-submission`)
  const count = Number(await output.getAttribute("data-count"))
  await page.getByRole("button", { name: `Submit ${form}` }).click()
  await expect(output).toHaveAttribute("data-count", String(count + 1))
  return JSON.parse((await output.textContent()) ?? "[]") as Entries
}

function valuesOf(entries: Entries, name: string) {
  return entries.filter(([key]) => key === name).map(([, value]) => value)
}

function field(page: Page, form: string, id: string, kind: string) {
  return page.locator(`#${form} [data-control="${id}"][data-kind="${kind}"]`)
}

function expectEntries(
  entries: Entries,
  expected: (control: Control) => string[] | undefined,
  suffix = "",
  list = controls
) {
  const shown = (pick: (control: Control) => unknown) =>
    Object.fromEntries(list.map((c) => [c.id + suffix, pick(c)]))
  expect(shown((c) => valuesOf(entries, c.id + suffix))).toEqual(
    shown((c) => expected(c) ?? [])
  )
}

test("each control submits under its Field's name and resets with the form", async ({
  page,
}) => {
  await open(page)
  expectEntries(await submit(page, "values"), (c) => c.initial)

  const before = new Map<string, string>()
  for (const c of controls) {
    const f = field(page, "values", c.id, "default")
    before.set(c.id, (await f.ariaSnapshot()) + (await f.innerText()))
  }
  for (const c of controls) {
    await test.step("change " + c.id, () =>
      c.change(field(page, "values", c.id, "default"), page)
    )
  }
  expectEntries(await submit(page, "values"), (c) => c.changed)

  await page.getByRole("button", { name: "Reset values" }).click()
  for (const c of controls) {
    const f = field(page, "values", c.id, "default")
    await expect
      .poll(async () => (await f.ariaSnapshot()) + (await f.innerText()), {
        message: c.id + " shows its default again",
      })
      .toBe(before.get(c.id))
  }
  expectEntries(await submit(page, "values"), (c) => c.initial)
})

// @ui-sdk/react 0.1.0-beta.25: after a reset, a controlled OTP input submits
// its first value and a controlled file input submits no file, while both
// still show the current one. The next test fails until the library fixes it.
const resetBug = ["otp", "file"]

test("a controlled control submits its current value, and a reset keeps it", async ({
  page,
}) => {
  await open(page)
  const start = await submit(page, "values")
  expectEntries(start, (c) => c.controlled[0], "-controlled")
  await page.getByRole("button", { name: "Change controlled values" }).click()
  expectEntries(
    await submit(page, "values"),
    (c) => c.controlled[1],
    "-controlled"
  )
  // With no defaultValue a reset leaves a controlled value alone.
  await page.getByRole("button", { name: "Reset values" }).click()
  expectEntries(
    await submit(page, "values"),
    (c) => c.controlled[1],
    "-controlled",
    controls.filter((c) => !resetBug.includes(c.id))
  )
})

test("a controlled OTP or file input still submits its value after a reset", async ({
  page,
}) => {
  test.fail(true, "A bug in @ui-sdk/react 0.1.0-beta.25")
  await open(page)
  await page.getByRole("button", { name: "Change controlled values" }).click()
  await page.getByRole("button", { name: "Reset values" }).click()
  expectEntries(
    await submit(page, "values"),
    (c) => c.controlled[1],
    "-controlled",
    controls.filter((c) => resetBug.includes(c.id))
  )
})

test("the Field names, describes and marks every control", async ({ page }) => {
  await open(page)
  const controlOf = (c: Control, kind: string) =>
    field(page, "values", c.id, kind).locator(`[data-slot="${c.slot}"]`)

  for (const kind of ["default", "controlled"]) {
    for (const c of controls) {
      const label = kind === "default" ? c.label : c.label + " (controlled)"
      const control = controlOf(c, kind)
      await expect(control, c.id).toHaveCount(1)
      // A file input's trigger adds its own text after the label.
      await expect(control, c.id).toHaveAccessibleName(
        new RegExp("^" + label.replace(/[()]/g, "\\$&"))
      )
      await expect(control, c.id).toHaveAccessibleDescription(
        label + " description"
      )
      await expect(control, c.id).not.toHaveAttribute("aria-invalid", "true")
    }
  }

  await page.getByLabel("Mark fields invalid").check()
  for (const c of controls) {
    const control = controlOf(c, "default")
    await expect(control, c.id).toHaveAttribute("aria-invalid", "true")
    await expect(control, c.id).toHaveAccessibleDescription(
      `${c.label} description ${c.label} error`
    )
  }
})

test("a disabled Field, control or field set leaves the value out", async ({
  page,
}) => {
  await open(page)
  for (const mode of [
    "Disable fields",
    "Disable controls",
    "Disable field sets",
  ]) {
    await test.step(mode, async () => {
      await page.getByLabel(mode).check()
      expect(await submit(page, "values")).toEqual([])
      // Nothing disabled blocks the form, required or not.
      expect(await submit(page, "required")).toEqual([])
      await page.getByLabel(mode).uncheck()
    })
  }
  expectEntries(await submit(page, "values"), (c) => c.initial)
})

test("a read-only control still submits its value", async ({ page }) => {
  await open(page)
  await page.getByLabel("Make controls read-only").check()
  expectEntries(await submit(page, "values"), (c) => c.initial)
})

test("an empty required control blocks the form and marks its Field", async ({
  page,
}) => {
  await open(page)
  const required = controls.filter((c) => c.empty)
  // Empty, each sends what its native counterpart would.
  const entries = await page.evaluate(() =>
    Array.from(
      new FormData(document.getElementById("required") as HTMLFormElement),
      ([key, value]) => [
        key,
        typeof value === "string" ? value : `${value.name} (${value.size})`,
      ]
    )
  )
  for (const c of required) {
    expect(valuesOf(entries as Entries, c.id), c.id).toEqual(c.empty)
  }

  await page.getByRole("button", { name: "Submit required" }).click()
  await expect(
    field(page, "required", required[0].id, "required").locator(
      `[data-slot="${required[0].slot}"]`
    )
  ).toBeFocused()
  await expect(page.locator("#required-submission")).toHaveAttribute(
    "data-count",
    "0"
  )
  for (const c of required) {
    const f = field(page, "required", c.id, "required")
    const control = f.locator(`[data-slot="${c.slot}"]`)
    await expect(f.getByText(c.label + " error"), c.id).toBeVisible()
    await expect(control, c.id).toHaveAttribute("aria-invalid", "true")
    await expect(control, c.id).toHaveAccessibleDescription(
      `${c.label} description ${c.label} error`
    )
  }
})
