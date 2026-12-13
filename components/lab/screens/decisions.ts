import type { screens } from "./catalog"

// These describe transferable decisions, independent of the sample content.
export const decisions = {
  records: {
    when: "Compare the same values across rows or act on a selected set.",
    instead: "files",
    boundary:
      "Choose an inspector when the work is judging one object at a time.",
    compose:
      "Keep row IDs stable. Derive the count, total and submitted IDs from the same eligible rows. Clear selection when its scope changes.",
    narrow:
      "Keep the name and comparison value on opposite edges. Stack secondary data under its owner.",
    verify:
      "Select two rows, sort, then narrow the filter. No hidden row should be submitted.",
  },
  files: {
    when: "Scan a collection and inspect one object without editing it.",
    instead: "photos",
    boundary:
      "Use the editor when changes to each item need their own undo history.",
    compose:
      "Use one listbox tab stop and keep selection and drafts keyed by ID. Place actions in the inspector, outside the options.",
    narrow:
      "Stack the inspector below the list. Reserve the preview ratio and contain the whole subject.",
    verify:
      "Change selection by keyboard, filter to zero and recover. Return focus to a surviving control after the final item leaves.",
  },
  photos: {
    when: "Edit one object from a collection and export the result.",
    instead: "product",
    boundary:
      "For a single configurable object with a few controls, skip the library.",
    compose:
      "Separate the original from draft operations. Apply the same transform to the proof and the export.",
    narrow:
      "Move the library into a drawer. Keep the preview mounted while a new proof decodes.",
    verify:
      "Edit two items, undo one change and export. The other item must retain its edits.",
  },
  issues: {
    when: "Triage a queue where each item has an owner, state and activity.",
    instead: "records",
    boundary:
      "Use a table when comparing columns or acting on a batch is the main task.",
    compose:
      "Keep filters above the queue. Store drafts and activity by ID above the inspector. Announce the actual result of a handoff.",
    narrow:
      "Show a single inspector in a drawer. Preserve the selected ID through layout changes.",
    verify:
      "Change status so an item leaves the queue. Move focus to the next available row or a clear-filter action.",
  },
  agent: {
    when: "Read a stream of messages, inspect tool activity and continue a thread.",
    instead: "docs",
    boundary:
      "Keep the document in charge when the input runs a particular example.",
    compose:
      "Group tool output with the turn that requested it. Keep the composer outside the thread scroll area.",
    narrow:
      "Keep the composer visible above the keyboard. Wrap long artifacts and actions.",
    verify:
      "Scroll away during a response. Stop the run and check draft recovery and a single completion announcement.",
  },
  settings: {
    when: "Edit identity fields and change preferences in one place.",
    instead: "issues",
    boundary:
      "Choose a queue when edits belong to many independently selected records.",
    compose:
      "Separate submitted fields from immediately applied switches. Preserve the draft on failure.",
    narrow:
      "Stack labels and inputs. Align switches with the first line of wrapped labels.",
    verify:
      "Toggle a preference, then discard form edits. Only the form should reset.",
  },
  docs: {
    when: "Navigate linked chapters and run an example alongside the text.",
    instead: "article",
    boundary:
      "Use an essay when reading order matters more than non-linear lookup.",
    compose:
      "Put the chapter ID in the URL and keep a scroll position for each chapter. Bind copy and run to the visible example.",
    narrow:
      "Move the chapter index to a drawer and keep the run controls in the reading flow.",
    verify:
      "Navigate from a scrolled chapter, then go back. Check heading visibility, scroll position and focus.",
  },
  product: {
    when: "Adjust a small set of controls against one live preview.",
    instead: "kit",
    boundary:
      "Choose the landing page if the goal is evaluating examples and installing a tool.",
    compose:
      "Derive the preview and download from one draft. Keep metadata separate from resettable adjustments.",
    narrow: "Put the preview before controls with a fixed aspect ratio.",
    verify:
      "Reset adjustments after renaming. The title and export name should survive.",
  },
  article: {
    when: "Read a long piece with figures, captions and sharing.",
    instead: "docs",
    boundary:
      "Choose chapter navigation when readers repeatedly jump to a specific task.",
    compose:
      "Keep the masthead and actions outside Prose. Pair each caption with its figure.",
    narrow:
      "Reduce the side insets for media without widening the text measure.",
    verify:
      "Open the second figure and dismiss it by keyboard. The reading position should survive.",
  },
  kit: {
    when: "Demonstrate a tool and give the reader the command to start using it.",
    instead: "product",
    boundary:
      "Use an editor when visitors should save their own output instead of installing a tool.",
    compose:
      "Show one working example beside its source or install action. Derive the link and command from the selection.",
    narrow:
      "Let the example follow the introduction. Keep long commands within the code region.",
    verify:
      "Switch examples twice and check that the command and destination both follow.",
  },
} satisfies Record<
  (typeof screens)[number]["name"],
  {
    when: string
    instead: (typeof screens)[number]["name"]
    boundary: string
    compose: string
    narrow: string
    verify: string
  }
>
