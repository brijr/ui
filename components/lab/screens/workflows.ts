import type { screens } from "./catalog"

// Combine regions without asking an agent to copy one complete screen.
export const workflows = [
  {
    task: "Work down a queue",
    screen: "issues",
    rules: ["filter", "resize", "commit"],
    layout:
      "Use compact rows and disclose the selected row’s actions inline. Keep the filter, count and Undo outside the changing list.",
    verify:
      "Finish the last match by keyboard. Focus Undo or a recovery action, then undo and focus the restored row.",
  },
  {
    task: "Review and submit",
    screen: "settings",
    rules: ["draft", "progress", "commit"],
    layout:
      "Keep one form column and one submit action. Review a snapshot with a path back. Focus the first error or the new step heading.",
    verify:
      "Press Enter twice, fail once and retry. Keep the same pending button, show the failure beside it and reset only on an explicit fresh start.",
  },
  {
    task: "Edit a proof",
    screen: "photos",
    rules: ["media", "panes", "draft"],
    layout:
      "Let the object carry the character. Keep controls in Inter. When stacked, keep the first edit in reach and offer comparison on demand.",
    verify:
      "Change two drafts. Compare the saved and working copies of one, cancel discard and save. Verify the other draft survives.",
  },
  {
    task: "Read and annotate",
    screen: "docs",
    rules: ["navigate", "article", "filter"],
    layout:
      "Keep a readable measure, compact chapter navigation and a nearby observation field. Store notes and completion by chapter above search results.",
    verify:
      "Clear a failed search into the search field. Go to the next unfinished heading, then return and check the note and total progress.",
  },
  {
    task: "Build an order",
    screen: "records",
    rules: ["collection", "cart", "commit"],
    layout:
      "Use one table with a common end edge for amounts. On phones move the unit price under the item. Keep quantities and total outside filter state.",
    verify:
      "Hide a nonzero line. Name it near the total. Cancel review, then compare the full itemized receipt with the confirmed order.",
  },
] satisfies {
  task: string
  screen: (typeof screens)[number]["name"]
  rules: string[]
  layout: string
  verify: string
}[]
