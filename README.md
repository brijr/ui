# brijr/ui

A [shadcn](https://ui.shadcn.com/docs/registry) component registry built on [UI SDK](https://ui-sdk.dev). UI SDK (`@ui-sdk/react`) supplies the behavior: keyboard, focus, ARIA, popups. This kit supplies the styles. Components are copied into your app as source, not installed as a package.

It works in any React 19 app (19.0 or newer) with Tailwind CSS v4. Nothing under `components/ui` imports a framework, and the kit is tested in both a Vite app and Next.js (Client and Server Components).

This app is the playground and the registry server.

## Use in an app

Requirements: React 19, `@types/react` 19.2.10 or newer, Tailwind CSS v4, and an `@/*` import alias.

### 1. Set up the base

The base item writes `components.json` (including the `@brijr` registry namespace), installs the dependencies (`@ui-sdk/react`, `@ui-sdk/core`, `cn`, and friends), and adds the design tokens to your CSS. It also replaces `eslint.config.mjs` with the kit's lint rules (it keeps Next.js's rules when `eslint-config-next` is installed), so ESLint flags restyled kit parts, off-scale values, raw colors, and anything used in place of a kit component: a native element, a hand-written ARIA widget such as `role="listbox"`, a direct `@ui-sdk` import, or another library the kit covers, such as embla or react-day-picker. It also checks the global stylesheet: the UI SDK layer import comes first, and no other CSS redefines a theme color or uses a raw color, either of which breaks dark mode. Merge it by hand if you keep a custom ESLint config.

```bash
npx shadcn@latest init https://ui.bridger.to

# or directly from GitHub
npx shadcn@latest init brijr/ui/base
```

### 2. Add components

```bash
npx shadcn@latest add @brijr/button @brijr/dialog

# or by URL / GitHub
npx shadcn@latest add https://ui.bridger.to/r/button.json
npx shadcn@latest add brijr/ui/button brijr/ui/dialog
```

Components that build on other components (alert dialog, command, date picker) pull those in from the same source.

### 3. Import the UI SDK layer

UI SDK keeps its behavior rules in a cascade layer named `ui-sdk`. Put this on the first line of your global stylesheet, above `@import "tailwindcss"`. It declares the layer first, so your own styles always win over it, and keeps closed content hidden before the page hydrates:

```css
@import "@ui-sdk/core/layer.css";
```

### Install a screen

After setup, open [Screens](https://ui.bridger.to/screens), choose a reference and open **Code**. Copy **Install screen** and run it from the project root. For example, to install the invoice table in a project configured with `@brijr`:

```bash
npx shadcn@latest add @brijr/screen-records
```

```tsx
import Records from "@/components/screens/records"

export default function Page() {
  return <Records />
}
```

Each `@brijr/screen-<name>` block installs an editable component and its dependencies through the HTTP registry. It leaves your routes alone. Eight screens use sample artwork. Their full command includes a second step with curl and tar to extract original media under `public/brijr/<name>`. Keep existing images on subsequent installs by running only the shadcn step. To use your own media, replace the paths instead. Archives contain images only. The installed kit landing page links back to the public docs.

Workspaces fill the viewport. When embedding one in an existing shell, give its outer container the available height and keep panel scrolling inside. Editorial pages use document scroll. The examples use local state and sample data. Wire up storage and application actions before using them in production.

### Check a composition

Run ESLint on the page and the global stylesheet. For a Vite app where the installer placed the config under `src`, run `npx eslint --config src/eslint.config.mjs src/App.tsx src/index.css` from the project root. A starter's lint script may run another tool.

Check the TypeScript versions supported by the installed `@typescript-eslint/parser`. In a TypeScript 7 app with parser 8.75, run ESLint and its config in a separate tooling workspace with TypeScript 6. Keep the app's own compiler for its build.

### For agents

Read [DESIGN.md](./DESIGN.md) for typography, spacing, alignment, density and interaction standards. The lab and new installs use Inter Regular. UI text is 14/17, section headings are 16/19 and titles are 18/21. The [type specimen](http://localhost:3000/foundations#typography) includes copyable classes. Existing Manrope installs can keep using `font-manrope`.

The [ten reference screens](./components/lab/screens) run at [/screens](http://localhost:3000/screens) during development. Open **Details** to see why the layout works and which interaction to test. Use **Code** for the install command, import and original lab source. On desktop, choose a screenshot with the arrow keys. On phones, tap any preview to open it. The issue tracker and invoice table also show their empty, loading and error states. The lab menu lists pages, screens and the sections on the current page. Copy its file directly from the gallery or fetch plain TSX at `/screens/<name>/source`. The [layout study](http://localhost:3000/foundations#layout) shows how reading, media and canvas widths change across breakpoints. Preview edits, generated briefs and downloads run locally. Replace the sample data and any `/lab/art/` paths when copying. Use same-origin images for both editors so the canvas can export a JPEG.

The [photo library](http://localhost:3000/screens/photos) keeps imports and edits in memory. Export before reloading. The [issue tracker](http://localhost:3000/screens/issues) produces a brief or JSON for handoff. Assignment stays local. The [kit landing page](http://localhost:3000/screens/kit) pairs each control with its install command. The [Relay docs](http://localhost:3000/screens/docs) include a downloadable TypeScript example and a deterministic playground that runs without a model.

Install the [brijr-ui skill](./skills/brijr-ui/SKILL.md) from this checkout with the skills CLI. Choose the agents and scope in the installer.

```bash
bunx skills add . --skill brijr-ui
```

From another project, use `bunx skills add brijr/ui --skill brijr-ui` once the skill is on the default branch. The skill guides an agent through local conventions, component selection, composition, extension and visual checks. It does not install UI dependencies.

Point an agent at [https://ui.bridger.to/llms.txt](https://ui.bridger.to/llms.txt) (also served at `https://ui.bridger.to` when requested with `Accept: text/markdown` or `Accept: text/plain`). It covers install commands, tokens, closed variant sets, Radix-to-UI-SDK differences, and the live component catalog.

Use [composition.json](https://ui.bridger.to/composition.json) to choose parts for a task. In `recipes`, filter by `kind: "screen"`. Compare `decision.when` to the task, then check `boundary` and the alternative named in `instead`. Read `compose` and `narrow`, run the full `command` and import the default export from `module`. Try `check` against the reference, then run `decision.verify` against the adaptation. Component `choices` link to rule IDs and `screens` lists direct uses.

Start with the matching rule’s `when`, `do` and `avoid`. Find a recipe whose `parts` include the chosen controls and open its `source`. Each component lists the items to `install`, direct registry `dependencies`, imports in the showcase (`demoParts`) and page section IDs. Chat is a composition, so use its install list directly.

The code icon on each component page opens a picker with the lead example, state comparisons and individual patterns. Copy the installation command and standalone TSX separately. The same data is available at each component’s `snippets` URL, such as [Sheet](https://ui.bridger.to/snippets/sheet.json). The command assumes an initialized kit. Examples using Next.js, theme providers, Markdown or sample art include setup notes.

[Agent evaluation](AGENT-EVAL.md) records two independent product briefs, the checks and which decisions the agents had to guess.

### Namespace (manual setup)

If you skipped `init`, add the registry to `components.json` manually:

```bash
npx shadcn@latest registry add @brijr=https://ui.bridger.to/r/{name}.json
npx shadcn@latest add @brijr/button
```

Locally, point it at the dev server: `@brijr=http://localhost:3000/r/{name}.json`.

## Using the components

Parts follow UI SDK's API, so [its docs](https://ui-sdk.dev/docs) apply. The ones that come up most:

- **Compose with `render`.** A trigger renders a plain button. To make it one of the kit's buttons: `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
- **State is in data attributes.** Style with `data-open:`, `data-checked:`, `data-disabled:`, `data-[selected]:`, and animate with `data-starting-style:` and `data-ending-style:`.
- **Popups use the browser's top layer.** There is no Portal or Positioner. Placement props (`side`, `align`, `sideOffset`) go on the content part.
- **Server Components.** Every component renders from a Server Component. Your own file needs `"use client"` only when it passes callbacks or holds state.
- **Sheet** sets its edge on the root: `<Sheet side="left">`.
- **Dialog, AlertDialog, Sheet and Drawer** each have a Body part (`DialogBody`, `SheetBody` and so on). It scrolls when the content is too tall, and the header and footer stay put. While it scrolls with nothing focusable in it, it takes a tab stop named by the dialog's title, so the keyboard can scroll it. Sheet and Drawer also have an Outlet (`SheetOutlet`, `DrawerOutlet`) that follows the panel as it opens and drags.
- **Tooltip** opens after 500ms, or at once when another tooltip was just open. Set `delay` on `Tooltip` to change it.
- **NavigationMenu** opens on hover after 200ms and closes after 150ms. Set `delay` and `closeDelay` to change them.
- **Pagination** tracks the current page and renders the standard links when `PaginationContent` has no children: `<Pagination pageCount={10}><PaginationContent /></Pagination>`. Pass children to lay it out yourself.
- **Tabs** need `defaultValue` when server rendered. Without it UI SDK selects the first tab but the server renders no panel, and hydration fails in production builds.
- **AlertDialogAction** and **AlertDialogCancel** take the button's `variant` and `size`: `<AlertDialogAction variant="destructive">`.
- **Badge** truncates a long label when the text is wrapped in a `<span>`. An icon-only badge needs `role="img"` with its `aria-label`.
- **Toast.** Mount `<OverlayHost />` once near the root, then call `toast()`, `toast.success()`, `toast.error()` or `toast.promise()` from anywhere. `toast` comes from `@/components/ui/toast`. `await confirm({ title, variant: "destructive" })`, from `@/components/ui/overlay-host`, asks a question and resolves `true` or `false`. For toasts alone, mount `<ToastRegion />` instead.
- **Combobox** has two shapes. `ComboboxInput` is a field you type in. For a button that opens a list with a search box, spread `useComboboxPopup()` onto `Combobox`, `ComboboxTrigger` and `ComboboxContent`, and put `ComboboxSearch` in the popup. Add `multiple` and `ComboboxChips` for many values.
- **Command** goes in a dialog as `<Dialog><CommandDialogContent><Command>…`, and `<DialogTrigger shortcut="mod+k">` opens it. On the page, use `<Command variant="outline">`.
- **Calendar** and **DatePicker** values are ISO date strings (`"2026-10-16"`), typed by `mode`: a string, an array, or a pair for a range. Empty, they render their default parts. Every month shows six weeks, so paging doesn't change their height; `fixedWeeks={false}` fits each month instead. In a Next.js app with `cacheComponents` (the default in new apps), wrap them in `<Suspense>`: they read today's date while rendering, and the prerender fails without it.
- **Drawer** is the bottom sheet you swipe away; **Sheet** is the side panel with a close button. Drawer takes `side` and `snapPoints` on the root.
- **Spinner** is an image named "Loading", not a live region. Beside text that already says so, pass `aria-hidden`.
- **AutoHeight** keeps the next section moving smoothly when rows or lines change. Keep the wrapper mounted around the changing content, including its last gap. Use the built-in motion for file lists and field errors.
- **Resizable** fills its parent, so give the parent a height. Name each `ResizableHandle` with `aria-label`.
- **ScrollArea** passes `role`, `aria-label` and `aria-labelledby` to the scrolling viewport, which is the keyboard stop.
- **Long lists.** Over about 200 options, pass `items` and render only the visible rows from the list's `state.items`, as UI SDK's Virtualized examples do. Inside a `ScrollArea`, `viewportRef` is the scroller.
- **Touch.** On touch screens, controls keep their size but take a 44px hit area (a horizontal tab list grows to 44px), and menu and select rows grow to 44px.

### Replacing built-in parts

Some wrappers render a part for you. Each takes a slot prop so you can restyle or drop that part without getting two of them. Pass an element to replace it, or `null` to leave it out.

| Component | Prop | Default |
| --- | --- | --- |
| `DialogContent`, `AlertDialogContent`, `SheetContent`, `DrawerContent` | `overlay` | the backdrop |
| `Progress` | `track` | `<ProgressTrack />`, which renders `<ProgressIndicator />` unless you give it children |
| `DrawerContent` | `grip` | `<DrawerGrip />`. With `snapPoints`, pass `<DrawerHandle aria-label="Resize" />` |
| `TabsList` | `indicator` | `<TabsIndicator />` |
| `SegmentedControl` | `indicator` | `<SegmentedControlIndicator />` |
| `ComboboxInput` | `clear`, `trigger` | no clear button, `<ComboboxInputTrigger />` |
| `ComboboxChip` | `remove` | `<ComboboxChipRemove />` |
| `CommandInput`, `ComboboxSearch` | `icon` | a search icon |
| `Conversation` | `scrollbar`, `scrollButton` | `<ScrollBar />`, `<ConversationScrollButton />` |
| `NumberInputScrubArea` | `cursor` | `<NumberInputScrubAreaCursor />` |
| `ScrollArea` | `scrollbar` | a vertical `<ScrollBar />` |
| `NavigationMenu` | `viewport` | the shared viewport (`false` or `null` for one popup per item) |
| `AccordionTrigger` | `header` | an `h3` (`header={<h4 />}` changes the level) |

The close button of `DialogContent`, `SheetContent`, `DrawerContent` and `CommandDialogContent` is a boolean, `showCloseButton`: on for Dialog and Sheet, off for Drawer and CommandDialogContent. `closeLabel` is its accessible name, `"Close"` by default.

`ScrollArea` also takes `viewportRef`, and its `onScroll` fires from the scrolling viewport. Card, Alert and Table parts and the dialog and sheet headers and footers accept `render`, so `<CardTitle render={<h2 />}>` works. Roots that hold a value (`Tabs`, `Accordion`, `RadioGroup`, `SegmentedControl`, `ToggleGroup`, `CheckboxGroup`, `Select`, `Combobox`, `Calendar`, `DatePicker`) are generic: `<RadioGroup<Plan> value={plan} onValueChange={(next) => next && setPlan(next)}>`. The change handler receives `Plan | null`, as UI SDK passes it.

### Forms

Wrap a control in a `Field` and the label, help text, error and invalid state are wired for you:

```tsx
<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>We only use it to sign you in.</FieldDescription>
  <FieldError />
</Field>
```

- **Every control joins a Field**: input, textarea, input group, select, combobox, checkbox, switch, radio group, segmented control, toggle group, slider, OTP, and the number, password, file and date inputs. Use `orientation="horizontal"` to put a checkbox, switch or radio beside its label, and `FieldSet` with `FieldLegend` for a group.
- **A failed native submit shows the invalid look** and focuses the first invalid control. Without a Field, inputs and textareas show it once someone leaves the field.
- **A plain `<Button>` does not submit.** It renders `type="button"`. Use `<Button type="submit">`.
- **Pending.** A Button whose `onClick` returns a Promise is pending until it settles: it dims (a destructive one does not, to stay readable) and ignores further presses. To swap the label without the width changing, make these the button's first two children: `<span data-show="idle">Save</span><span data-show="pending">Saving…</span>`.
- **ToggleGroup submits when it or its Field has a `name`**, one value per pressed item, and resets with the form. A lone `Toggle` is not a form control; use `Checkbox` or `Switch`.
- **Slider** has no native invalid state. Mark it with `<Field invalid>`.
- **Select** moves focus into its list when it opens, so validate it when it closes (`onOpenChange`), not on blur.

### Coming from shadcn

| In shadcn | Here |
| --- | --- |
| `asChild` | `render={<Button />}` |
| `SelectLabel` inside a group | the same. The label for the whole select is `SelectFieldLabel` |
| `type="single"` / `type="multiple"` on Accordion and ToggleGroup | single by default; add `multiple`. Values are arrays |
| `<SheetContent side="left">` | `<Sheet side="left">` |
| `TooltipProvider`, `*Portal`, `PopoverAnchor` | not needed; popups use the top layer |
| `variant="destructive"` or `destructive` on a menu item | `variant="destructive"` only |
| `<Button>` inside a form submits | add `type="submit"` |
| sonner's `<Toaster />` | `<OverlayHost />`, or `<ToastRegion />`. `toast()` comes from `@/components/ui/toast` |
| `<CommandDialog>` | `<Dialog><CommandDialogContent><Command>` |
| `Popover` + `Command` combobox | `Combobox` with `useComboboxPopup()` |
| `Calendar` `selected` / `onSelect` with `Date` | `value` / `onValueChange` with ISO strings |
| `ResizablePanelGroup`, `withHandle` | `Resizable`, `<ResizableHandle><ResizableGrip /></ResizableHandle>` |
| `<Drawer direction="right">` | `<Drawer side="right">` |
| `className` on `AccordionContent` | the same: it styles the inner padded element |

## Style here

The home page is the style lab. Tokens are in `app/globals.css`. Primitives are in `components/ui`. Change a variable or a component, refresh, then ship it through the registry.

Small working pieces built from the kit, like a plan picker or a filtered list, are at `/examples`, each with its code to copy. `/lab/chat` is a whole chat screen. Every component also has its own page at `/lab/<name>` showing each variant, size, state and side. On popup pages, **Pin open** in the header (or `#pin` on the URL) holds the popups open so you can inspect them. Demos live in `components/lab/demos`, one file per component. The list down the left side stays put on every page, and the arrows in each page header step to the previous and next component.

### AI components

`Conversation`, `Message`, `Markdown`, `CodeBlock` and `PromptInput` make a chat. They depend on no AI library: pass them text and a status. `/lab/chat` is a whole screen built from them.

```tsx
const Reply = React.memo(({ text }: { text: string }) => (
  <ReactMarkdown components={markdownComponents}>{text}</ReactMarkdown>
))

<Conversation>
  <ConversationContent>
    {messages.map((message) => (
      <Message key={message.id} from={message.role} status={message.status}>
        {message.status === "pending" ? (
          <MessagePending />
        ) : (
          <MessageContent>
            <Markdown streaming={message.status === "streaming"}>
              <Reply text={message.text} />
            </Markdown>
          </MessageContent>
        )}
      </Message>
    ))}
  </ConversationContent>
</Conversation>
<PromptInput status={status} onSubmit={({ text }) => send(text)} onStop={stop} />
```

- **Conversation** needs a height: put it in a flex column, or give it one. It follows the newest message until someone scrolls up. `createConversationController()` scrolls it from code, like after sending.
- **Message** announces a reply once, when its `status` becomes `done`. Nothing is announced while it streams. `announcement` replaces the text, or turns it off with `null`.
- **Markdown** only styles. Bring a parser, such as react-markdown, and pass it `markdownComponents` for fences, tables and links. Model output isn't trusted: if your parser lets HTML through, sanitize it, and limit where images can load from, because an image address can carry data out.
- **Memoize the parser** by its text, as `Reply` does, or every token parses every reply again.
- **CodeBlock** doesn't highlight. Pass your highlighter's output to `CodeBlockContent`.
- **PromptInput** sends on Enter and adds a line on Shift+Enter; on a touch keyboard, Enter adds a line. `onStop` turns the send button into a stop button while `status` is `submitted` or `streaming`. It clears when it sends; return a Promise that resolves to `false`, or rejects, and the text comes back. `history` brings earlier prompts back with ArrowUp, and `attachments` takes files.

### Status colors

`brand` is the kit's accent: checked checkboxes, radios and switches fill with it, and links, text selection, the caret and charts use it. It matches `primary` by default. To give your app a color, set `--brand` (and `--brand-foreground`, the icon color on it) in your stylesheet; keep it at 3:1 on the page, and use it for fills, borders and underlines (`decoration-brand`) rather than text.

`success`, `warning`, `info` and `destructive` are tokens, each with a light and a dark value that passes 4.5:1 as text on the page, on a card, and on its own tint. Use them instead of palette colors: `text-success`, and `bg-success/10 text-success dark:bg-success/20` for a tint. Badge and Alert take them as a `variant`, and toasts as `toast.success()` and friends (`toast.error()` is destructive). They have no `-foreground` pair; don't put text on the solid color.

### Contrast

`control` is the edge of an unchecked checkbox, radio or switch (`border-control`, `bg-control`). It is darker than `border` and `input`, at 3:1, because that edge is all there is to see. Keep it there if you change it.

The base also ships two sets of rules for people who ask for more contrast. Under `prefers-contrast: more`, edges, muted text and the menu highlight get stronger. Under `forced-colors: active`, focus, popup edges and selected states are drawn with system colors, since shadows and backgrounds are removed there.

### Motion and elevation tokens

Components read their timing and shadows from variables in `app/globals.css`, so a polish pass tunes a few values instead of editing every file. The registry's base item ships the same variables.

| Token | Used for |
| --- | --- |
| `--duration-state`, `--easing-state` | Hover, press and checked changes: 150ms on a soft ease-out. Every bare `transition-*` utility uses these by default. |
| `--duration-popup`, `--duration-popup-exit` | Menus, popovers, tooltips, selects: 150ms in, 120ms out. A menu or list opened from the keyboard skips it. |
| `--duration-overlay`, `--duration-overlay-exit` | Dialogs, alert dialogs, toasts and their backdrops: 200ms in, 150ms out |
| `--duration-layout`, `--duration-layout-exit` | Things already on screen that resize or travel: accordion panels, the tabs indicator. 200ms in. A panel closes faster, in 150ms. A panel taller than 1000px takes longer so it glides instead of jumping: `duration-panel-(--accordion-panel-height)` adds 1ms per 5px, up to 400ms, and `duration-panel-exit-(…)` takes three quarters of that. |
| `--duration-loop` | One cycle of an indeterminate loader, like the progress sweep, at constant speed. 1500ms. |
| `--duration-focus` | A focus ring fading in: 250ms on the state ease-out (150ms under reduced motion). It animates `--ring`, which is registered as a color, from the field border's color, so the ring, the focused border and the box around a focused field all fade together. |
| `--duration-stream` | Text arriving in a streamed reply. Each new block, row and word fades in over 300ms (150ms under reduced motion) through `animate-stream-in`, while what is already on screen stays put. |
| `--easing-enter` | Anything entering or leaving. Exits use it too, made quieter by their shorter duration. |
| `--easing-move` | Anything moving or resizing in place, like the tabs indicator, a switch thumb or an accordion or collapsible panel's height: a strong ease-in-out |
| `--elevation-control` | Bordered controls resting on the page |
| `--elevation-primary` | The solid button: a lit top edge over a soft, layered shadow |
| `--gradient-primary` | The solid button's face: a fine dithering grain over a light-to-dark sweep. Set it to `none` for a flat fill. |
| `--elevation-thumb` | The knob of a switch |
| `--elevation-card` | Cards. Its 1px ring is `--card-edge`, which also draws the line above a card's footer. The footer fills with `--card-footer`, a step lighter than `muted`. |
| `--elevation-popup` | Menus, popovers, tooltips |
| `--elevation-overlay` | Dialogs, alert dialogs, sheets and drawers |

In a component, reference them with Tailwind's variable shorthand: `shadow-(--elevation-popup)`, `duration-(--duration-popup)`, `ease-(--easing-enter)`. Callers can still override them with ordinary utilities such as `shadow-none`.

Drawers and sheets take no motion token: UI SDK moves them on a spring, so a drag hands its speed to the release.

Surfaces rise in four steps: the page (`background`), then cards and the faces of raised controls such as the tabs indicator, a switch thumb or an outline button (`card`), then popups (`popover`), then dialogs, sheets and drawers (`overlay`). In light mode the page sits just below white so cards lift off it, and every raised surface is white. In dark mode each step is a little lighter than the one below. Put a raised face on `bg-card`, not `bg-background`, or it sinks into the page.

Cards, popups and overlays draw their edge as a 1px ring inside the elevation token, so they take no `border`. In dark mode, where drop shadows barely show, each level adds a white ring and a faint lit top edge. Under `prefers-reduced-motion`, movement stops but feedback stays: components put `scale`, `translate` and `rotate` behind `motion-safe:`, so popups and overlays still fade and colors still change, and `--duration-layout` drops to `0ms`.

```bash
bun run dev
```

- Style lab: [http://localhost:3000](http://localhost:3000)
- Catalog: [http://localhost:3000/r/registry.json](http://localhost:3000/r/registry.json)
- Item: [http://localhost:3000/r/button.json](http://localhost:3000/r/button.json)

```bash
bunx shadcn@latest list http://localhost:3000/r/registry.json
bunx shadcn@latest view http://localhost:3000/r/button.json
```

```bash
bun run registry:build      # write static JSON to public/r
bun run registry:validate   # validate registry.json against the schema
```

## Check the lab

Run `bunx playwright install chromium` once, then `bun run test:ui`. The suite builds the production app and starts it on port 3220. Set `TEST_BASE_URL` to test an already running build.

The suite follows the lab and screen catalogs. It checks desktop light and narrow dark layouts, Inter, first-line alignment, touch targets, keyboard focus, copy failure and recovery, and reduced motion. The macOS Chromium run also compares button and toggle pixels. Inspect the actual and diff images in `test-results/` before accepting an intentional change with `bun run test:ui --grep specimens --update-snapshots`. Review the changed PNGs with the component diff.

Run `bun run snippets` after editing a demo while the development server is running. The dev and build scripts generate the files on startup. Keep section and pattern titles static and unique within a page. The generator follows TypeScript references, includes local helpers and removes the lab’s inspection controls.

Run `bun run test:visual` for the full showcase pixel comparison. The macOS Chromium baselines cover every default page from Example through its last section in light and dark at 375px with touch and 1280px with a mouse. Chat fills the window, so its capture is the whole page. Reduced motion keeps the comparisons stable. The crop excludes the site shell, and the test hides Chromium’s native video controls. The states suite adds an open menu, select and dialog, a focused error, a pressed toggle and a mid-resize frame. The resize test seeks the active animation to its midpoint without triggering a second motion on the button. On macOS 15, text rasterization differs for Scroll Area at both widths and for desktop Listbox and Markdown. Their eight `-macos15.png` references keep the same four-pixel limit. Review both sets when those pages change.

Inspect diffs in `test-results/` before updating baselines. Use `bun run test:visual --update-snapshots=changed` for intentional edits or `--update-snapshots=missing` for new pages. Review the PNG changes in `visual/baseline/`, then repeat the comparison without the update flag. Both suites honor `TEST_BASE_URL`.

The Kit checks workflow runs on pull requests and can be dispatched manually. It uses macOS Chromium and retains image diffs and traces on failure. To repeat locally, run `bun run build` and `bun run start --hostname 127.0.0.1 --port 3262`. In a second shell set `export TEST_BASE_URL=http://127.0.0.1:3262`.

- `bun run test:zoom` applies real 200% tab zoom to a temporary Chromium profile and checks all lab pages.
- `bun run test:ui tests/reliability.spec.ts` exercises long multilingual labels, empty and large values, keyboard focus, forced colors, announcement timing, clipboard recovery and automated WCAG checks on default main content. Test with a screen reader separately.
- `bun run test:ui tests/forms.spec.ts` puts every form control in a Field on `/harness/forms` and checks submission under its name, reset, labels, errors, disabled, read-only and required. A production build serves that page only to requests with the `x-harness: forms` header, so its password field stays off public pages. One expected failure tracks the UI SDK bug where a controlled OTP or file input loses its value on reset. Delete it when the SDK fixes that.
- `bun run test:ui tests/keyboard.spec.ts tests/a11y-states.spec.ts` tabs through every lab page with its patterns open, checking that the ring shows and isn't clipped. It opens every popup from the keyboard and checks Escape and focus return, and runs the WCAG checks on open, invalid and expanded states.
- `bun run test:ui tests/forced-colors.spec.ts tests/touch.spec.ts tests/rtl.spec.ts` checks every lab page in light and dark forced colors, every tap target at 390px with touch (44px, no overlap, 16px text fields) and every page in right-to-left.
- `bun run test:agents --replay test-results/agents` runs the release check with reviewed fixtures. Use a new output directory each time. Set `TEST_BASE_URL` to a production build to check an unpublished change.
- `bun run test:agents <input> <new-output>` checks five independent applications in a clean registry host. See [the benchmark](AGENT-EVAL.md) for briefs, first attempts, replay and comparison.
- `bun run test:install` creates temporary Next.js and Vite projects, installs the ten screens and their media, checks both viewport widths and exercises a primary interaction in each, runs shadcn init and add, checks the types and renders a production build of each. It follows the documented manual layer import and checks dependency resolution before adding every component. It compiles all standalone snippets in the Next.js host. The zoom and installation scripts target the public registry when TEST_BASE_URL is unset.

Run `bun run test:ui tests/performance.spec.ts --browser all` to check gallery requests, deferred image downloads, export retries, document size and source integrity. See [the performance audit](PERFORMANCE.md) for measured production results and how to repeat them.

Run `bun run test:ui tests/stability.spec.ts` to isolate layout shifts. It holds back media and scripts on every catalog route, delays fonts in Chromium, and compares the parsed page to the loaded page at 390 and 1360px. Layout shifts count from the end of parsing, because Chromium can paint a long page before the parser reaches its end. It also checks pending buttons, theme changes and modal scroll lock. Inspect the first changed box and its parent before adjusting the code.

Run `bun run test:ui tests/early-press.spec.ts` to press the server-rendered controls while external scripts are held back. The lab retains only the latest eligible press for up to two seconds. Navigation, header and demo each take over when they mount. Escape or a newer action cancels the pending press. The opt-in list lives in `components/lab/early-press.tsx`. The kit ships without this lab script.

Run `bun run test:ui tests/reference-screens.spec.ts tests/catalog.spec.ts tests/mobile-shell.spec.ts --browser all` to exercise photo editing and export, delayed images, agent handoffs, live kit examples, docs navigation and AutoHeight.

Run `bun run test:ui tests/layout-motion.spec.ts --browser all` for changes in height after an action. The tests stretch the timing token and seek to intermediate frames to check moving rows, the last gap, nested errors, interruptions, scroll position and reduced motion.

Run `bun run test:ui tests/interaction.spec.ts` for first-frame press feedback, interrupted glides, reduced motion, late responses and changing mobile labels. The press test samples computed styles at the next animation frame. Inspect recorded pixels separately for flashes and alignment.

Run the narrow layout checks in WebKit too. After `bunx playwright install webkit`, use `bun run test:ui --browser webkit --grep "narrow layouts"`. This covers the chart before hydration, regular table headers, invoice amounts inside the scroll container, separate pagination targets and the intrinsic sizing of calendar grids and long page numbers in RTL.

## Add a component

1. Add the source file under `components/ui` (or `lib`, `hooks`). Build it on a `@ui-sdk/react` part where one exists; read `node_modules/@ui-sdk/react/docs/llms.txt` first.
2. Register it in the colocated `registry.json` (`components/ui/registry.json` for UI), listing `@ui-sdk/react` and `@ui-sdk/core` in `dependencies` if it imports them.
3. If it imports another item from this registry, list it as `"registryDependencies": ["brijr/ui/button"]`. A bare name like `"button"` would resolve to shadcn's own registry. The `/r/<name>.json` route rewrites these to its own origin, so URL and namespace installs stay on the server they came from.
4. Confirm it appears at `/r/<name>.json`.

Root `registry.json` composes those files with `include`. File paths in an included `registry.json` are relative to that file.
