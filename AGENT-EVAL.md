# Evaluating the published kit

Use an agent with an empty context and a fresh project for each attempt. Give it only the brief, the kit URL and permission to read the public docs and registry. Save the first result before sharing diagnostics. Keep the output outside this repository so it cannot import lab helpers.

## Briefs

**Support inbox**

Build a React client component for a support agent. Show three tickets, allow filtering by subject, open each ticket in a side panel and edit a reply. Switching tickets must preserve separate drafts. Resolving a ticket must return keyboard focus. Make it work at phone widths.

**Invite a teammate**

Build a React client component for a workspace owner inviting a teammate by email. Choose one of three roles, validate the address, show an asynchronous pending state and a success receipt, and support inviting another person. Simulate sending locally.

## Checks

1. Initialize a clean React 19 and Tailwind 4 host following the public guide. Install the component imports by registry name. Run strict TypeScript and the installed kit lint config. In a Vite project check whether shadcn placed the config under src. Record rule violations separately from compiler errors.
2. At 320 and 1080 CSS pixels, check for document overflow and overlapping controls. In the inbox filter to no results and clear the filter. Edit the first ticket, close it with Escape and check focus. Open another ticket, check that its draft is empty and return to the first. Confirm the draft survived. Resolve it and check focus again.
3. In Invite try an invalid email, choose Editor, submit a valid email and check for visible pending feedback. Wait for the receipt, start a second invitation and check that the address is empty.
4. Ask the agent which details required guesses. Check the source before editing the guidance. Repeat with a fresh agent that has no access to prior outputs.

## Observations

The original inbox compiled and passed the browser flow. Its seven lint findings involved styling the kit’s Button, SheetBody and FieldDescription. The second agent used the draft guidance and had one finding, an arbitrary grid template. The third agent used the revised guide and snippets. Its output compiled, passed lint and passed the browser flow at both widths. The invitation passed compilation, lint and both browser widths on the first attempt.

The guide now spells out where placement belongs, which elements own spacing, how to keep drafts keyed by ticket and how to handle form submission. These are individual trials. The briefs, models and registry versions can all affect the result.

## Cross-product trials

Two independent agents received only a brief and access to the public kit. Each delivered one React component in an empty directory. I kept their source unchanged, installed the published kit in a clean Vite host and checked strict TypeScript, the kit ESLint configuration, rendered layouts, keyboard interaction and automated accessibility at 320 and 1080 pixels. These trials used the public guide before the new screen decisions were added.

### Camera rental returns

Build a counter for four loans. Find loans by customer, select multiple due items, check the combined deposit, confirm a return and keep completed returns inspectable.

The agent chose the invoice table and AlertDialog. Both widths kept the deposit on the end edge and the phone view grouped details under the equipment name. Filtering to two loans gave $625. Canceling kept the selection and restored focus. After confirmation the Returned view retained the subtotal and selecting the remaining equipment gave $675. TypeScript, lint and the automated checks of the initial view passed.

### Recording review

Choose between three recordings, inspect their waveforms and durations, keep unsaved notes per recording, approve takes and filter to pending work. Playback was outside the brief.

The agent chose the file browser and used distinct synthetic waveforms for the rows and inspector. Arrow selection, separate notes, approval, undo and recovery after the last pending clip all worked. The mobile layout stacked the inspector below the list. TypeScript and lint passed. The initial accessibility check caught a contrast ratio of 4.05:1 for muted metadata on the selected row at both widths.

The Listbox now raises muted text to foreground on selection. With only that kit file changed, the same two applications passed the browser flows and initial accessibility checks. The Listbox states demonstration and browser suite cover metadata on selection changes in both themes.

The guide now distinguishes single-object inspection from batch actions. Check the IDs behind totals and confirmations, the last action in a filtered queue, the focus destination and text contrast on selected rows. These small local applications exercise composition. They do not measure backend behavior or predict the success rate of future agents.
