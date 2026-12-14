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
        "Line up the imprint with the print and the instructions with the controls. Split the page 8 and 4 on desktop, 7 and 5 on tablets, then stack on phones.",
      ],
      [
        "Preview",
        "The press mark and the JPEG use the same strip count and offsets. The crop stays fixed. The ticks mark two strips or five percentage points. Arrow keys move one unit.",
      ],
      [
        "Try it",
        "Set Shift to zero and watch the mark flatten. Rename the print, then reset the sliders. The title stays. Press the same button to undo the reset. A long caption wraps under its first letter, clear of the plate number. Save the JPEG and its Markdown note in the same folder.",
      ],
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
        "Use a square crop to recognize a file. In the inspector, contain the entire image in a fixed 3:2 frame. The actions below stay put as the orientation changes. On phones the download icon keeps its accessible name.",
      ],
      [
        "Navigation",
        "One tab stop enters the list. Arrow keys change the selection and preview together. The inspector moves below the list on narrow screens.",
      ],
      [
        "Try it",
        "Move from ice.jpg to thistle.jpg. Enlarge the portrait, then press Escape to return to the preview.",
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
        "Keep the prompt, search activity and finished work on the same start edge. Give the brief more space than the filenames. Put the cover thumbnail at the far edge so all section titles line up.",
      ],
      [
        "Scrolling",
        "Give the thread the remaining height. Keep the composer outside the scroll area so a long answer cannot push it away.",
      ],
      [
        "Try it",
        "Search for “cover”, inspect the files and copy the result. Stop a search and type a new question. Retry the stopped search and the draft stays in place.",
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
        "Use a 36rem container with 24px desktop gutters. Keep the studio image beside the title when the name wraps. Stack the delivery address below its label on phones.",
      ],
      [
        "Commit",
        "Group edits behind one Save button. Keep immediate switches outside the form and line them up with the first line of each label.",
      ],
      [
        "Try it",
        "Edit the name, change a notification, then discard the edit. Focus returns to the name field and the switch keeps its new value. Save a new name with ⌘ Enter or Ctrl Enter, then undo the save.",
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
        "Line up the amount header, last digits and total. Use tabular numerals and two decimal places so values stay comparable.",
      ],
      [
        "Reflow",
        "Move invoice and due date below the client on phones. Below 24rem of table width, place status under the amount. Keep the full amount visible.",
      ],
      [
        "Try it",
        "Select a single invoice. Compare the total and export label, then filter to Open. The new set starts with a clean selection. Press Amount three times to return to the original order.",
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
        "Keep the introduction and essay in a 33rem column. Give the introduction 24px leading for multi-line reading. Let the first painting extend beyond both edges. Apply Prose to the essay and its inline figure. Give the byline and Share button their own type and spacing.",
      ],
      [
        "Captions",
        "Keep the title and plate number on one baseline, 8px below the image. The caption belongs to the picture even when the text wraps.",
      ],
      [
        "Try it",
        "Open either painting at full size. Escape returns you to the same place in the essay.",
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
        "Start with Bridger’s photographs and the print archive. Imported images stay in this tab.",
      ],
      [
        "Proof",
        "The histogram samples the edited pixels. The preview and export use the same rotation, center crop and color adjustments.",
      ],
      [
        "Try it",
        "Use Photo details to put Salt Flats in a new album and filter by it. Crop to a square, compare the original, then export.",
      ],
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
        "Keep status and agent assignment visible while scanning the work. Use the arrow keys to move through the queue. On narrow screens, press Enter to open the focused issue.",
      ],
      [
        "Handoff",
        "Each issue owns a short brief and a local activity record. Copy the brief for an agent or download the filtered queue.",
      ],
      [
        "Try it",
        "Create an issue, assign an agent, then move it into review. Find it by ID.",
      ],
    ],
  },
  {
    name: "kit",
    art: "dolomite-small.webp",
    featured: true,
    label: "Kit",
    title: "Kit landing page",
    profile: "Editorial",
    note: "Explore brijr/ui through a live component example and copy the installation command.",
    details: [
      [
        "Proof",
        "Use the real controls and source as the product illustration.",
      ],
      [
        "Density",
        "Keep both headline lines at the same size and weight. Mute the second line and keep the working example within reach.",
      ],
      [
        "Try it",
        "Switch examples and copy the matching command. Open the related lab for the rest of its states.",
      ],
    ],
  },
  {
    name: "docs",
    art: "beach-small.webp",
    featured: true,
    label: "Docs",
    title: "Framework docs",
    profile: "Application",
    note: "Build a small agent with Relay, a sample TypeScript framework. Inspect a local run step by step.",
    details: [
      [
        "Navigation",
        "Link each chapter directly and let search filter the chapter index.",
      ],
      [
        "Examples",
        "The examples use a small local implementation. No package installation, remote model or credentials are required.",
      ],
      [
        "Try it",
        "Run the example with an urgent message, inspect the result and copy the implementation.",
      ],
    ],
  },
] as const
