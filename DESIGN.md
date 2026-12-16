# brijr/ui

Build exactly what was requested. Start with real content and the action someone needs to take. Reuse existing parts. Fit the composition around its longest plausible label and its smallest useful width.

Read the screen once without each extra heading, hint, badge, card or ornament. If the task, its consequences and the way back are still clear, leave it out. Keep accessible names, recovery paths and existing functionality. Spend the remaining effort on typography, spacing, alignment and feedback.

## Choose the surface

Choose density for the work in this part of the product. A desktop reader still needs comfortable prose. Respect the host's typeface, tokens, behavior library and shortcuts. These are starting points for new work.

| Surface | Type and controls | Composition | Reference |
| --- | --- | --- | --- |
| Desktop | 14px rows, 12px metadata, 28px or 32px actions on fine pointers | Align names, attributes and actions in columns. Keep an inspector beside the list while both fit. | [File browser](/screens/files), [Photo library](/screens/photos) |
| Application | 14px controls, 16px section titles, 18px page title, 36px actions | One primary action per decision. Use a narrow column for forms and conversation. Give tables the width they need. | [Settings](/screens/settings), [Records](/screens/records), [Conversation](/screens/agent), [Agent issues](/screens/issues), [Framework docs](/screens/docs) |
| Editorial | 16/24 prose, 18–24px subheads, responsive 36–48px titles | Give the image more width than the reading column. Let one headline carry the page. | [Product](/screens/product), [Article](/screens/article), [Kit landing page](/screens/kit) |

In the lab these links are relative to https://ui.bridger.to. Each screen has a Details view with decisions to test and a Code view with the working source. Its data and interactions are local examples.

## Give the work a recognizable shape

Start with an object native to this product and a verb someone uses with it. In Horizon Press that object is a print. The gallery opens like a set of plates, the editor cuts a painting into strips and the same cut shapes the mark. The invoice table stays quiet so a person can compare figures. Keep the artwork specific to this example.

When working on a different product, look for its own equivalent. For a file browser, show the selected file at its real proportions. For an editor, put the first edit in reach and export the actual result. Remove the product name for a moment. Can you still tell what the person makes here?

Keep the part someone is watching still. In the photo library, reserve the proof area before decoding the image. Let the thumbnails scroll independently and keep the last proof visible until the next one is ready. A search result count can change without moving the search field. When a change must move the next section, put the changing content and its trailing gap inside a mounted AutoHeight.

## Design the change as carefully as the resting view

Sketch the same region immediately before and after its most consequential action. Keep the control, the thing it affects and the consequence close together. The workflows in [the composition index](/composition.json) connect these decisions to working screens.

| Change | What stays | Where attention goes |
| --- | --- | --- |
| Filter or sort | Keep the query and sort controls mounted. Store edits by ID above the rows. | Keep focus in search as counts change. Clear a failed search back into that field. |
| Complete a row | Keep Undo and status outside the collapsing region. Animate the rows and trailing gap together. | Focus the next useful control or Undo when the row leaves. Undo restores the row and its focus. |
| Submit a step | Keep one button and reserve its pending width. Guard repeated Enter and clicks. | Focus the first invalid field. Show a persistent failure beside Retry. On success focus the receipt heading. Clear only for a new entry. |
| Switch objects | Save and discard affect only the active draft. Keep the proof mounted. | Compare on demand. Cancel returns to its trigger. After navigation, focus the new heading. |
| Lose a column | Keep one instance of the editor and retain its state. Give a long label and its count room before sharing spare width. | Keep the first edit reachable. Collapse secondary controls first. Restore focus to a visible equivalent when a drawer closes. |

**Decide what a filter owns.** “Select visible” applies to the rows in view. Clear that selection when the scope changes. An order persists across filters. Show the hidden lines beside the total, review every nonzero quantity and use the same snapshot for the receipt. A quick check is to add two items, hide one, cancel review and sort. Both quantities and the total should survive.

**Keep the controls quiet.** A label may have its own lettering and illustration. Keep its editor on the Inter scale. Use currentColor or theme tokens in inline artwork. A table already supplies its gutters. Align figures inside the cells and move secondary facts under the name on phones. One rule between records is usually enough. Remove nested frames that mark the same boundary twice.

### Carry a detail across products

Choose one detail from the work itself. In a reorder desk, draw the folded paper and ink bottle beside the names. In a field guide, let the chapter plate explain the observation. Keep these marks on the same ink scale as the surrounding text. Reserve the accent for a change someone can act on. Remove the drawing at small widths if it pushes a price off the comparison edge.

For a dense queue try a twelve-column grid. Give the name three spans, people four, status two and the action three. At phone width let the action stay at the end and move people under the name. Test a long name with a two-digit count. Keep both insets on the selected option.

When adopting the kit, measure one interaction in the original host first. Preserve its type, shortcuts, theme and fallback. For copy feedback, stack the resting and confirmation labels in one grid cell. Keep one accessible name. Verify that the label, following row and keyboard focus stay put. Compare the added script cost before choosing how much of the kit to install.

## What to borrow from the sites

Use the relationship between the elements as the reference. Keep the host’s fonts and colors.

- **[bridger.to](https://bridger.to)** keeps a 42rem outer column, 24px desktop insets and 32px between blocks. A feature image fills a 3:2 window with a faint inner edge. The links have thin 1.5-stroke arrows that turn toward the destination. In the gallery, keyboard focus gets the same cue as hover. Keep the resting direction legible without motion.
- **[WIP](https://wip.is)** gives its studio information a 33rem measure. The work list sets dates beside names and aligns the project at the far edge. Reuse that order for an author and date, a filename and dimensions, or a label and amount. If two values read like a single phrase, keep them together. If people compare them vertically, give them a column.
- **[Gui](https://usegui.com)** balances a short, closely spaced headline with a quieter explanation and a wider product view. Show the actual thing people are making. In Horizon Press, the image is the print. Adjusting the strips changes the same canvas that exports the JPEG.
- **[Craft](https://craft.bridger.to)** gives interface text an explicit role and lets Prose manage the flow of a document. In the essay, keep the masthead, byline, Share control and opening plate outside Prose. Put paragraphs, subheads, quotations and inline figures inside it. If the project uses Craft, reach for its typography helpers. In this kit use the role table below.
- **[DS](https://ds.bridger.to)** puts reading, wide media and full-width work on one 12-column grid. Align the start of all three. Keep them as siblings so the article width never constrains the opening image. Use a centered single column when there is only text.
- **[Components Work](https://components.work)** puts an action at the point where someone has enough information to use it. Pair each working example with its own copy control and installation instructions. Keep copy and navigation as separate keyboard targets. In the gallery, use `/screens/<name>/source` for the same file as plain TSX.

### What stays when the subject changes

Decide what a person should notice first, what they compare next and which action follows. Sketch those three things with real content at phone width. Keep the edges that help someone move between them.

| Decision | Use it when | Change course when |
| --- | --- | --- |
| Give one object the most room | The thing being edited can show the effect of the edit, as in Gui and the print editor. | People compare records. Give the column they compare a fixed end edge and spend the remaining width on names. |
| Let two edges carry a row | WIP pairs a name with a short attribute. The first letter and last digit each form a line down the page. | The attribute depends on reading the name. Keep them on one edge, with the attribute beneath. Never squeeze a title to preserve a third column. |
| Break the reading measure | One plate, plot or working surface benefits from extra width, as on DS. Return the next paragraph to its original measure. | The extra width would crop the subject. Contain the full object in the inspector and use crops only for recognition. |
| Mark a boundary with space | Title, explanation and action belong to one decision. Keep them closer to each other than to the next decision. | The consequence changes. A rule can separate a submitted form from preferences that take effect immediately. |

The shared choice is proportion. At a 1440px viewport, bridger.to gives a name and its description the same 16/20 type, while Gui sets a 40px headline above an 18px explanation. Both leave a clear path to the work. Keep this kit’s Inter scale. Copy neither Gui’s light weight nor WIP’s animated opening into an application header.

**Check the composition without branding.** Cover the name and logo. Point to the object, its current state and the next action. If all three answers come from the headline, show a real example or the effect of the action. If an accent competes with that evidence, take it away. A favorite belongs beside the selection, a total beneath the amounts and a copy action beside the exact content it copies.

**Check what someone can edit.** Fill a field and step back. If it could be mistaken for read-only text, bring the label closer and compare a single contrasting writing surface. Keep a boundary when it explains which changes need saving. Test this independently of family resemblance. See [five worked decisions](https://github.com/brijr/ui/blob/main/skills/brijr-ui/references/judgment.md) for the exceptions.

### Set the width by content

Try the [layout study](/foundations#layout) and copy the responsive grid. Place the grid inside the host's page gutters. With a 1344px canvas and 24px gutters between columns, six columns give text a maximum width of 660px.

| Content | Below 768px | From 768px | From 1280px |
| --- | --- | --- | --- |
| Reading | 12 | 8 | 6 |
| Wide media | 12 | 10 | 8 |
| Full canvas | 12 | 12 | 12 |

Use the full canvas for two things people work with together. On the product screen the print and editor share 7 + 5 columns at 768px and 8 + 4 from 1024px. At phone width the caption stays with the print, then the editor follows. When adapting this to a sidebar or embed, choose breakpoints by the available space in that container.

### A detail pass

1. **Find the edges.** Start at 375px. Follow the first letter of each paragraph down the page. A line of text under a link starts at the link text, past its leading icon. Follow the last digit down an amount column, including the total. Put a sort indicator before that edge.
2. **Change the content.** Try a long title, a missing value, one result and a portrait in a row of landscapes. Reserve space for the image. Crop only where recognition matters more than the full composition. Keep file extensions visible and expose the whole filename as the accessible name.
3. **Make a round trip.** Open a detail, dismiss it with Escape and continue from the trigger. Switch prints, then switch back. A title belongs to its print. A filter change clears the previous invoice selection. Closing the source list leaves the answer in place.
4. **Review the movement.** Use one motion cue attached to the thing that changes. Mirror it in RTL. In reduced motion keep the shape still, preserve focus and show state with text or color. Check a real keyboard and touch-sized controls at the smallest width.

### Check the control while it changes

| Try this | Check this |
| --- | --- |
| Turn on [density guides](/foundations#density). | Single-line faces measure 28, 32, 36 or 40px at the default text size. The center of the icon sits on the center line. Check the 44px touch area separately. Let longer labels grow. |
| Press [Copy code](/lab/copy-button#status-labels) twice. Deny clipboard access once. | With `showStatus`, all three labels share a grid cell. The button keeps its width and focus. Keep the action name stable and announce each result once. |
| Use a [ruler](/lab/slider#ruler) with the keyboard. | Set `step` for precision and `divisions` for orientation. In the print editor 20 divisions mark every 5% while arrows move 1%. Pass units through `format` so the visible and spoken values agree. |
| Move through [the plates](/screens?screen=files), open a screen, then return. | Keep the selected object in the URL. Replace the current entry when arrowing through choices, so one Back press leaves the gallery. |

### Keep the first layout

The first frame should already answer how much room each part needs. Give media its true aspect ratio and size the parent when its child fills it. Reserve a column before its links exist. Render the right page count before a carousel measures itself. Give an icon, a translated shortcut or a pending label a place without displacing its neighbor. Let a user expand a region on purpose.

Load the page cold with fonts, images and JavaScript delayed. Compare the same headings and controls before and after each arrives, including the last section below the fold. Check the width where a column first appears. Repeat with a touch pointer. Check actual ink as well as the declared font family. Then press the control and check its neighbors through success, failure and retry. A zero layout shift score alone misses movement after input and outside the viewport.

### Decide what scrolls

On an editorial page the document scrolls. In a workspace, size the frame to the dynamic viewport. Reserve the safe area and the full height of the floating controls, including both insets, before laying out the work. A wheel gesture at the end of a list should leave the header and adjacent panels where they were. At the narrow breakpoint, let stacked sections share a scroll area.

Test a wide, short window as well as a phone. Compress outer space first, then header padding. Preserve the type scale, 44px touch targets and a usable slice of the conversation. Let the panel scroll to the composer if both no longer fit. Tab to the last action and check its whole focus ring above the controls.

Remember a reading position or unsent note by chapter or issue ID while the screen is open. A new item starts at the top. Returning restores its place. When a drawer becomes a column, dismiss the drawer and return focus to the corresponding control. When stepping through photos, reveal the selected thumbnail without moving focus from the button.

## Type

The kit uses Inter Regular. The body uses `tracking-ui` (−0.02em). Let each text size set its own tracking. A 12px timestamp needs more air between letters than a 36px headline. Use `tracking-tight` (−0.035em) on titles and `tracking-tighter` (−0.05em) on large display lines. Code keeps its natural spacing. The [type specimen](/foundations#typography) shows each setting with a copy action. Preserve the host’s typeface in existing products and check the fit before transferring these values.

Choose one size for the task and begin with regular weight. Put the main thought in the foreground and supporting context in muted foreground. Align their first letters and leave more space between ideas than within a pair. Change scale when the task changes, such as moving from a list to an article. Keep heading levels semantic. Reserve bold for meaningful emphasis in prose.

### Give two lines the same type

When a second line completes the first, set the type once on their parent. Keep the family, size, weight, tracking and line height identical. Use `text-foreground` for the statement and `text-muted-foreground` for its continuation. Separate the two thoughts where you would pause when speaking.

```tsx
<h1 className="text-4xl tracking-tighter text-foreground sm:text-5xl">
  One UI kit for you{" "}
  <span className="block text-muted-foreground">and your agents.</span>
</h1>
```

In [the type specimen](/foundations#typography), the section label and first line start on the same baseline. Both lines keep their size when the columns stack. Leave a larger gap before supporting paragraphs. In a compact row, give the name and explanation the same `text-sm` and a small gap. Keep essential instructions, editable values and the main reading column in the foreground.

Use the muted text token directly. Check 4.5:1 on the actual surface in both themes. In forced colors, the words and their order should still make sense when both lines have the same color.

### How the pattern carries through

- **Page introductions** use `text-lg leading-6` for both the page name and the sentence beneath it. In [the lab](/lab/checkbox), the name stays in view when the sentence scrolls away.
- **Cards and overlays** use `text-sm leading-snug` for both title and description with a 4px gap. Use the supplied parts together. A compact card changes the padding and keeps the same type.
- **Lists** keep a name and its context at the row’s size. Keep comparable numbers aligned. If the name wraps, move context below it before reducing the font size.

### Type scale

| Role | Tailwind | Use |
| --- | --- | --- |
| Technical | `font-mono text-xs` | Filenames in tool output, IDs, short commands |
| Detail | `text-xs text-muted-foreground` | 12/15 for time, counts and compact metadata |
| Compact | `Button size="xs"` | 13/16 on the 28px button face |
| UI | `text-sm` | 14/17 for labels, values and short descriptions |
| Section | `text-base` | 16/19 for a group of related controls |
| Page | `text-lg tracking-tight` | 18/21 for one application title |
| Reading | `Prose` with `max-w-132` | 16/24 with a 33rem starting measure |
| Display | `text-4xl tracking-tighter text-balance sm:text-5xl` | 36/38 to 48/48 for a short editorial headline |

The default tracking in em runs from −0.010 at 12px, −0.014 at 13px, −0.016 at 14px and −0.020 at 16px to −0.028 at 18px, −0.032 at 20px, −0.035 at 24px, −0.040 at 30px, −0.045 at 36px and −0.050 at 48px. The title and display classes above override those defaults. For a new label, use the closest role and compare it beside a real value, a timestamp and a filename before adjusting it.

Use `text-pretty` for introductions, `tabular-nums` for changing counts and amounts. Align amounts to the inline end. Preserve the sign, unit and decimal places. Keep UI copy start-aligned. Name the consequence in a button ("Save changes", "Remove member"). Give an empty state a reason and a way forward.

## Rhythm

Use Tailwind's existing quarter-rem scale. Pick the relationship, then the gap. Let the parent own spacing so removing an optional child leaves no hole.

| Relationship | Gap | Utility |
| --- | --- | --- |
| Icon and label | 6px | `gap-1.5` |
| Label and field, paired actions | 8px | `gap-2` |
| Related controls | 12px | `gap-3` |
| Interior of a group | 16px | `gap-4`, `p-4` |
| Independent groups | 24px | `gap-6` |
| Sections | 32–48px | `gap-8 sm:gap-12` |
| Major editorial breaks | 64–96px | `gap-16 lg:gap-24` |

Start with 16px page gutters, grow to 24px or 32px when room allows. Share one start edge between the page title, sections and first column. Let whitespace group content. Use a divider when a repeated row needs one. A card should describe a discrete object someone could move or repeat.

## Optical alignment

- Center a single-line control on its label. Align a leading glyph with the first line of multiline text. Keep actions in a stable end column as names wrap.
- Use Lucide, typically 16px alongside 14px text and 14px alongside compact metadata. Follow the host icon map. Use the same glyph for the same action across screens. Set `data-icon="inline-start"` or `inline-end` inside Button. Mirror directional chevrons in RTL.
- Align visible ink. Inspect the first letter beside the icon and the last digit beside the next row. Use the kit's inset and icon sizing before considering a correction to a shared part.
- The base radius is 7px at the default root size. Buttons and toggles use a continuous curve approximating [Figma’s 60% iOS setting](https://help.figma.com/hc/en-us/articles/360050986854-Adjust-corner-radius-and-smoothing) where supported. Keep the circular fallback, focus ring and shadow visible. Pills and circles retain round ends.
- Use the existing radius steps. For nested rounded surfaces, choose the inner radius closest to the outer radius minus its inset, down to zero. Crop media at the parent edge when flush.
- Let long names wrap or expose the full value in a detail view. Keep extensions visible when they distinguish files. Reserve image aspect ratios and action widths during loading.
- On touch, keep at least 44px per target including hit areas. Check adjacent rows and icon pairs for overlap. Reflow secondary columns into details or a local scroll region before the page overflows.

## Depth, color and motion

Use the page as the lowest plane. Raised faces use `bg-card`, menus use `bg-popover`, dialogs, sheets and drawers use `bg-overlay`. Match the elevation to the surface. The shadow already draws the edge of cards, popups and overlays. Save the lit, grainy face for the primary button.

Use foreground for the main thought and muted foreground for context at the same size. Brand marks selection, links and charts through fills and underlines. Pair status color with a word or an icon. Check both themes, including muted text on muted surfaces. Aim for at least 4.5:1 for text and 3:1 for control edges and focus.

Use state timing for hover and press, popup timing for floating controls, overlay timing for modal surfaces and layout timing for resizing. Keep focus immediate. Name transitioned properties, put movement behind `motion-safe:` and retain short fades. A state should survive forced colors without depending on a shadow.

When content grows or shrinks after an action, keep the top edge in place. Move the remaining rows and the content below them together, including the gap that disappears with the last row. Use `--duration-layout` with `--easing-move` on the smallest enclosing control. For a panel whose height can run long, use `duration-panel-(<height variable>)` and `duration-panel-exit-(…)` instead, so the time grows with the distance and nothing jumps. Accordion and Collapsible already do. Move focus immediately and skip the travel under reduced motion.

## Finish the interaction

Watch the first frame of a press, the middle of the movement and the release. A button yields on contact and eases back. A selection control acknowledges the press before it commits the value. Keep its hit area still. A second press takes over from the current position. A drag or arrow key takes control immediately. Under reduced motion, swap icons with opacity alone.

Try two requests and finish them in reverse order. Only the most recent action can change the feedback or restore a draft. Leave newer edits alone. Reserve space for the longest known result at the width where it wraps.

Check the default, first use, long content, no results, pending, failure and recovery paths that apply. Preserve input after failure. Restore focus after dismissal or removal. A row action needs the object's name in its accessible label. Announce a finished agent response once, keeping the stream outside live regions.

Look at the working screen at phone and desktop widths in light and dark. Navigate with the keyboard, zoom to 200%, try reduced motion and inspect the accessibility tree. Compare with the closest reference. If the spacing feels busy, remove a boundary or an action before shrinking the type.
