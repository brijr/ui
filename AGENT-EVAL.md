# Evaluating the published kit

Use an agent with an empty context and a fresh project for each attempt. Give it only the brief, the kit URL and permission to read the public docs and registry. Save the first result before sharing diagnostics. Keep the output outside this repository so it cannot import lab helpers.

## Five-workflow benchmark

Run two kinds of comparison separately. A **replay** changes the installed kit underneath the same saved applications. A **fresh trial** measures what new agents build with the public material. Never count a repair as a first attempt.

### Repeat the trial

1. Use the five [briefs](evaluation/briefs.json). Give one brief to each of five independent builders, each in an empty directory outside the checkout. Record the model, effort, public release and any guesses with the submissions. Keep the model, effort and access fixed across trials. Give the builders the instructions below. Withhold the tests, results and prior attempts.
2. Freeze each response as `<input>/<brief-id>/App.tsx`. Review these files before running them. The temporary host executes trusted React code and is not a sandbox. Archive the unchanged input and output directories together. Keep refinements in another directory.
3. Run the commands below from this repository with dependencies and Playwright Chromium installed. Use new output directories for every run. The first command targets the public site. The second points at a running production build of the candidate. Each writes diagnostics even when a submission fails a check.
4. For new builders, adapt the example data and accessible locators in [flows.mjs](evaluation/flows.mjs) to their design. Preserve each outcome, the named checkpoints and the focus tests. Record each adaptation. Use `fresh` as the final argument to the comparison command. A missing interaction stays a failure. Version new tasks or changed acceptance criteria separately.
5. Review matched captures in both themes. Cover the title and name the object, action and consequence. Trace the first letter and last digit down repeated rows. Check the longest label beside its count, the first reachable edit, the boundary of a submitted set and what remains after the last row leaves. Record concrete exceptions with a screenshot. If an exported guide already describes the task closely, use a separate unfamiliar brief to test transfer.

> Use only the published brijr/ui kit at https://ui.bridger.to. Start at /llms.txt and use public guides, sources and registry. Work only in your assigned empty directory. No checkout, other agents, memory or local design material. Deliver a single default-export React 19 client component App.tsx with React, lucide-react and @/components/ui/* imports for a clean Tailwind 4 host. No extra dependencies, previews, tests or diagnostics. Stop at your first implementation and briefly report choices and guesses.

```sh
bun run test:agents "$INPUT" "$OUT/public"
TEST_BASE_URL=http://127.0.0.1:3220 bun run test:agents "$INPUT" "$OUT/candidate"
node evaluation/compare.mjs "$OUT/public/summary.json" "$OUT/candidate/summary.json"
```

Each run installs the registry into a clean Vite host, checks strict TypeScript and the installed ESLint rules, then runs each workflow at 320 × 700 with touch and reduced motion and 1080 × 800 with normal motion. Both run in light and dark. The browser saves one viewport PNG per checkpoint, checks focus at defined transitions, measures overflow and segment padding and runs axe WCAG A/AA rules through 2.1. Verify reading order, quality of artwork, alignment and motion by eye. The checks cannot certify accessibility or judge taste.

- `diagnostics.json` holds compiler output, lint messages and source hashes. `report.json` records each run, errors, geometry failures, review flags and axe nodes. A nonzero exit signals a failed check or an incomplete run.
- `summary.json` separates completion, state counts and findings per task. Compare against the [published baseline](evaluation/baseline.json) only with matching briefs, browser and dependency lock. Rebuild the control if those change. The comparator fails on worse counts even if another brief improves. Equal counts can hide different defects. Inspect the detailed reports.
- The existing UI suite exercises the layout checks, workflow links and touch regression without running agents or requiring private fixtures. The visual suite compares the resulting component pixels.

### Observed results

Five independent first attempts compiled and completed all 20 browser flows. Three passed the installed lint rules. Automated accessibility checks reported zero violations across 88 checkpoints. The original sources, browser and dependency lock matched on the candidate replay.

| Brief | Interaction verified | Finding |
| --- | --- | --- |
| Volunteer dispatch | Fill Ridge, prevent duplicate assignment, undo from the filtered view and free a volunteer | On touch the longer choice retained only 1.6px of its 10px side padding. |
| Market permits | Reject a bad email, edit the review, block a duplicate submission, fail, retry and start again | A single column and stable retry target worked at both widths. |
| Tea label proofs | Keep two independent drafts, validate weight, compare, save one and cancel or confirm discard | The product lettering belonged on the label. At 320px the first edit was partly below the viewport. The wider blend lost 2.5px of inset. |
| Field guide | Recover search focus, advance to the next unfinished exercise and return to the original note | 24 lint findings included SVG colors, an arbitrary column definition and overrides on the search field and buttons. |
| Print supplies | Sort, hide two units of paper, review the $59 total, cancel and confirm the receipt | Eight lint findings concerned cell spacing. Persistent order quantities need a different rule from selecting visible rows. |

One kit defect accounted for 18 repeated inset failures across dispatch and proofs. On coarse pointers the 44px minimum replaced the intrinsic content minimum. Sizing from the content and disabling shrink restored the padding. The unchanged replay had zero geometry or focus failures and retained all 32 source lint findings.

In a separate repair pass the guide used theme colors, a twelve-column grid and an input group. The chapter number inherited the selected button’s text color after muted text measured 4.24:1. The order table used its own cell insets. Tighter spacing around the phone proof exposed the complete first field. These copies passed all checks. Only another blind cohort can measure the effect of the written guidance on future first attempts.

### Second blind trial

Five fresh builders used the same briefs after the workflow guidance and touch fix shipped in 4aa5328. Only the test data and locators changed. The reader had two status regions, so the progress assertion targets the one inside the banner. All 20 browser runs finished. Across 88 checkpoints there were no measured geometry, focus or axe violations. The first cohort had 18 repeated geometry failures. Lint findings fell from 32 to two. Both remaining findings came from bracketed column templates in dispatch.

Strict TypeScript caught a new error. The reader stored the entire Checkbox change value in a boolean field. The callback can also return "indeterminate". Three of five first attempts passed both static checks in each cohort. The comparator flagged the type regression and dispatch lint increase. Keep these failures on the record. A separate repair using twelve named columns and an explicit boolean comparison passed the same checks. Five examples per trial cannot isolate the effect of the guide from variation between builders.

### Release replay

Run `bun run test:agents --replay test-results/agents` with a new destination. This uses five reviewed, corrected consumer fixtures in `evaluation/fixtures`. The original blind submissions stay outside the checkout. Fixtures are inert text until copied into the temporary host and excluded from the site stylesheet. Keep fixture changes separate from any change they test. Review the first failing screenshot before changing a checkpoint.

Kit checks run on pull requests, pushes to main and manual dispatch. They exercise layout stability, accessibility, visual comparisons, zoom, both consumer installs and the replay. The replay fails on missing checkpoints, browser errors, static diagnostics, measured layout or focus failures and axe violations. The independent blind trial remains a separate measurement. CI runs alongside the production deployment. Use a green pull request run as the pre-release check.

## Earlier briefs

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
