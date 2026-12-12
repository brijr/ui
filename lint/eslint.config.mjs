// brijr/ui lint rules. `npm run lint` (or `npx eslint .`) checks that pages
// use the kit's components, variants and tokens instead of restyling,
// rebuilding or replacing them. `shadcn init` adds this file. It keeps
// Next.js's own rules when the project has them.
import fs from "node:fs"
import path from "node:path"
import { defineConfig, globalIgnores } from "eslint/config"
import tsParser from "@typescript-eslint/parser"
import { plugin as shadcn } from "@shadcn/lint"

async function optional(name) {
  try {
    return (await import(name)).default
  } catch {
    return []
  }
}

const css = await optional("@eslint/css")

// The stylesheet `shadcn init` wrote the theme into, from components.json.
function globalStylesheet(cwd) {
  try {
    return JSON.parse(fs.readFileSync(path.join(cwd, "components.json"), "utf8")).tailwind?.css
  } catch {
    return undefined
  }
}

// UI SDK's cascade layer must be declared before Tailwind's, so app styles win over it.
// Agents lint only the files they touched, so any linted file checks the stylesheet, once per run.
let layerChecked = false
const layerFirst = {
  meta: { type: "problem", messages: { layerFirst: '{{file}} must start with `@import "@ui-sdk/core/layer.css";`, above `@import "tailwindcss"`. It declares UI SDK\'s cascade layer first, so your styles win over its behavior rules, and hides closed content before the page hydrates.' } },
  create(context) {
    return {
      Program(node) {
        if (layerChecked) return
        layerChecked = true
        const file = globalStylesheet(context.cwd)
        let text
        try {
          text = fs.readFileSync(path.join(context.cwd, file), "utf8")
        } catch {
          return
        }
        if (/^@import\s+["']@ui-sdk\/core\/layer\.css["']/.test(text.replace(/\/\*[\s\S]*?\*\//g, "").trimStart())) return
        context.report({ node, loc: { line: 1, column: 0 }, messageId: "layerFirst", data: { file } })
      },
    }
  },
}

// Theme colors have light and dark values in :root and .dark of the global stylesheet. Colors set anywhere else have no dark value.
const colorToken = /^--(?:background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring|brand|success|warning|info|chart-\d|control|sidebar|elevation)(?:-[a-z-]+)?$/
const rawColor = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/i
const themeSelector = /^(?::root|\.dark)$/
const themeColors = {
  meta: {
    type: "problem",
    messages: {
      override: "Don't redefine {{name}} here: it has no dark value, so dark mode breaks. Change theme colors in :root and .dark in the global stylesheet, both together, or use the tokens as they are.",
      raw: "{{value}} is a raw color with no dark value. Use a theme token such as var(--foreground), var(--muted-foreground), var(--card) or var(--border), or better, a Tailwind class in the component.",
    },
  },
  create(context) {
    const global = globalStylesheet(context.cwd)
    const isGlobal = global && path.resolve(context.cwd, global) === path.resolve(context.filename)
    return {
      Rule(node) {
        if (isGlobal && themeSelector.test(context.sourceCode.getText(node.prelude).trim())) return
        for (const child of node.block.children) {
          if (child.type !== "Declaration") continue
          if (colorToken.test(child.property)) {
            context.report({ node: child, messageId: "override", data: { name: child.property } })
            continue
          }
          const value = context.sourceCode.getText(child.value)
          const match = value.match(rawColor)
          if (match) context.report({ node: child, messageId: "raw", data: { value: match[0].endsWith("(") ? value : match[0] } })
        }
      },
    }
  },
}

const brijr = { rules: { "layer-first": layerFirst, "theme-colors": themeColors } }

const add = (name) => `\`npx shadcn@latest add @brijr/${name}\``

// UI SDK entries that hold helpers, not components.
const helpers = ["agent", "async-options", "color", "date", "history", "image", "number", "observe", "shortcuts", "text-match"]

// Native elements the kit already styles, with the part to use instead.
const elements = [
  ["button", `Use <Button> from @/components/ui/button (${add("button")}). It brings the kit's variants, sizes, focus ring and pending state.`],
  ["select", `Use <Select> from @/components/ui/select (${add("select")}), <Combobox> to search the options, or <Listbox> for a list that stays open.`],
  ["textarea", `Use <Textarea> from @/components/ui/textarea (${add("textarea")}), inside a <Field>.`],
  ["dialog", `Use <Dialog>, <AlertDialog>, <Sheet> or <Drawer> from @/components/ui (${add("dialog")}).`],
  ["table", `Use <Table> from @/components/ui/table (${add("table")}).`],
  ["progress", `Use <Progress> from @/components/ui/progress (${add("progress")}).`],
  ["meter", `Use <Meter> from @/components/ui/meter (${add("meter")}).`],
]

// Input types with their own part. Any other type is a text field.
const inputs = [
  [["checkbox"], `Use <Checkbox> from @/components/ui/checkbox (${add("checkbox")}).`],
  [["radio"], `Use <RadioGroup> from @/components/ui/radio-group (${add("radio-group")}).`],
  [["range"], `Use <Slider> from @/components/ui/slider (${add("slider")}).`],
  [["number"], `Use <NumberInput> from @/components/ui/number-input (${add("number-input")}).`],
  [["file"], `Use <FileInput> from @/components/ui/file-input (${add("file-input")}).`],
  [["password"], `Use <PasswordInput> from @/components/ui/password-input (${add("password-input")}).`],
  [["date", "datetime-local", "month", "week"], `Use <DateInput> to type a date or <DatePicker> to pick one from a calendar, from @/components/ui (${add("date-input")}).`],
  [["time"], `Use <TimeInput> from @/components/ui/time-input (${add("time-input")}).`],
  [["color"], `Use <ColorPicker> from @/components/ui/color-picker (${add("color-picker")}).`],
]
const typed = ["hidden", ...inputs.flatMap(([types]) => types)]
const hasType = (types) => `JSXAttribute[name.name="type"][value.value=/^(${types.join("|")})$/]`

// Hand-written ARIA widgets the kit already has.
const roles = [
  ["listbox", "Listbox, Select or Combobox", "listbox"],
  ["combobox", "Combobox or Autocomplete", "combobox"],
  ["menu", "DropdownMenu or ContextMenu", "dropdown-menu"],
  ["menubar", "Menubar", "menubar"],
  ["dialog", "Dialog, Sheet or Drawer", "dialog"],
  ["alertdialog", "AlertDialog", "alert-dialog"],
  ["tablist", "Tabs or SegmentedControl", "tabs"],
  ["switch", "Switch", "switch"],
  ["slider", "Slider", "slider"],
  ["radiogroup", "RadioGroup or SegmentedControl", "radio-group"],
  ["toolbar", "Toolbar", "toolbar"],
  ["tree", "Tree", "tree"],
  ["progressbar", "Progress", "progress"],
  ["meter", "Meter", "meter"],
  ["tooltip", "Tooltip", "tooltip"],
  ["separator", "Separator", "separator"],
]

export default defineConfig([
  ...(await optional("eslint-config-next/core-web-vitals")),
  ...(await optional("eslint-config-next/typescript")),
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    ignores: ["**/components/ui/**"],
    languageOptions: { parser: tsParser },
    plugins: { shadcn, brijr },
    rules: {
      "brijr/layer-first": "error",
      // Parts own their color, spacing and type; pages place them.
      "shadcn/no-restyle": [
        "error",
        {
          allow: ["layout"],
          contracts: [{ pattern: "^CardFooter$", allow: ["layout", "spacing"] }],
        },
      ],
      "shadcn/no-raw-colors": "error",
      "shadcn/no-arbitrary-values": "error",
      "shadcn/no-inline-styles": "error",
      "shadcn/no-unknown-classes": "error",
      "shadcn/require-static-classes": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              // Helpers with no styled part, like cropImage and useShortcut, stay importable.
              regex: `^@ui-sdk/(?!(?:react|core)/(?:${helpers.join("|")})$)`,
              message: `Use the styled part from @/components/ui (${add("<name>")}); the list is at https://ui.bridger.to/llms.txt. @ui-sdk/* is for building new parts inside components/ui.`,
            },
            {
              // Anchor the package so the kit’s own components/ui/input-otp stays importable.
              group: ["@radix-ui/*", "radix-ui", "@headlessui/*", "@base-ui-components/*", "react-aria-components", "sonner", "react-hot-toast", "cmdk", "vaul", "downshift", "react-select", "react-day-picker", "/input-otp", "react-resizable-panels", "react-colorful", "react-easy-crop", "react-image-crop"],
              message: `brijr/ui already has this component; the list is at https://ui.bridger.to/llms.txt (${add("<name>")}).`,
            },
            {
              group: ["embla-carousel", "embla-carousel-*", "swiper", "swiper/*", "react-slick", "keen-slider", "keen-slider/*"],
              message: `Use <Carousel> from @/components/ui/carousel (${add("carousel")}).`,
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        ...elements.map(([tag, message]) => ({ selector: `JSXOpeningElement[name.name="${tag}"]`, message })),
        ...inputs.map(([types, message]) => ({ selector: `JSXOpeningElement[name.name="input"]:has(${hasType(types)})`, message })),
        {
          selector: `JSXOpeningElement[name.name="input"]:not(:has(${hasType(typed)}))`,
          message: `Use <Input> from @/components/ui/input (${add("input")}), inside a <Field> for its label and error. <Autocomplete> suggests values and <TokenInput> takes a list.`,
        },
        ...roles.map(([role, part, name]) => ({
          selector: `JSXAttribute[name.name="role"][value.value="${role}"]`,
          message: `Use ${part} from @/components/ui (${add(name)}) instead of building role="${role}" by hand. It brings the keyboard, focus and ARIA.`,
        })),
      ],
    },
  },
  ...(css.languages
    ? [
        {
          files: ["**/*.css"],
          language: "css/css",
          languageOptions: { tolerant: true },
          plugins: { css, brijr },
          rules: { "brijr/theme-colors": "error" },
        },
      ]
    : []),
  globalIgnores([".next/**", "out/**", "build/**", "dist/**", "next-env.d.ts"]),
])
