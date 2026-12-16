export const screens = [
  {
    name: "product",
    art: "dusk-small.webp",
    label: "Print",
    title: "Print editor",
    profile: "Editorial",
    note: "Cut a landscape into strips. Shift the horizon and save the new print with its production notes.",
    details: [
      [
        "Grid",
        "Split the page 8 and 4 on desktop, 7 and 5 on tablets, then stack on phones.",
      ],
      [
        "Preview",
        "The press mark and the JPEG share strip count and offsets. Arrow keys move one tick.",
      ],
      ["Try it", "Set Shift to zero, reset the sliders, then undo the reset."],
    ],
  },
  {
    name: "files",
    art: "lake-small.webp",
    label: "Files",
    title: "File browser",
    profile: "Desktop",
    note: "Seven original paintings, two favorites. Use the arrow keys to inspect each painting at its full aspect ratio.",
    details: [
      [
        "Framing",
        "Square crops in the list. The inspector shows the whole image in a fixed 3:2 frame.",
      ],
      [
        "Navigation",
        "One tab stop enters the list. Arrow keys move the selection and preview together.",
      ],
      [
        "Try it",
        "Move from ice.jpg to thistle.jpg, enlarge the portrait, then press Escape.",
      ],
    ],
  },
  {
    name: "agent",
    art: "ice-small.webp",
    label: "Notes",
    title: "Studio assistant",
    profile: "Application",
    note: "Pull the paper stock, margins and cover choice out of the studio notes. Save the brief for the printer.",
    details: [
      [
        "Reading order",
        "The prompt, search activity and brief share one start edge.",
      ],
      ["Scrolling", "The thread scrolls. The composer stays put below it."],
      [
        "Try it",
        "Search for “cover”, stop the search, then retry it. Your draft stays.",
      ],
    ],
  },
  {
    name: "settings",
    art: "sky-light-small.webp",
    label: "Studio",
    title: "Workspace settings",
    profile: "Application",
    note: "Change the name on the studio’s proofs and choose which replies go to your inbox.",
    details: [
      [
        "Measure",
        "A 36rem column with 24px gutters. The address stacks under its label on phones.",
      ],
      [
        "Commit",
        "One Save button for edits. Switches apply at once, outside the form.",
      ],
      [
        "Try it",
        "Edit the name and discard it. Save with ⌘ Enter or Ctrl Enter, then undo.",
      ],
    ],
  },
  {
    name: "records",
    art: "hudson-small.webp",
    label: "Bills",
    title: "Invoice table",
    profile: "Application",
    note: "Find the open invoices for December. Check the total and export just the ones you need.",
    details: [
      [
        "Alignment",
        "Amounts use tabular numerals and line up with their header and total.",
      ],
      [
        "Reflow",
        "On phones, invoice and due date move under the client. Amounts stay whole.",
      ],
      [
        "Try it",
        "Filter to Open, then press Amount three times to restore the order.",
      ],
    ],
  },
  {
    name: "article",
    art: "valley-dark-small.webp",
    label: "Essay",
    title: "Illustrated essay",
    profile: "Editorial",
    note: "A paper window, two paintings and a disagreement about where the sky ends.",
    details: [
      [
        "Measure",
        "The essay runs in a 33rem column. The first painting breaks out past both edges.",
      ],
      [
        "Captions",
        "Title and plate number share a baseline, 8px under the image.",
      ],
      [
        "Try it",
        "Open a painting full size. Escape returns you to the same place.",
      ],
    ],
  },
  {
    name: "photos",
    art: "salt-small.webp",
    featured: true,
    label: "Photos",
    title: "Photo library",
    profile: "Desktop",
    note: "Develop a photograph, compare the original and export a full-resolution JPEG.",
    details: [
      [
        "Library",
        "Bridger’s photographs and the print archive. Imports stay in this tab.",
      ],
      ["Proof", "The preview, histogram and export all use the same edit."],
      ["Try it", "Crop to a square, compare with the original, then export."],
    ],
  },
  {
    name: "issues",
    art: "thistle-small.webp",
    featured: true,
    label: "Issues",
    title: "Agent issues",
    profile: "Application",
    note: "Assign a task, set its acceptance criteria and follow the handoff through review.",
    details: [
      [
        "Queue",
        "Status and agent stay visible. Arrow keys move through the queue.",
      ],
      ["Handoff", "Each issue has a short brief and its own activity log."],
      ["Try it", "Create an issue, assign an agent and move it into review."],
    ],
  },
  {
    name: "kit",
    art: "alps-small.webp",
    featured: true,
    label: "Kit",
    title: "Kit landing page",
    profile: "Editorial",
    note: "Explore brijr/ui through a live component example and copy the installation command.",
    details: [
      ["Proof", "The real controls and source are the product illustration."],
      ["Density", "Both headline lines share a size. The second is muted."],
      ["Try it", "Switch examples and copy the matching command."],
    ],
  },
  {
    name: "docs",
    art: "harbor-small.webp",
    featured: true,
    label: "Docs",
    title: "Framework docs",
    profile: "Application",
    note: "Build a small agent with Relay, a sample TypeScript framework. Inspect a local run step by step.",
    details: [
      [
        "Navigation",
        "Each chapter has its own link. Search filters the index.",
      ],
      ["Examples", "Runs locally. No packages, model or credentials needed."],
      ["Try it", "Run the example with an urgent message and copy the code."],
    ],
  },
] as const
