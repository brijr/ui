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
    use: ["button", "link"],
    when: "Run an action or go somewhere.",
    do: "Use Button for the action and Link for the destination. Return the action promise to keep pending feedback on the trigger.",
    avoid:
      "Nesting a link and a button or replacing the button while it is pending.",
  },
  {
    use: ["field", "input", "input-group"],
    when: "Collect a named value.",
    do: "Let Field supply the label, hint and error. Use InputGroup for an attached action or unit.",
    avoid:
      "A placeholder as the only label, or a second border around a grouped input.",
  },
  {
    use: ["checkbox", "switch", "radio-group"],
    when: "Collect a choice.",
    do: "Use Checkbox for independent selections, Switch for an immediate setting and RadioGroup for one choice from a short list.",
    avoid: "Treating a mixed parent checkbox as a third submitted choice.",
  },
  {
    use: ["select", "combobox", "autocomplete", "token-input"],
    when: "The choices need more room or search.",
    do: "Use Select for a fixed list, Combobox for filtering known values, Autocomplete for suggested free text and TokenInput for inline references.",
    avoid: "Rejecting typed text in a field that promises free entry.",
  },
  {
    use: ["tabs", "segmented-control", "toggle-group"],
    when: "Change what a region shows.",
    do: "Use Tabs for related panels, SegmentedControl for a single view setting and ToggleGroup for grouped tools. Give server-rendered tabs a default value.",
    avoid: "A row of unrelated buttons with no selected state.",
  },
  {
    use: ["dialog", "alert-dialog", "sheet", "drawer"],
    when: "Focus on a task and return.",
    do: "Use Dialog for a focused edit, AlertDialog for a blocking decision, Sheet for a side panel and Drawer for a draggable surface. Return focus to the trigger.",
    avoid: "Nesting buttons in triggers. Use render to share one element.",
  },
  {
    use: ["overlay-host", "toast"],
    when: "Report the result of an action outside its form.",
    do: "Mount one OverlayHost near the application root for the shared toast service.",
    avoid:
      "Adding another host to each route or hiding a field error in a toast.",
  },
  {
    use: ["auto-height", "file-input", "prompt-input"],
    when: "The number of rows changes.",
    do: "Keep the resizing region mounted. The file list and composer handle their own height. Use AutoHeight for custom rows.",
    avoid: "Animating the entire page or duplicating the list transition.",
  },
  {
    use: ["conversation", "message", "markdown", "prompt-input"],
    when: "Stream a reply.",
    do: "Keep the composer reachable. Announce the completed message once and let the reader scroll away.",
    avoid: "Putting streamed text in a live region.",
  },
]

const exampleSource =
  "https://github.com/brijr/ui/blob/main/components/lab/examples"

function imports(source: string) {
  return Array.from(
    new Set(
      Array.from(
        source.matchAll(/from ["']@\/components\/ui\/([\w-]+)["']/g),
        (m) => m[1]
      )
    )
  ).sort()
}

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
  return {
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
  })
}
