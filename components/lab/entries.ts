export type LabEntry = {
  name: string
  title: string
  /** Popup components whose first example can be held open with the pin. */
  pin?: boolean
  /** For an example, which has no registry item to describe it. */
  description?: string
  /** For an example built from several components: the ones to install. */
  parts?: string[]
  /** Fills the window like the app it shows, under a slim title bar. */
  fill?: boolean
}

export type LabGroup = { title: string; entries: LabEntry[] }

/**
 * Every component page, in the order the navigation shows them. It names no
 * components, so the navigation can list them all without loading them.
 * `lab-demo.tsx` maps each name to its page.
 */
export const labGroups: LabGroup[] = [
  {
    title: "Actions",
    entries: [
      { name: "button", title: "Button" },
      { name: "copy-button", title: "Copy Button" },
      { name: "toggle", title: "Toggle" },
      { name: "toggle-group", title: "Toggle Group" },
      { name: "toolbar", title: "Toolbar" },
    ],
  },
  {
    title: "Forms",
    entries: [
      { name: "autocomplete", title: "Autocomplete", pin: true },
      { name: "calendar", title: "Calendar" },
      { name: "checkbox", title: "Checkbox" },
      { name: "color-picker", title: "Color Picker" },
      { name: "combobox", title: "Combobox", pin: true },
      { name: "date-input", title: "Date Input" },
      { name: "date-picker", title: "Date Picker", pin: true },
      { name: "field", title: "Field" },
      { name: "file-input", title: "File Input" },
      { name: "image-cropper", title: "Image Cropper" },
      { name: "input", title: "Input" },
      { name: "input-group", title: "Input Group" },
      { name: "input-otp", title: "Input OTP" },
      { name: "label", title: "Label" },
      { name: "listbox", title: "Listbox" },
      { name: "number-input", title: "Number Input" },
      { name: "password-input", title: "Password Input" },
      { name: "radio-group", title: "Radio Group" },
      { name: "rating", title: "Rating" },
      { name: "segmented-control", title: "Segmented Control" },
      { name: "select", title: "Select", pin: true },
      { name: "slider", title: "Slider" },
      { name: "switch", title: "Switch" },
      { name: "textarea", title: "Textarea" },
      { name: "time-input", title: "Time Input" },
      { name: "token-input", title: "Token Input" },
    ],
  },
  {
    title: "Overlays",
    entries: [
      { name: "alert-dialog", title: "Alert Dialog" },
      { name: "dialog", title: "Dialog" },
      { name: "drawer", title: "Drawer" },
      { name: "hover-card", title: "Hover Card", pin: true },
      { name: "overlay-host", title: "Overlay Host" },
      { name: "popover", title: "Popover", pin: true },
      { name: "sheet", title: "Sheet" },
      { name: "tooltip", title: "Tooltip", pin: true },
    ],
  },
  {
    title: "Menus",
    entries: [
      { name: "command", title: "Command" },
      { name: "context-menu", title: "Context Menu" },
      { name: "dropdown-menu", title: "Dropdown Menu", pin: true },
      { name: "menubar", title: "Menubar", pin: true },
    ],
  },
  {
    title: "Navigation",
    entries: [
      { name: "breadcrumb", title: "Breadcrumb" },
      { name: "navigation-menu", title: "Navigation Menu", pin: true },
      { name: "pagination", title: "Pagination" },
      { name: "sidebar", title: "Sidebar" },
      { name: "tabs", title: "Tabs" },
      { name: "tree", title: "Tree" },
    ],
  },
  {
    title: "Feedback",
    entries: [
      { name: "alert", title: "Alert" },
      { name: "empty", title: "Empty" },
      { name: "meter", title: "Meter" },
      { name: "progress", title: "Progress" },
      { name: "skeleton", title: "Skeleton" },
      { name: "spinner", title: "Spinner" },
      { name: "toast", title: "Toast" },
    ],
  },
  {
    title: "Data display",
    entries: [
      { name: "avatar", title: "Avatar" },
      { name: "badge", title: "Badge" },
      { name: "carousel", title: "Carousel" },
      { name: "chart", title: "Chart" },
      { name: "kbd", title: "Kbd" },
      { name: "ledger", title: "Ledger" },
      { name: "table", title: "Table" },
      { name: "timeline", title: "Timeline" },
    ],
  },
  {
    title: "Layout",
    entries: [
      { name: "accordion", title: "Accordion" },
      { name: "aspect-ratio", title: "Aspect Ratio" },
      { name: "auto-height", title: "Auto Height" },
      { name: "card", title: "Card" },
      { name: "collapsible", title: "Collapsible" },
      { name: "resizable", title: "Resizable" },
      { name: "scroll-area", title: "Scroll Area" },
      { name: "separator", title: "Separator" },
    ],
  },
  {
    title: "Website",
    entries: [
      { name: "lightbox", title: "Lightbox" },
      { name: "link", title: "Link" },
      { name: "marquee", title: "Marquee" },
      { name: "mobile-nav", title: "Mobile Nav" },
      { name: "prose", title: "Prose" },
      { name: "share-button", title: "Share Button" },
      { name: "site-header", title: "Site Header" },
      { name: "skip-link", title: "Skip Link" },
      { name: "theme-toggle", title: "Theme Toggle" },
      { name: "themed-image", title: "Themed Image" },
      { name: "video", title: "Video" },
    ],
  },
  {
    title: "AI",
    entries: [
      { name: "code-block", title: "Code Block" },
      { name: "conversation", title: "Conversation" },
      { name: "markdown", title: "Markdown" },
      { name: "message", title: "Message" },
      { name: "prompt-input", title: "Prompt Input" },
    ],
  },
]

/** Screens built from several components. */
export const labExamples: LabEntry[] = [
  {
    name: "chat",
    title: "Chat",
    fill: true,
    description:
      "Try a simulated conversation. Stop a reply, edit a message or attach a file.",
    parts: [
      "conversation",
      "message",
      "markdown",
      "prompt-input",
      "copy-button",
      "empty",
      "input-group",
    ],
  },
]

export const labEntries = [
  ...labGroups.flatMap((group) => group.entries),
  ...labExamples,
]

export function getLabEntry(name: string) {
  return labEntries.find((entry) => entry.name === name)
}
