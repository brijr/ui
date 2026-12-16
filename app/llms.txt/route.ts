import { workflows } from "@/components/lab/screens/workflows"
import { loadRegistry } from "shadcn/registry"

import { decisions } from "@/components/lab/screens/decisions"
import { screens } from "@/components/lab/screens/catalog"
import { examples } from "@/components/lab/examples"

export const dynamic = "force-static"

const SITE_URL = "https://ui.bridger.to"

// Titles as running text: "Sign in" reads "sign in", "API keys" keeps its caps.
const exampleNames = examples
  .map(({ title }) =>
    /^[A-Z][a-z]/.test(title) ? title[0].toLowerCase() + title.slice(1) : title
  )
  .sort((a, b) => a.localeCompare(b))
const exampleList = `${exampleNames.slice(0, -1).join(", ")} and ${exampleNames.at(-1)}`

export async function GET() {
  const registry = await loadRegistry()
  const items = (registry.items ?? [])
    .filter((item) => item.type === "registry:ui")
    .sort((a, b) => a.name.localeCompare(b.name))

  const catalog = items
    .map((item) => {
      const description = item.description ? `: ${item.description}` : ""
      return `- \`${item.name}\`${description} ([json](${SITE_URL}/r/${item.name}.json), [lab](${SITE_URL}/lab/${item.name}))`
    })
    .join("\n")

  const markdown = `# brijr/ui

> A shadcn component registry built on UI SDK (\`@ui-sdk/react\`) and Tailwind CSS v4. Components copy into \`components/ui\` as framework-agnostic React 19 source.

## Design and composition

Build exactly what was requested. Reuse existing parts and preserve behavior. Omit speculative features and decoration. Keep labels and guidance that clarify a choice, consequence or recovery. Spend polish on typography, spacing, alignment, feedback and accessibility.

Read the [composition index](${SITE_URL}/composition.json) to choose parts. Match the task to a rule, then find a recipe by its parts. Use each component’s install list for registry names. Its dependencies are direct registry requirements and demoParts are the imports used across its demonstrations. Append a section ID to the page URL as a fragment. The Chat entry is a composition with several install names.

Read [the design guide](${SITE_URL}/DESIGN.md) for type, density, spacing and optical alignment. Install the agent skill with \`bunx skills add brijr/ui --skill brijr-ui\`. Inspect local components and the host theme before adding parts. Start with the object being edited or the values being compared. Give an edit a generous preview. Align comparisons on a common edge and move secondary details under their owner on small screens. Compose existing controls first. Build new kit parts in components/ui using the docs in node_modules/@ui-sdk/react/docs/.

[Full-width references](${SITE_URL}/screens) include working interactions, source and a Details view with design decisions. For each screen, compare decision.when and decision.boundary in composition.json. The decision.instead field points to a nearby alternative by name. Use decision.compose and decision.narrow to adapt the layout, then run decision.verify. Each component’s choices point to rule IDs. Its screens list names only direct uses.

In a project initialized with @brijr, use the screen recipe’s full command at the project root. It adds the React file and its dependencies. Where assets are listed, the same command uses curl and tar to put local sample media under public/brijr/<name> without overwriting existing images. Import the default export from the recipe’s module and mount it directly. Workspaces own a full viewport. Editorial pages use document scroll. Source links show the lab original with /lab/ paths. Replace the sample content and wire real persistence before shipping. Keep interface controls outside Prose. For mixed-width pages see the [layout study](${SITE_URL}/foundations#layout). Reading, wide media and full canvas span 6/8/12 columns from 1280px, 8/10/12 from 768px and the full width below.

${screens.map(({ name, title, profile, note, details }) => `- [${title}](${SITE_URL}/screens/${name}) (${profile}). ${decisions[name].when} ${note} [Source](${SITE_URL}/screens/${name}/source)\n${details.map(([label, text]) => `  - **${label}** — ${text}`).join("\n")}`).join("\n")}

## Choose a workflow

Start with the action that changes the work. The workflows in composition.json link these decisions to rules and screen recipes. Combine them by region. Keep the same state owner when columns collapse.

${workflows.map(({ task, layout, verify }) => `- **${task}** — ${layout} ${verify}`).join("\n")}

## Building a working example

Fetch https://ui.bridger.to/snippets/{name}.json for standalone TSX from a component page. Each record has a title, code and the parts to install with @brijr/. Start with Example. Change sample assets and destinations. For a toast mount OverlayHost once, and for next-themes use a ThemeProvider. Next image and link imports need Next.js. Markdown examples use react-markdown and remark-gfm.

- Use a Listbox for one preview controlled by arrow keys. Keep the row label and metadata readable on a selected background. Keep buttons outside options. Persist notes by ID. If the last result leaves, move focus to a surviving action. For a visible batch use Table and Checkbox. Derive totals, confirmation and committed IDs from the same selected visible rows. For a persistent cart follow the cart rule. Check cancellation, sorting, empty results and recovery at phone width.
- Give kit parts their built-in appearance. Put padding, gaps and type styles on plain layout elements. A multi-line list trigger can use Button variant="ghost" with a full-width inner span for the row layout. Use a grid inside SheetBody for spacing. Leave FieldDescription and table cell padding alone. Align a plain inner div with text-end tabular-nums. For a search icon use InputGroup with an addon. Keep illustration colors on theme tokens or currentColor. Use named Tailwind scales. For a queue try grid-cols-12 with 3/4/2/3 spans for name, people, status and action. On phones share the first row between name and action and move metadata underneath. Bracketed values such as sm:grid-cols-[1fr_auto] fail the installed lint config. Run it before handing off.
- For a side editor, set side on Sheet or Drawer. A SheetTrigger can render a Button. Put SheetTitle and SheetDescription in SheetHeader. Use SheetContent initialFocus="content" to avoid opening a phone keyboard immediately. SheetBody scrolls. A SheetClose rendering a Button can commit a synchronous change in onClick. Leave the triggering row mounted to restore focus. For async saves, control open and close only after success. Keep drafts keyed by record ID above the sheet.
- Checkbox passes true, false or "indeterminate". For boolean state use \`onCheckedChange={(value) => setDone(value === true)}\`. Preserve the mixed value for a parent.
- For two or three options that benefit from visible explanations use RadioGroup. Use Select for compact repeated choices. Wrap a named Input or Textarea in Field and use onValueChange for the string.
- Button tracks a Promise from onClick. A form submitting via Enter owns its pending state. Guard repeated submits, reset pending in finally, preserve a failed draft and use the same button throughout.
\`\`\`tsx
<Button type="submit" disabled={pending} focusableWhenDisabled data-pending={pending || undefined}>
  <span data-show="idle">Save</span>
  <span data-show="pending">Saving…</span>
</Button>
\`\`\`

## Quick start

Requirements: React 19+, \`@types/react\` 19.2.10+, Tailwind CSS v4, and an \`@/*\` import alias.

\`\`\`bash
# 1. Initialize tokens, dependencies, and the @brijr registry namespace
npx shadcn@latest init ${SITE_URL}

# 2. Add components by short name
npx shadcn@latest add @brijr/button @brijr/field @brijr/input @brijr/dialog
\`\`\`

\`init\` also installs the kit's lint rules in \`eslint.config.mjs\`. Run ESLint with the installed config after UI changes. Check that your lint script uses this config. For Vite with the config under src, point ESLint at src/eslint.config.mjs. If the app uses TypeScript 7 and parser 8.75, run ESLint and its config in a separate TypeScript 6 workspace. Keep the app compiler for builds. The kit rules also flag a missing UI SDK layer import at the top of the stylesheet and color overrides outside the theme.

**Required CSS step (manual):** Add \`@import "@ui-sdk/core/layer.css";\` as line 1 of your global stylesheet, above \`@import "tailwindcss";\`. It declares UI SDK's cascade layer first, so app utilities always override its behavior rules, and keeps closed content hidden before hydration:

\`\`\`css
@import "@ui-sdk/core/layer.css";

@import "tailwindcss";
\`\`\`

If \`init\` was skipped, register the namespace manually:

\`\`\`bash
npx shadcn@latest registry add @brijr=${SITE_URL}/r/{name}.json
\`\`\`

Inspect any component's exact source and props before using it:

\`\`\`bash
npx shadcn@latest view @brijr/dialog
# or fetch ${SITE_URL}/r/<name>.json
\`\`\`

Once installed, also read \`node_modules/@ui-sdk/react/docs/llms.txt\` for primitive behavior details.

Import components from \`@/components/ui\`, never from \`@ui-sdk/*\`. UI SDK's helper entries have no styled part and are imported directly: \`cropImage\` from \`@ui-sdk/react/image\` for ImageCropper, \`useAsyncOptions\` from \`@ui-sdk/react/async-options\`, \`useShortcut\` from \`@ui-sdk/react/shortcuts\`, \`createAgent\` from \`@ui-sdk/react/agent\`, and the \`date\`, \`color\`, \`number\`, \`history\`, \`observe\` and \`text-match\` entries.

## Tokens and visual rules

Use semantic tokens only. Never hardcode hex/Tailwind palette colors (like \`bg-neutral-100\` or \`text-gray-500\`), raw durations (\`duration-200\`), raw shadows (\`shadow-md\`), or \`transition-all\`.

Style pages with Tailwind classes and these tokens. Don't write CSS files or CSS modules, and don't redefine tokens on a page: a wrapper that sets its own \`--background\` or \`--card\` has no dark values, so dark mode breaks. To change the theme, edit the token values in \`:root\` and \`.dark\` in the global stylesheet, both together.

- **Surfaces:** \`bg-background\` (page), \`bg-card\` (discrete container), \`bg-popover\` (floating menus and popovers), \`bg-overlay\` (dialogs, sheets and drawers), \`bg-muted\` (recessed area), \`bg-secondary\`, \`bg-accent\`.
- **Paired lines:** Use the matching title and description parts in cards, dialogs, alert dialogs, sheets and drawers. For a custom pair, set type on the parent. Keep both lines at the same size, weight, tracking and line height. Use \`text-foreground\` for the main line and \`text-muted-foreground\` for the supporting line. Preserve reading order and check 4.5:1 on the actual background. [Copy the example](${SITE_URL}/foundations#typography).
- **Ink:** \`text-foreground\` (primary copy), \`text-muted-foreground\` (secondary/helper copy), \`text-primary\` / \`text-primary-foreground\`, \`text-destructive\`.
- **Status:** \`success\`, \`warning\`, \`info\`, \`destructive\` (\`text-success\`; tint with \`bg-success/10 text-success dark:bg-success/20\`). Never \`text-emerald-600\`, \`text-amber-500\` and the like. No \`-foreground\` pairs: don't put text on the solid color. Prefer \`Badge\`, \`Alert\` and \`toast\` variants.
- **Brand:** \`brand\` is the kit's accent, which checked controls, link underlines, selection and charts already use. It matches \`primary\` by default, and an app can set it to a color. Use it for a fill, a border or \`decoration-brand\`, not for text. \`brand-foreground\` is for an icon on a brand fill.
- **Chrome:** \`border-border\`, \`border-input\`, \`ring-ring\`; \`border-control\` / \`bg-control\` (3:1) for the edge of an unchecked checkbox, radio or switch. Focus uses \`focus-visible:ring-3 focus-visible:ring-ring/50\`.
- **Elevation:** \`shadow-(--elevation-control)\` (bordered controls), \`shadow-(--elevation-popup)\` (menus, popovers, tooltips, selects), \`shadow-(--elevation-overlay)\` (dialogs, sheets, drawers). Popups and overlays take **no** \`border\`: their elevation token draws the 1px edge and becomes a ring in dark mode.
- **Motion:** \`duration-(--duration-state)\`, \`duration-(--duration-popup)\`, \`duration-(--duration-popup-exit)\`, \`duration-(--duration-overlay)\`, \`duration-(--duration-overlay-exit)\`, \`duration-(--duration-layout)\`, paired with \`ease-(--easing-state)\`, \`ease-(--easing-enter)\`, \`ease-(--easing-move)\`. Name transitioned properties explicitly (e.g. \`transition-[opacity,transform]\`), never \`transition-all\`.
- **Typography & layout:** Inter Regular with \`tracking-ui\` on the body (−0.02em). Let each size set its own tracking for labels and metadata. Use 12/15 for details, 13/16 for extra-small buttons, 14/17 for UI text, 16/19 for sections, 18/21 for page titles and 16/24 for prose. Use \`tracking-tight\` (−0.035em) for titles and \`tracking-tighter\` (−0.05em) for large display type. Keep \`font-mono text-xs\` at normal spacing for code, IDs and commands. For application screens use \`text-lg tracking-tight\` for the page title and \`text-base\` for section titles; \`text-sm\` does body and muted copy. Everything is regular weight: build hierarchy from space, then color (\`text-foreground\` against \`text-muted-foreground\`). Size comes last, and bold is only for \`<strong>\` in prose.
- **Alignment & cards:** Use logical start alignment for empty states, cards, dialogs and alerts. Keep the built-in label alignment on buttons. Use \`Card\` only for discrete, repeatable surfaces; otherwise let spacing group content.

## Variants (closed sets: nothing else exists)

### Button

Variants: \`default\`, \`secondary\`, \`outline\`, \`ghost\`, \`destructive\`, \`link\`.
Sizes: \`default\` (36px), \`xs\` (28px), \`sm\` (32px), \`lg\` (40px), \`icon\`, \`icon-xs\`, \`icon-sm\`, \`icon-lg\`.

\`\`\`text
Is the action destructive or hard to undo?
 ├── Yes -> variant="destructive"
 └── No
      ├── Single primary CTA on the view? -> variant="default" (one per view)
      ├── Secondary bordered action? -> variant="outline"
      ├── Low-emphasis or toolbar action? -> variant="ghost" (or "secondary")
      └── Inline text navigation? -> variant="link"
\`\`\`

- Plain \`<Button>\` renders \`type="button"\`. Always pass \`type="submit"\` to submit a form.
- Async pending state: if \`onClick\` returns a Promise, the button enters \`data-pending\` automatically. For stable width, pass two leading spans: \`<span data-show="idle">Save</span><span data-show="pending">Saving…</span>\`.
- For navigation styled as a button, compose with \`render\`: \`<Button render={<a href="/settings" />}>Settings</Button>\`.

- [Density guides](${SITE_URL}/foundations#density) measure button heights. Use \`<CopyButton showStatus value={source}>Copy code</CopyButton>\` for confirmation without a width change.
- [Slider rulers](${SITE_URL}/lab/slider#ruler) use \`divisions\` for equal visual intervals and \`step\` for keyboard increments. Pass units through \`format\` for both the value label and screen readers.

### Badge

Variants: \`default\`, \`secondary\`, \`outline\`, \`ghost\`, \`link\`, \`destructive\`, \`success\`, \`warning\`, \`info\`. Wrap truncating text in a \`<span>\`. Icon-only badges need \`role="img"\` and \`aria-label\`.

### Alert

Variants: \`default\`, \`destructive\`, \`success\`, \`warning\`, \`info\`.

### Empty

Variants: \`default\`, \`outline\`, \`muted\`. Left-aligned.

### Spinner and SegmentedControl

Spinner sizes: \`sm\`, \`default\`, \`lg\`; pass \`aria-hidden\` beside text that already says it is loading. SegmentedControl sizes: \`sm\`, \`default\`.

### Command

Variants: \`default\` (in a dialog), \`outline\` (on the page).

### Toggle

Variants: \`default\`, \`outline\`. Sizes: \`default\`, \`sm\`, \`lg\`. A lone \`Toggle\` is not a form control: use \`Checkbox\` or \`Switch\` inside forms.

### Every other set

| Prop | Values |
| --- | --- |
| \`Card\` \`size\` | \`default\`, \`sm\` |
| \`Switch\` \`size\` | \`default\`, \`sm\` |
| \`SelectTrigger\`, \`ComboboxTrigger\` \`size\` | \`default\`, \`sm\` |
| \`DropdownMenuItem\`, \`ContextMenuItem\`, \`MenubarItem\` \`variant\` | \`default\`, \`destructive\` |
| \`ToggleGroup\`, \`ToggleGroupItem\` \`variant\`, \`size\` | the same as Toggle |
| \`InputGroupAddon\` \`align\` | \`inline-start\`, \`inline-end\`, \`block-start\`, \`block-end\` |
| \`Field\` \`orientation\` | \`vertical\`, \`horizontal\` |
| \`Sheet\`, \`Drawer\` \`side\` | \`top\`, \`right\`, \`bottom\`, \`left\` (Sheet defaults to \`right\`, Drawer to \`bottom\`) |
| \`Sidebar\` \`side\` | \`left\`, \`right\` (defaults to \`left\`; follows the page's direction) |
| \`Sidebar\` \`collapsible\` | \`offcanvas\`, \`icon\` |
| \`SidebarMenuButton\` \`size\` | \`default\`, \`sm\`, \`lg\` |
| \`Toolbar\` \`variant\` | \`default\`, \`outline\` |
| \`Toolbar\`, \`ToolbarButton\`, \`ToolbarLink\`, \`ToolbarInput\` \`size\` | \`default\`, \`sm\`, \`lg\` |
| \`AlertDialogAction\`, \`AlertDialogCancel\`, \`ColorPickerEyeDropper\`, \`CopyButton\`, \`DatePickerPreset\`, \`FileInputTrigger\`, \`ImageCropperFlip\`, \`ImageCropperRotate\`, \`InputGroupButton\`, \`MessageAction\`, \`PromptInputAttach\`, \`PromptInputSubmit\`, \`ToastAction\` \`variant\`, \`size\` | the same as Button |
| \`PaginationLink\` \`size\` | the same as Button |
| \`CarouselPrevious\`, \`CarouselNext\`, \`CarouselPlayToggle\` \`variant\`, \`size\` | the same as Button (default \`outline\`, \`icon-sm\`) |
| \`Carousel\`, \`Timeline\` \`orientation\` | \`horizontal\`, \`vertical\` (Carousel defaults to \`horizontal\`, Timeline to \`vertical\`) |
| \`TimelineMarker\` \`variant\` | \`default\`, \`success\`, \`warning\`, \`info\`, \`destructive\` |
| \`TokenInputToken\` \`variant\` | the same as Badge (defaults to \`secondary\`) |
| \`ChartTooltipContent\` \`indicator\` | \`dot\`, \`line\`, \`dashed\` |
| \`ColorPickerSwatch\` \`size\` | \`default\`, \`sm\` |

## Critical differences from Radix / stock shadcn

This kit is built on **UI SDK**, not Radix. Do not write Radix patterns.

| Mistake (Radix / stock shadcn) | Correct (\`brijr/ui\`) |
| --- | --- |
| \`<DialogTrigger asChild><Button>Open</Button></DialogTrigger>\` | \`<DialogTrigger render={<Button />}>Open</DialogTrigger>\` |
| \`<Sheet><SheetContent side="left">\` | \`<Sheet side="left"><SheetContent>\` |
| \`<TooltipProvider>\`, \`<DialogPortal>\`, \`<PopoverAnchor>\` | Remove them: popups render in the browser top layer |
| \`<Button>Save</Button>\` inside \`<form>\` | \`<Button type="submit">Save</Button>\` |
| \`<Tabs>\` without \`defaultValue\` in SSR | \`<Tabs defaultValue="general">\` (prevents hydration mismatch) |
| \`<Calendar>\` or \`<DatePicker>\` in a Next.js app with \`cacheComponents\` | Wrap it in \`<Suspense>\`: it reads today's date while rendering, which fails the prerender. Pass \`today\` only to pin a fixed date |
| \`<Accordion type="single">\` or \`type="multiple"\` | Single by default; add \`multiple\`. Values are always arrays |
| \`<DropdownMenuItem destructive>\` | \`<DropdownMenuItem variant="destructive">\` |
| sonner \`<Toaster />\` | \`<OverlayHost />\` once near the root; \`toast()\` from \`@/components/ui/toast\`, \`confirm()\` from \`@/components/ui/overlay-host\` |
| \`<CommandDialog>\` | \`<Dialog><CommandDialogContent><Command>\`; open with \`<DialogTrigger shortcut="mod+k">\` |
| \`Popover\` + \`Command\` as a combobox | \`Combobox\`; spread \`useComboboxPopup()\` for a button with search in its popup |
| \`<Calendar selected={date} onSelect>\` | \`<Calendar value="2026-10-16" onValueChange>\` with ISO strings; \`mode\` is \`single\`, \`multiple\` or \`range\` |
| \`<ResizablePanelGroup>\`, \`withHandle\` | \`<Resizable>\`, \`<ResizableHandle aria-label="…"><ResizableGrip /></ResizableHandle>\` |
| \`<Drawer direction="right">\` | \`<Drawer side="right">\` |
| \`<SelectLabel>\` for the field label | \`<SelectLabel>\` is the group heading; \`<SelectFieldLabel>\` labels the select |

- **Anchored popup placement** (\`side\`, \`align\`, \`sideOffset\`) go directly on \`*Content\`. Sheet and Drawer take \`side\` on the root.
- **Hover delays:** \`Tooltip\` opens after 500ms (\`delay\`); \`NavigationMenu\` opens after 200ms and closes after 150ms (\`delay\`, \`closeDelay\`).
- **Tall content:** put it in \`DialogBody\`, \`AlertDialogBody\`, \`SheetBody\` or \`DrawerBody\`; the header and footer stay put.
- **Long lists:** over about 200 options, pass \`items\` and render only the visible rows from the list's \`state.items\` (UI SDK's Virtualized examples). Inside \`ScrollArea\`, \`viewportRef\` is the scroller.
- **State styling** uses data attributes: \`data-open:\`, \`data-checked:\`, \`data-pressed:\`, \`data-disabled:\`, \`data-starting-style:\`, \`data-ending-style:\`.
- **Server Components:** Every component renders from a Server Component. Add \`"use client"\` only in files that hold state or pass event handlers.
- **Forms:** Wrap controls in \`Field\` (\`FieldLabel\`, \`FieldDescription\`, \`FieldError\`). It wires labels, descriptions, errors, and invalid state automatically for \`Input\`, \`InputGroup\`, \`Textarea\`, \`Select\`, \`Combobox\`, \`Checkbox\`, \`Switch\`, \`RadioGroup\`, \`SegmentedControl\`, \`ToggleGroup\`, \`Slider\`, \`InputOTP\`, \`NumberInput\`, \`PasswordInput\`, \`FileInput\`, and \`DatePicker\`. Use \`orientation="horizontal"\` for checkbox/switch/radio rows, and \`FieldSet\` + \`FieldLegend\` for groups.
- **Replacing built-in parts:** Wrappers expose slot props that accept a replacement element or \`null\` so parts never double-render:
  - \`DialogContent\`, \`AlertDialogContent\`, \`SheetContent\`, \`DrawerContent\`: \`overlay\`, \`grip\` (Drawer)
  - The close button is a boolean, \`showCloseButton\`: on for \`DialogContent\` and \`SheetContent\`, off for \`DrawerContent\` and \`CommandDialogContent\`. \`closeLabel\` names it.
  - \`Progress\`: \`track\`
  - \`TabsList\`, \`SegmentedControl\`: \`indicator\`
  - \`ComboboxInput\`: \`clear\`, \`trigger\`; \`ComboboxChip\`: \`remove\`
  - \`Conversation\`: \`scrollbar\`, \`scrollButton\`
  - \`CommandInput\`, \`ComboboxSearch\`: \`icon\`; \`NumberInputScrubArea\`: \`cursor\`
  - \`ScrollArea\`: \`scrollbar\`, \`viewportRef\`, \`onScroll\`
  - \`NavigationMenu\`: \`viewport\` (\`false\` or \`null\` for one popup per item)
  - \`AccordionTrigger\`: \`header\` (defaults to \`h3\`)
- **Generic value roots:** \`Tabs<T>\`, \`Accordion<T>\`, \`RadioGroup<T>\`, \`ToggleGroup<T>\`, \`CheckboxGroup<T>\`, \`SegmentedControl<T>\`, \`Select<T>\`, \`Combobox<T>\`, \`Calendar<T>\`, \`DatePicker<T>\`, \`Slider<T>\` and \`NavigationMenu<T>\` are generic (Calendar and DatePicker in their mode, the rest in their value).

## Examples

Working pieces to copy, with source, at ${SITE_URL}/examples: ${exampleList}.

## AI chat

Use \`Conversation\`, \`Message\`, \`Markdown\`, \`CodeBlock\` and \`PromptInput\`; full example at ${SITE_URL}/lab/chat. They take plain text and a \`status\`, and depend on no AI library.

- \`<Conversation>\` needs a height (a flex column). It sticks to the newest message by itself: no scroll effects of your own.
- \`<Message from="user" | "assistant" status="pending" | "streaming" | "done" | "error">\`. It announces each finished reply once: add no \`aria-live\`.
- Parts: \`MessageContent\`, \`MessagePending\`, \`MessageError\`, \`MessageActions\` (\`showOnHover\`), \`MessageAction\` (needs \`aria-label\`), \`MessageBranches\` (\`value\`, \`count\`, \`onValueChange\`), \`MessageAttachments\`.
- \`<Markdown streaming>\` styles a parser's output. Pass \`markdownComponents\` to the parser. Memoize the parser by its text, or every token parses every reply again. Never render unsanitized model HTML.
- \`<PromptInput status onSubmit={({ text, files }) => …} onStop history attachments>\`. Statuses: \`ready\`, \`submitted\`, \`streaming\`, \`error\`. Enter, Shift+Enter and input methods are handled.
- \`<CopyButton value={text} />\` for copying; \`CodeBlock\` has its own. Keep it plain: no sparkle icons, gradients or glows; user turns are left-aligned too.

## Available components (${items.length})

Catalog JSON: ${SITE_URL}/r/registry.json

${catalog}
`

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, must-revalidate",
      // The home page also answers with this text, by Accept and User-Agent.
      Vary: "Accept, User-Agent",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
