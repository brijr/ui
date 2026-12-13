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
