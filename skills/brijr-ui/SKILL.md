---
name: brijr-ui
description: Build, compose, extend and visually check brijr/ui components and screens in React projects using the @brijr registry, or apply Bridger’s design language when requested. Use for UI decisions, new patterns, and kit work. Preserve an existing project's behavior library and visual conventions.
---

# brijr/ui

Build exactly what was requested. Reuse existing parts. Skip speculative features, ornamental details and copy that repeats a control. Add a heading, hint, badge or card only when it helps someone understand or complete the task. Preserve existing behavior and accessibility.

## Read the host first

Check local agent instructions, components.json, package versions, global tokens and the nearest working screen. Inspect the actual local component props. Copied files can differ from the registry. Prefer the host's aliases, icon meanings, layout helpers and density.

For a style request in another stack, transfer the spacing, hierarchy and interaction principles. Keep native controls or the host's existing wrappers there. A request for a screen does not imply a framework migration.

## Choose and compose

1. Read the project's DESIGN.md if present. In this kit the full guide is also at https://ui.bridger.to/DESIGN.md. Start with the closest reference under components/lab/screens or https://ui.bridger.to/screens. Read Details for the layout decisions and a specific interaction to test. Code includes imports and source. The same notes are in the design section of /llms.txt. Read /screens/<name>/source for the plain TSX. For an install, filter the composition index to kind="screen". Match decision.when, compare decision.instead and decision.boundary, then use the recipe’s full command in an initialized host. This installs the file, dependencies and local sample images. Import the default export from module. Read decision.compose and decision.narrow, wire real data, and exercise decision.verify. For a manual source copy replace /lab/art/ paths. Keep a single viewport owner for workspaces.
2. Look for a local composition first. The [machine-readable index](https://ui.bridger.to/composition.json) lists choices and common mistakes in rules. Filter recipes by parts to find working source. Use the install array for registry names. The demoParts list describes all specimens on the page and can include optional parts. Read [Choosing parts](references/choices.md) when several controls fit. For exact kit props, use local source, https://ui.bridger.to/llms.txt and /r/<name>.json on that host. The matching /lab/<name> shows variants.
3. In an initialized React 19 and Tailwind v4 app with the @brijr namespace, inspect with `bunx shadcn@latest view @brijr/button` and add only missing parts with the project's package runner. Check diffs for local modifications. For an explicit new setup, `bunx shadcn@latest init https://ui.bridger.to` writes tokens and an ESLint config. Preserve custom configs. Check the alias and put `@import "@ui-sdk/core/layer.css";` before Tailwind.
4. Compose with imports from `@/components/ui/<name>`. Use `render={<Button />}` on a trigger. Set placement on anchored popup content, put side on the Sheet or Drawer root, set `type="submit"` for form actions, set a default value on server-rendered tabs and mount OverlayHost once for toasts. Keep className overrides to layout. Put section borders, gutters and padding on a plain parent. For responsive proportions start with grid-cols-12 and col-span-* or the host’s grid. Avoid arbitrary grid values. Leave cell padding and Field spacing to the kit. Put project-specific data and orchestration outside kit parts.

For runnable examples, fetch the component’s `snippets` URL in the composition index. Choose a title and install its `parts`. For an async form guard submission and set disabled, focusableWhenDisabled and data-pending on the submit button. An action button tracks an onClick promise itself.

## When a part is missing

First compose installed parts in a feature component. If a new reusable behavior is needed in a UI SDK project, read the installed @ui-sdk/react/docs/llms.txt, the matching components page, and the closest local wrapper. For new behaviors consult core.md by heading and rendering.md. Put the wrapper under components/ui and follow local API conventions. Keep framework imports out. Preserve keyboard behavior, focus, Field integration and form submission/reset. Provide an overridable default slot. Use data attributes for state.

In the brijr/ui source repository, register the item and its dependencies in the colocated registry, add its lab demo and exercise its variants. Use namespaced dependencies. Update both globals.css and the base registry item for new tokens. In a consuming app keep a new part local unless publishing it is in scope.

For a component page in `components/lab/demos`, start with one working `<Demo title="Example" preview="card">`. Use `plain` for a standalone control, `wide` for a larger composition and `paper` for wide content that needs a solid surface. Keep the most useful comparisons visible with `layout="compare"` or `StateTable`. Use `resettable` only when remounting the samples restores their state. Put supporting examples in `Pattern` rows inside `<Demo title="Patterns" layout="patterns">`. Keep Demo titles literal for the server-rendered outline. Preserve old section links with `anchor` on a preview or `id` on a pattern. Check the default and Compact views on a phone.

## Rehearse the change

Match each region to a workflow in /composition.json. Read its screen and rules, then run its verify step. Keep review and editing in one column for a short transaction. Give a proof the wider column, with comparison on demand. A reader needs a stable measure and compact navigation. Keep custom type inside the artifact and use theme colors for inline art. Use InputGroup for an attached search icon. Let metadata inherit the selected control’s foreground. Check it again on hover and keyboard focus. Align values in a plain inner element without overriding cell padding.

Choose the scope before filtering. Clear visible-only selections on a scope change. For orders keep quantities by ID, name hidden lines near the total and confirm the entire cart. Never drop a draft when changing columns. Rehearse the last row leaving, Undo, a failed submit, retry, and cancellation by keyboard. Focus the surviving action, restored row, first invalid field or new heading as appropriate. Check both label insets on a touch screen with a count beside the longest choice.

## Compose the screen

Give each page one main task. Put a working example before the comparison grid when the component benefits from context. Keep labels close to controls, align comparable states in columns and give independent sections more space. Reserve rules for rows that need a boundary. On a narrow screen, keep the primary action visible and put related secondary actions together in a named drawer. Test the return path, including Escape, focus and direct links into collapsed sections.

- Before choosing components, name the thing being worked on, the comparison to preserve and the next action. Give the object the most space for an edit, or reserve a common end edge for the results of a comparison. A repeated card around each row usually breaks that edge. At the narrowest width move lesser facts under their owner. Check that the last digit is actually visible inside any local scroll region.
- Draw product-specific graphics with a real asset or an SVG with a viewBox. Use intrinsic geometry for the picture, Tailwind for its placement. The lint rules also inspect SVG. Use `fill="currentColor"`, `fill="none"`, `fill-foreground`, `stroke-muted-foreground` or theme tokens. Avoid literal colors, arbitrary values and inline styles, including width and aspect ratio. Preserve a supplied artwork’s colors in its asset file. If a graphic communicates a value, include its text equivalent.
- Keep all decoration and gutters on plain elements. RadioGroup owns the gap, FieldLabel owns its padding and TableCell owns its inset. Put the row layout inside the label or cell and any shared rule on the parent. Read [Choosing parts](references/choices.md) before building selection or quantity controls. Check callback types including null before connecting state.
- Desktop files and tools use compact 28–32px actions. Application forms, records and agent conversations start at 36px. Editorial pages start with a 33rem reading column, 24px desktop gutters, a 36–48px balanced headline and wider imagery. Keep touch targets at least 44px apart by their centers with enough room for the full hit areas.
- The kit uses Inter Regular. Keep tracking-ui on the body (−0.02em). Let the size utility space the letters in labels and metadata. Reserve tracking-tight for titles (−0.035em) and tracking-tighter for display text (−0.05em). Use 14/17 for UI copy, 16/19 for sections, 18/21 for titles and 16/24 for prose. Use 12/15 mono at normal spacing for IDs. The type specimen at /foundations#typography includes the classes. Align numeric columns on the end with tabular digits.
- Choose a size for the task. Use regular weight and distinguish supporting text with color. Pair the supplied title and description parts in cards and overlays. For custom pairs, set type once on the parent, such as `text-lg leading-6` for a page introduction. Give the main line `text-foreground` and its sibling `text-muted-foreground` with identical tracking and line height. Keep the thought intact if colors disappear. Check 4.5:1 in both themes. See /foundations#typography and /screens/kit.
- Use 6px between icon and label, 8px for pairs, 12px between controls, 16px inside a group, 24px between groups, 32–48px between sections and 64–96px at editorial breaks. Align text edges. Give the leading icon the first line of a wrapped label.
- Group with space. Use card for a raised face, popover for menus, overlay for dialogs. Keep brand for fills and decoration. Use semantic status colors with words. Keep movement motion-safe, retain short fades and use the host's motion and elevation tokens.

## Check the viewport and the return path

- Name the scroll owner at each breakpoint. Editorial pages use the document. For a workspace, start with a `100dvh` frame, reserve the safe area and floating control clearance, pass `min-h-0` through flexible parents and put `overflow-y-auto overscroll-contain` on the panel. Verify that reaching either end leaves the frame still.
- At short heights trim gaps before controls. Preserve a useful minimum for the work area and a path to the final action. Check 320px width, phone landscape, 400% zoom and the software keyboard. Keep 44px touch targets clear of neighboring actions.
- Store drafts and scroll positions by stable item ID for the life of the view. Check selection after sorting, browser Back and Forward, and focus after Escape or a drawer becoming a column.
- For full-height drawers with text entry use the SDK's `driver="pointer"` as in /screens/photos. Keep the field above changing results. Measure its offset from the drawer through entry and its viewport position after settling. Filter down to zero and clear the field. Repeat with reduced motion and rotate with the keyboard open.

## Study the details

When the task calls for a custom interaction, draw it from the product itself. In Horizon Press, the cut in the print shapes the mark, gallery and editor. For another project find a detail in its own content. Let ordinary controls stay familiar.

Use the narrow writing column and 3:2 inset image from bridger.to for an essay. For an index, use WIP’s aligned name and value pairs. For a product page, follow Gui’s compact introduction with the working product. Preserve the host’s visual identity. Use a single directional cue on a link, paired with keyboard focus and a still reduced-motion state.

Follow [Craft](https://craft.bridger.to) for text roles. Keep navigation, bylines and actions outside Prose. Use [DS](https://ds.bridger.to) for mixed-width pages. Treat reading, media and canvas as siblings spanning 6, 8 and 12 columns on desktop, 8, 10 and 12 on tablet, then full width on phones. See /foundations#layout for the responsive JSX. Follow [Components Work](https://components.work) for demos. Keep code and copy actions beside the preview and outside its link.

Check the first letter below an icon, the last digit in a column, and the bottom edge of a preview as content changes. Align by the visible text. Place sort glyphs before end-aligned amounts. Keep a file extension visible when the stem truncates. Preserve drafts when switching objects unless the action explicitly clears them.

Inspect one action through rest, focus, press, completion, failure and retry. Measure the face in /foundations#density. Verify the hit area separately. Keep the pointer over the same target through a result label change. In this kit, CopyButton showStatus reserves all three labels. Slider divisions add a ruler independently of step. Use format to give the visible and spoken values the same unit. Check the installed version for these props.

## Required finishing pass

For visual work, render the implementation, critique it, refine it and render it again. Use the [five design decisions](references/judgment.md) to choose a correction. Do this before handing off a screen, including one that already passes lint.

1. Capture the real task at phone and desktop widths. Use matching content, theme, zoom and viewport for each comparison. Hide identifying marks during review. Name the object, its current state and the next action from the pixels alone.
2. Find the most generic decision. Try removing one competing boundary or repeated label. Check the first and last ink edges, the longest wrap, the editable area and the action after a state change. Ask whether an image or graphic could belong to a different product without changing its meaning.
3. Compare the result with the request. Cut additions that serve no requirement. Try one refinement to typography, spacing, alignment, feedback or accessibility in the source or a temporary comparison. Repeat the actual action. Capture the same frames again. Keep an improvement only when the work reads more clearly and stays as easy to operate. Restore the original if the experiment hurts either. Avoid adding a motif to meet a quota.
4. Report the most consequential observation and its result. Distinguish what was seen, what was tested and any remaining uncertainty. If rendering is unavailable, mark visual review incomplete.

On a production build, measure what reaches the browser and when the user can act. Record compressed transfer and decoded document size separately. Time the first drawn frame of an editor because LCP can select a toolbar icon and miss the canvas. Check the network log on a narrow phone in each theme. Let hidden ThemedImage variants load lazily, size thumbnails to the display and fetch originals for export. Verify the saved pixels and a failed download followed by a retry. Keep copyable text available when optional syntax colors are slow or missing. Compare click feedback with the later work the click starts.

Before signing off, compare the server frame with the hydrated frame on a cold load. Delay fonts, media and scripts. Check the document scroll position and the edges of headings, touch controls and below-fold sections. Reserve their space from the content, ratio or state that determines it. Repeat a slow action and an error while watching the next target. Keep intentional expansion and motion. Never hide a page to pass a stability check.

On phones, keep the primary task visible. If the list pushes the selected item below the fold, open its details in a Drawer. For an editor, keep the preview and first edit in reach and put the library in the drawer. Keep the search field still through zero results. Return focus to the selected row or the search field when that row leaves the list.

When an action changes the number of rows or lines, watch the next control too. Use the kit’s built-in layout motion. For a custom list, keep AutoHeight from `@/components/ui/auto-height` mounted around the rows and their last gap. Skip the wrapper for controls that already animate their contents. Reserve the preview area before decoding media and ignore late results after a selection changes. Use `--duration-layout` and `--easing-move`, preserve immediate focus and retarget from the current frame. Test the first and last removal, a rapid reversal, the bottom of the page and reduced motion. Leave loading, dragging and viewport changes alone.

Test an early click on a cold load separately. Hold external scripts, press the server-rendered control and release the scripts. Verify a single result, cancellation and focus return. Keep the original trigger mounted across hydration. In this lab, use `tests/early-press.spec.ts`. For repeatable interaction measurements, wait for a signal that the page has hydrated and for fonts to settle. Record idle, first response, mid-transition and settled frames. Compare the face, focus, hit area and next target. Hold and release, reverse before settling, then take over with a drag or arrow key. Check touch, RTL and reduced motion. A press should register on the first available frame. Keep reduced icon swaps to opacity. Separate computed style samples from captured pixels when reporting timing.

Finish two requests out of order. A late completion must leave newer feedback and drafts intact. Test the narrowest wrap of a known result, including an error. In this kit, add a failing case to `tests/interaction.spec.ts`, replay it after the fix and check the rendered sequence again.

## Verify the result

Run the relevant project checks. Check directional icons and effect classes too. Prefer `rtl:-scale-x-100` for a horizontal mirror. Remove an optional filter transition when it needs an off-scale escape. In a consumer, run the installed ESLint config on the new TSX and global CSS, then build. A Vite project may use a different linter by default. Check the actual location of eslint.config.mjs. Fix the composition when a rule flags a restyled part. In the kit run lint, typecheck, registry validation and `bun run test:ui`. Inspect the rendered result and accessible names at narrow and wide widths, in both themes. Exercise keyboard paths, errors, empty results and long labels. Check focus return, touch spacing and reduced motion. Use the kit's dev-only /stress?data=worst&dir=rtl for matching fixtures. Report checks actually performed and any remaining limits.
