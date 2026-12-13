import { readFile } from "node:fs/promises"
import path from "node:path"
import { screenInstall } from "@/components/lab/screens/install"
import { screens } from "@/components/lab/screens/catalog"

export function readScreenSource(name: (typeof screens)[number]["name"]) {
  return readFile(
    path.join(process.cwd(), "components/lab/screens", name + ".tsx"),
    "utf8"
  )
}

export function importedParts(source: string) {
  return [
    ...new Set(
      Array.from(
        source.matchAll(/from ["']@\/components\/ui\/([\w-]+)["']/g),
        (m) => m[1]
      )
    ),
  ].sort()
}

type Screen = (typeof screens)[number]

export async function screenBlock(screen: Screen, includeSource = true) {
  const { name, title, note, profile } = screen
  const source = await readScreenSource(name)
  const install = screenInstall(name)
  const file = "screens/" + name + ".tsx"
  return {
    name: "screen-" + name,
    type: "registry:block",
    title,
    description: note,
    dependencies: source.includes('from "lucide-react"')
      ? ["lucide-react"]
      : [],
    registryDependencies: importedParts(source).map(
      (part) => "brijr/ui/" + part
    ),
    files: [
      {
        type: "registry:component",
        path: "components/" + file,
        target: "@components/" + file,
        ...(includeSource
          ? { content: portableSource(name, source, profile !== "Editorial") }
          : {}),
      },
    ],
    meta: install,
    ...(install.assets
      ? {
          docs:
            "Install the sample artwork from your project root with " +
            install.assets.command,
        }
      : {}),
  }
}

// The lab owns the outer viewport and navigation. Installed workspaces need
// a height of their own, without clearance for the lab's floating controls.
function portableSource(
  name: Screen["name"],
  source: string,
  workspace: boolean
) {
  let code = source.replaceAll(
    /\/lab\/(art|screens)\//g,
    "/brijr/" + name + "/"
  )
  if (name === "kit") {
    // Navigation still belongs to the public kit. The SVG uses local artwork.
    code = code.replaceAll(
      /href=(\{?)"\/(?!brijr\/)/g,
      'href=$1"https://ui.bridger.to/'
    )
  }
  if (!workspace) return code
  const view = code.match(/export default function (\w+)\(/)?.[1]
  if (!view) throw new Error("Missing screen export in " + name)
  return (
    code.replace("export default function " + view, "function " + view) +
    `
export default function ${view}Screen() {
  return (
    <div className="relative flex h-dvh min-w-0 flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <${view} />
    </div>
  )
}
`
  )
}
