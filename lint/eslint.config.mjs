// brijr/ui lint rules. `npm run lint` (or `npx eslint .`) checks that pages
// use the kit's components, variants and tokens instead of restyling,
// rebuilding or replacing them. `shadcn init` adds this file. It keeps
// Next.js's own rules when the project has them.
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

const add = (name) => `\`npx shadcn@latest add @brijr/${name}\``

// Native elements the kit already styles, with the part to use instead.
const elements = [
  ["button", `Use <Button> from @/components/ui/button (${add("button")}). It brings the kit's variants, sizes, focus ring and pending state.`],
  ["input", `Use <Input>, <Checkbox>, <RadioGroup>, <Switch>, <NumberInput> or <FileInput> from @/components/ui (${add("<name>")}), inside a <Field> for its label and error.`],
  ["select", `Use <Select> from @/components/ui/select (${add("select")}), or <Combobox> to search the options.`],
  ["textarea", `Use <Textarea> from @/components/ui/textarea (${add("textarea")}), inside a <Field>.`],
  ["dialog", `Use <Dialog>, <AlertDialog> or <Sheet> from @/components/ui (${add("dialog")}).`],
  ["table", `Use <Table> from @/components/ui/table (${add("table")}).`],
]

export default defineConfig([
  ...(await optional("eslint-config-next/core-web-vitals")),
  ...(await optional("eslint-config-next/typescript")),
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    ignores: ["components/ui/**"],
    languageOptions: { parser: tsParser },
    plugins: { shadcn },
    rules: {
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
              group: ["@ui-sdk/*"],
              message: `Use the styled part from @/components/ui (${add("<name>")}); the list is at https://ui.bridger.to/llms.txt. @ui-sdk/* is for building new parts inside components/ui.`,
            },
            {
              group: ["@radix-ui/*", "radix-ui", "@headlessui/*", "@base-ui-components/*", "react-aria-components", "sonner", "cmdk", "vaul"],
              message: `brijr/ui already has this component; the list is at https://ui.bridger.to/llms.txt (${add("<name>")}).`,
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        ...elements.map(([tag, message]) => ({
          selector:
            tag === "input"
              ? 'JSXOpeningElement[name.name="input"]:not(:has(JSXAttribute[name.name="type"][value.value="hidden"]))'
              : `JSXOpeningElement[name.name="${tag}"]`,
          message,
        })),
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "dist/**", "next-env.d.ts"]),
])
