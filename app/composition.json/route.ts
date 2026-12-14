import { workflows } from "@/components/lab/screens/workflows"
import { decisions } from "@/components/lab/screens/decisions"
import { importedParts as imports } from "@/app/screens/source"
import { screenInstall } from "@/components/lab/screens/install"
import { readFile } from "node:fs/promises"
import { loadRegistry } from "shadcn/registry"
import { labEntries, labGroups } from "@/components/lab/entries"
import { exampleGroups } from "@/components/lab/examples"
import { screens } from "@/components/lab/screens/catalog"
import { sectionId } from "@/components/lab/section"

export const dynamic = "force-static"

const site = "https://ui.bridger.to"

// These choices describe behavior. Keep them separate from installation
// dependencies and from the parts a particular example happens to import.
const rules = [
  {
    id: "action",
    use: ["button", "link"],
    when: "Run an action or go somewhere.",
    do: "Use Button for the action and Link for the destination. Return the action promise to keep pending feedback on the trigger.",
    avoid:
      "Nesting a link and a button or replacing the button while it is pending.",
  },
  {
    id: "field",
    use: ["field", "input", "input-group"],
    when: "Collect a named value.",
    do: "Let Field supply the label, hint and error. Use InputGroup for an attached action or unit.",
    avoid:
      "A placeholder as the only label, or a second border around a grouped input.",
  },
  {
    id: "choice",
    use: ["checkbox", "switch", "radio-group"],
    when: "Collect a choice.",
    do: "Use Checkbox for independent selections, Switch for an immediate setting and RadioGroup for one choice from a short list. For a boolean Checkbox field store value === true. A mixed parent can also report indeterminate.",
    avoid: "Treating a mixed parent checkbox as a third submitted choice.",
  },
  {
    id: "search",
    use: ["select", "combobox", "autocomplete", "token-input"],
    when: "The choices need more room or search.",
    do: "Use Select for a fixed list, Combobox for filtering known values, Autocomplete for suggested free text and TokenInput for inline references.",
    avoid: "Rejecting typed text in a field that promises free entry.",
  },
  {
    id: "view",
    use: ["tabs", "segmented-control", "toggle-group"],
    when: "Change what a region shows.",
    do: "Use Tabs for related panels, SegmentedControl for a single view setting and ToggleGroup for grouped tools. Give server-rendered tabs a default value.",
    avoid: "A row of unrelated buttons with no selected state.",
  },
  {
    id: "overlay",
    use: ["dialog", "alert-dialog", "sheet", "drawer"],
    when: "Focus on a task and return.",
    do: "Use Dialog for a focused edit, AlertDialog for a blocking decision, Sheet for a side panel and Drawer for a draggable surface. Return focus to the trigger.",
    avoid: "Nesting buttons in triggers. Use render to share one element.",
  },
  {
    id: "feedback",
    use: ["overlay-host", "toast"],
    when: "Report the result of an action outside its form.",
    do: "Mount one OverlayHost near the application root for the shared toast service.",
    avoid:
      "Adding another host to each route or hiding a field error in a toast.",
  },
  {
    id: "resize",
    use: ["auto-height", "file-input", "prompt-input"],
    when: "The number of rows changes.",
    do: "Keep the resizing region mounted. The file list and composer handle their own height. Use AutoHeight for custom rows.",
    avoid: "Animating the entire page or duplicating the list transition.",
  },
  {
    id: "stream",
    use: ["conversation", "message", "markdown", "prompt-input"],
    when: "Stream a reply.",
    do: "Keep the composer reachable. Announce the completed message once and let the reader scroll away.",
    avoid: "Putting streamed text in a live region.",
  },
  {
    id: "collection",
    use: ["listbox", "table", "tree", "checkbox", "pagination"],
    when: "Inspect a collection or apply a batch action.",
    do: "Listbox changes one preview by arrow key. Use Tree for nested selection. Use Table with independent checkboxes for a batch. Define the select-all scope before adding Pagination.",
    avoid:
      "Interactive controls inside an option, submitting hidden rows in a visible-only batch or using row indices as keys.",
  },
  {
    id: "cart",
    use: ["table", "number-input", "ledger", "alert-dialog"],
    when: "Edits belong to an order that spans searches.",
    do: "Key quantities by ID. Filter the view only. Name hidden lines beside the total and use every nonzero line for review, submission and receipt. Cancel back to the intact filter and quantities.",
    avoid:
      "Clearing edits on sort or quietly charging for items absent from the review.",
  },
  {
    id: "filter",
    use: [
      "input-group",
      "segmented-control",
      "listbox",
      "empty",
      "auto-height",
    ],
    when: "Filter a review queue until the last item leaves.",
    do: "Keep search and filters mounted. Store notes by ID above the results. Keep the inspector stable and return focus to the next option or the recovery action.",
    avoid:
      "Keying the entire screen by query or leaving focus on the document body.",
  },
  {
    id: "commit",
    use: ["alert-dialog", "button", "toast", "alert"],
    when: "Commit a change that affects other records.",
    do: "Name the set and consequence in the confirmation. Use undo for reversible edits. Keep persistent failures beside the affected work.",
    avoid:
      "Confirming a different set than the one the person reviewed, or using a toast as the only recovery path.",
  },
  {
    id: "tools",
    use: [
      "command",
      "dropdown-menu",
      "context-menu",
      "menubar",
      "toolbar",
      "toggle",
    ],
    when: "Offer actions on an item or canvas.",
    do: "Keep frequent tools in a toolbar. Toggle a persistent mode. Use DropdownMenu for occasional actions, Command for search and Menubar for desktop command groups.",
    avoid: "Hiding the only path to an action in a context menu.",
  },
  {
    id: "context",
    use: ["popover", "hover-card", "tooltip", "kbd", "copy-button"],
    when: "Provide context at the point of use.",
    do: "Use Tooltip to name a shortcut, HoverCard for an optional preview and Popover for interactive content. Put CopyButton beside the value. Show only working shortcuts in Kbd.",
    avoid:
      "Putting required information or a focusable action inside a tooltip.",
  },
  {
    id: "progress",
    use: ["spinner", "skeleton", "progress", "meter", "alert"],
    when: "Show work in progress or a measured limit.",
    do: "Reserve known geometry with Skeleton, use Spinner for an unknown wait and Progress for completed work. Meter describes a measurement within a range. Keep errors readable inline.",
    avoid:
      "Inventing a percentage or replacing the focused control on every update.",
  },
  {
    id: "values",
    use: [
      "date-picker",
      "date-input",
      "calendar",
      "time-input",
      "number-input",
      "slider",
      "color-picker",
      "rating",
    ],
    when: "Set a precise value or explore a range.",
    do: "Pair Slider with NumberInput for precise adjustments. Use ColorPicker for color and Rating for a finite opinion scale. Prefer DateInput for typing, Calendar for visible comparison and DatePicker when space is scarce. Collect time separately.",
    avoid:
      "Silently changing units, rounding money during entry or treating a calendar date as a UTC instant.",
  },
  {
    id: "draft",
    use: [
      "label",
      "field",
      "textarea",
      "password-input",
      "input-otp",
      "button",
    ],
    when: "Submit an editable draft.",
    do: "Use Field for the label, description and error. Use Textarea for a note, PasswordInput for a secret and InputOTP for a one-time code. Use Label alone only when the association is explicit. Keep the draft until success.",
    avoid:
      "A label that targets a wrapper, a pending button that disappears or a retry that clears the input.",
  },
  {
    id: "navigate",
    use: [
      "site-header",
      "mobile-nav",
      "navigation-menu",
      "breadcrumb",
      "sidebar",
      "skip-link",
      "theme-toggle",
      "link",
    ],
    when: "Navigate a site or a workspace.",
    do: "Use SiteHeader and NavigationMenu for destinations, MobileNav for the compact equivalent and Sidebar for persistent workspace navigation. Give SkipLink a real main target. Use Breadcrumb for ancestry. Keep ThemeToggle reachable at both widths.",
    avoid:
      "Duplicating active tab stops in hidden navigation or using breadcrumbs as a history stack.",
  },
  {
    id: "panes",
    use: ["resizable", "scroll-area", "drawer", "sheet", "separator"],
    when: "Fit a list and an inspector into one viewport.",
    do: "Give the flex chain min-h-0 and each panel one scroll owner. Use Resizable for adjustable panes and Separator for a static boundary. Keep selection above the mobile Drawer or Sheet.",
    avoid:
      "Nested scroll areas that move the whole shell or two live copies of a form.",
  },
  {
    id: "media",
    use: [
      "themed-image",
      "aspect-ratio",
      "image-cropper",
      "lightbox",
      "carousel",
      "video",
      "marquee",
    ],
    when: "Inspect media without moving neighboring controls.",
    do: "Reserve the ratio. Use a thumbnail for recognition, Lightbox to inspect the original, ImageCropper for a committed crop and Carousel for a sequence. Use ThemedImage for art direction and Video for playback.",
    avoid:
      "Cropping an inspection view or using Marquee for information someone must read.",
  },
  {
    id: "paired-type",
    use: [
      "prose",
      "card",
      "field",
      "dialog",
      "alert-dialog",
      "sheet",
      "drawer",
    ],
    when: "A second line supports a heading, name or field label.",
    do: "Use the supplied title and description parts in cards and overlays. For custom pairs, set one size, weight, tracking and line height on the parent. Use text-foreground first and text-muted-foreground for context. Check 4.5:1 in both themes.",
    avoid:
      "Dimming a whole group with opacity or relying on color alone to communicate state.",
  },
  {
    id: "article",
    use: ["prose", "code-block", "share-button", "link", "copy-button"],
    when: "Publish a document with reusable code.",
    do: "Give Prose the reading column. Keep ShareButton outside it. Bind CodeBlock and CopyButton to the same raw string and Link to the exact section.",
    avoid: "Copying syntax markup or letting one long line widen the page.",
  },
  {
    id: "summary",
    use: ["badge", "avatar", "card", "timeline", "ledger", "chart", "table"],
    when: "Explain state, sequence or magnitude.",
    do: "Pair Avatar with a name and Badge with an explicit status. Use Timeline for events, Ledger for line items and Chart for trends. Give exact comparisons a Table. Use Card only for an independent group.",
    avoid:
      "Relying on color alone or giving every row a separate raised surface.",
  },
  {
    id: "activity",
    use: [
      "accordion",
      "collapsible",
      "chat",
      "conversation",
      "message",
      "prompt-input",
    ],
    when: "Show supporting detail alongside a response.",
    do: "Use the Chat composition for a full turn. Collapse independent tool details with Collapsible and use Accordion for related sections. Keep the result accessible after the activity closes.",
    avoid:
      "Remounting the composer, forcing scroll to the bottom or hiding the only copy of an error.",
  },
]

const exampleSource =
  "https://github.com/brijr/ui/blob/main/components/lab/examples"

async function recipe(
  folder: "screens" | "examples",
  name: string,
  title: string
) {
  const screen = folder === "screens"
  const parts = imports(
    await readFile(`components/lab/${folder}/${name}.tsx`, "utf8")
  )
  const page = screen ? `${site}/screens/${name}` : `${site}/examples#${name}`
  const reference = screen && screens.find((s) => s.name === name)
  const required =
    parts.includes("toast") && !parts.includes("overlay-host")
      ? [...parts, "overlay-host"]
      : parts
  return {
    name,
    kind: screen ? "screen" : "example",
    ...(reference
      ? {
          ...screenInstall(reference.name),
          decision: decisions[reference.name],
          profile: reference.profile,
          purpose: reference.note,
          check: reference.details[2][1],
        }
      : { install: required.map((part) => "@brijr/" + part) }),
    title,
    page,
    source: screen ? page + "/source" : `${exampleSource}/${name}.tsx`,
    parts,
  }
}

export async function GET() {
  const { items = [] } = await loadRegistry()
  const recipes = await Promise.all([
    ...exampleGroups
      .flatMap((group) => group.columns.flat())
      .map(({ name, title }) => recipe("examples", name, title)),
    ...screens.map(({ name, title }) => recipe("screens", name, title)),
  ])
  const components = await Promise.all(
    labEntries.map(async (entry) => {
      const { name, title } = entry
      const item = items.find(
        (item) => item.name === name && item.type === "registry:ui"
      )
      if (!item && !entry.parts)
        throw new Error("Missing registry item for " + name)
      const source = await readFile(`components/lab/demos/${name}.tsx`, "utf8")
      const page = site + "/lab/" + name
      return {
        name,
        title,
        page,
        snippets: site + "/snippets/" + name + ".json",
        category:
          labGroups.find((group) => group.entries.includes(entry))?.title ??
          "Composition",
        purpose: entry.description ?? item?.description,
        registry: item ? site + "/r/" + name + ".json" : null,
        install: (entry.parts ?? [name]).map((part) => "@brijr/" + part),
        dependencies:
          item?.registryDependencies?.map((dep) =>
            dep.replace(/^brijr\/ui\//, "")
          ) ?? [],
        choices: rules
          .filter((rule) => rule.use.includes(name))
          .map((rule) => rule.id),
        screens: recipes
          .filter(
            (recipe) => recipe.kind === "screen" && recipe.parts.includes(name)
          )
          .map((recipe) => recipe.name),
        demoParts: imports(source),
        sections: Array.from(
          source.matchAll(/<Demo\s+[^>]*?\btitle="([^"]+)"/g),
          (m) => sectionId(m[1])
        ),
      }
    })
  )
  return Response.json({
    version: 1,
    guide: site + "/DESIGN.md",
    components,
    recipes,
    rules,
    workflows,
  })
}
