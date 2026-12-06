import { loadRegistry } from "shadcn/registry"

import { LabIndex, LabPage } from "@/components/lab/chrome"
import { LabInstall, StyleLab } from "@/components/style-lab"

export default async function Page() {
  const registry = await loadRegistry()
  const items = (registry.items ?? []).map((item) => ({
    name: item.name,
    title: item.title,
  }))

  return (
    <LabPage
      href="/"
      title="brijr/ui"
      command="npx shadcn@latest init https://ui.bridger.to"
      lead={
        <>
          Style lab and shadcn registry built on UI SDK. Run the command above
          to set up tokens and the{" "}
          <code className="font-mono text-xs text-foreground">@brijr</code>{" "}
          namespace, or read{" "}
          <a
            className="font-mono text-xs text-foreground underline decoration-brand underline-offset-4"
            href="/llms.txt"
          >
            /llms.txt
          </a>{" "}
          for agent instructions.
        </>
      }
    >
      <LabIndex />
      <StyleLab />
      <LabInstall items={items} />
    </LabPage>
  )
}
