export const screens = [
  {
    name: "product",
    art: "dusk",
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
        "Set Shift to zero and watch the mark flatten. Rename the print, then reset the sliders. The title stays. Save the JPEG and its Markdown note in the same folder.",
      ],
    ],
  },
  {
    name: "files",
    art: "lake",
    label: "Files",
    title: "File browser",
    profile: "Desktop",
    note: "Seven original paintings, two favorites. Use the arrow keys to inspect each painting at its full aspect ratio.",
    details: [
      [
        "Framing",
        "Use a square crop to recognize a file. In the inspector, contain the entire image in a fixed 3:2 frame. The actions below stay put as the orientation changes.",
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
    art: "ice",
    label: "Notes",
    title: "Studio assistant",
    profile: "Application",
    note: "Pull the paper stock, margins and cover choice out of the studio notes. Save the brief for the printer.",
    details: [
      [
        "Reading order",
        "Keep the prompt, search activity and finished work on the same start edge. Give the brief more space than the filenames.",
      ],
      [
        "Scrolling",
        "Give the thread the remaining height. Keep the composer outside the scroll area so a long answer cannot push it away.",
      ],
      [
        "Try it",
        "Search for “cover”, inspect the files and copy the result. Scroll up in the thread to see how to return to the latest message.",
      ],
    ],
  },
  {
    name: "settings",
    art: "sky-light",
    label: "Studio",
    title: "Workspace settings",
    profile: "Application",
    note: "Change the name on the studio’s proofs and choose which replies go to your inbox.",
    details: [
      [
        "Measure",
        "Use a 36rem container with 24px desktop gutters. The name and address share one start edge, even when the workspace name wraps.",
      ],
      [
        "Commit",
        "Group edits behind one Save button. Keep immediate switches outside the form and line them up with the first line of each label.",
      ],
      [
        "Try it",
        "Edit the name, change a notification, then discard the edit. Focus returns to the name field and the switch keeps its new value.",
      ],
    ],
  },
  {
    name: "records",
    art: "hudson",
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
        "At phone widths, move the invoice number and due date below the client. Preserve the amount and status columns.",
      ],
      [
        "Try it",
        "Select a single invoice. Compare the total and export label, then filter to Open. The new set starts with a clean selection.",
      ],
    ],
  },
  {
    name: "article",
    art: "valley-dark",
    label: "Essay",
    title: "Illustrated essay",
    profile: "Editorial",
    note: "A paper window, two paintings and a disagreement about where the sky ends.",
    details: [
      [
        "Measure",
        "Keep the introduction and essay in a 33rem column. Let the first painting extend beyond both edges. Apply Prose to the essay and its inline figure. Give the byline and Share button their own type and spacing.",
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
] as const
