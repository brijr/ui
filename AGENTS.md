<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Design and composition

Build exactly what was requested. Reuse existing parts and preserve current behavior. Before adding a control, label, explanation or decoration, identify the task it serves. Leave out speculative features and redundant UI. Spend polish on type, spacing, alignment, feedback and accessibility.

For UI work, read [DESIGN.md](./DESIGN.md) and [the brijr-ui skill](./skills/brijr-ui/SKILL.md). Full-width references live in `components/lab/screens`. Keep each screen self-contained with the same import limits as small examples. Register it in `screens/catalog.ts` and the view map in `app/screens/[name]/page.tsx`. Refresh the light and dark previews in `public/lab/screens` from the production page at 1080 × 769, excluding the reference bar. Save the 1080 × 720 area below it as an 810 × 540 WebP.

<!-- BEGIN:ui-sdk-agent-rules -->
# Components are built on UI SDK

Everything in `components/ui` wraps `@ui-sdk/react` (behavior) with this kit's Tailwind styles. Before using or changing a component, follow the ui-sdk skill if it's installed and read `node_modules/@ui-sdk/react/docs/llms.txt`, then the page for the component in `node_modules/@ui-sdk/react/docs/components/`. To build a new component from behaviors, also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

Kit files must stay framework-agnostic: no `next/*` imports under `components/ui`, `lib`, or `hooks`.
<!-- END:ui-sdk-agent-rules -->

<!-- BEGIN:kit-token-rules -->
# Motion and elevation come from tokens

Never hard-code a duration, easing or shadow in `components/ui`. Put movement (`scale`, `translate`, `rotate`, and height or width changes) behind `motion-safe:` and leave opacity and color unprefixed, so reduced motion keeps short fades; never use `motion-reduce:transition-none` on a fade. Use the variables defined in `app/globals.css`: `duration-(--duration-popup)`, `ease-(--easing-enter)`, `shadow-(--elevation-popup)` and their siblings (the README lists what each is for). Name the transitioned properties; do not use `transition-all`. Popups and overlays take no `border`, because the elevation token draws their edge. Surfaces rise in steps: the page is `bg-background`; cards and the faces of raised controls (thumbs, indicators, outline buttons) are `bg-card`; popups are `bg-popover`; dialogs, alert dialogs, sheets and drawers are `bg-overlay`. A raised face on `bg-background` sinks into the off-white page. A new token goes in both `app/globals.css` and the `base` item in `registry.json`.

`brand` is the accent: checked controls, link underlines, selection, the caret and charts. It matches `primary` by default so apps can recolor it; never use it for text, and keep any value at 3:1 on the page. `brand-foreground` is for an icon or thumb on a brand fill. Checked controls take it by setting `--primary` on their root, as the read-only override does.

Status colors come from `success`, `warning`, `info` and `destructive`, never a palette color such as `text-emerald-600`. They have no `-foreground` pair: use them as text, an icon, or a 10% tint (20% in dark) behind their own text.

`border-control` and `bg-control` draw the edge of a checkbox, radio, switch or drag handle, which has no text to find it by; keep the token at 3:1. Field boxes keep the lighter `border-input`. A state that only a shadow or background shows also needs a rule in the `forced-colors` block.

`lint/eslint.config.mjs` is the lint config `shadcn init` installs in apps that use the kit. When you change a `shadcn/*` rule in `eslint.config.mjs`, make the same change there.

When you add or change a component, update its page in `components/lab/demos/<name>.tsx` so every variant, size and state is visible at `/lab/<name>`. A new component also needs a tile in `components/lab/component-previews.tsx`, which the home page shows.
Small examples live in `components/lab/examples/<name>.tsx` and are listed in `index.ts` there. People copy these files, so they import only React, `lucide-react` and `@/components/ui/*`, never lab code. No password fields: they set off password managers on the page.
# Accessibility floor

Keep these when you add or change a component in `components/ui`:

- Focus uses `focus-visible:ring-3 focus-visible:ring-ring/50` (plus `focus-visible:border-ring` on bordered controls). The `ring` token is dark on purpose so the 50% halo reaches 3:1; do not lighten it. An invalid control also needs `aria-invalid:focus-visible:ring-destructive/60` so focus stays visible on errors.
- Use logical properties (`ps`, `ms`, `start`, `text-start`) and `rtl:rotate-180` on chevrons that point along the text.
- Anything pressable under 44px gets a touch hit area that does not cover a neighbour (widen the gap with `pointer-coarse:` or zero the facing inset): `relative pointer-coarse:after:absolute` with a negative `after:` inset sized to reach 44px. Rows in menus and selects use `pointer-coarse:py-3`.
- Dialogs, sheets and menu popups must scroll when taller than the window (`max-h-…` with `overflow-y-auto`).
- Text colors must pass 4.5:1 on the surface they sit on, including `muted-foreground` on `muted` and each status color on its own tint.
# Component API conventions

- A wrapper renders an inner part only as `children ?? <Default />` or through a slot prop that defaults to the styled part and accepts `null`. Every exported part must be placeable without rendering twice.
- `className` is a string. State styling goes through data attributes. An extra boolean prop becomes `data-x={flag || undefined}`, never `data-x={false}`.
- A root that holds a value is generic in that value (`Tabs<T>`, `RadioGroup<T>`), as `select.tsx` does it.
- Never type a prop the wrapper drops. Omit `children` on parts that render none.
- A plain-DOM part takes `render` through `renderElement`, as `badge.tsx` does.
- Sibling families export the same part set: the three menus, and dialog, alert dialog, sheet and drawer.
- AI components take text and a status, and import no AI library, Markdown parser or highlighter. Streaming text is never in a live region: announce the finished text once.
- Boxes that hold an input and buttons (input group, number, password, date, combobox, prompt) share `inputGroupClassName` and its siblings from `input.tsx`.
- Style selected parts with `data-[selected]:`. The bare `data-selected:` variant only matches `data-selected="true"`, which UI SDK does not set.
- `variant` and `size` use `"default"` as the base name. Destructive is always `variant="destructive"`.
- A form control must work inside `Field` with no extra wiring, submit under its `name`, and reset with the form.
- The repo tracks the latest `@ui-sdk/react`, because the registry installs dependencies unpinned. After upgrading, rerun the checks.
<!-- END:kit-token-rules -->
