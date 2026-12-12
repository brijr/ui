import Link from "next/link"
import { ArrowDownRightIcon } from "lucide-react"
import { ThemedImage } from "@/components/ui/themed-image"
import { screens } from "@/components/lab/screens/catalog"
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
          A React component library built on UI SDK. Start with the{" "}
          <a
            className="text-foreground underline decoration-brand underline-offset-4"
            href="/DESIGN.md"
          >
            design guide
          </a>{" "}
          or give your agent{" "}
          <a
            className="font-mono text-xs text-foreground underline decoration-brand underline-offset-4"
            href="/llms.txt"
          >
            /llms.txt
          </a>
          .
        </>
      }
    >
      <Link
        href="/screens"
        prefetch={false}
        className="group mt-8 flex flex-col gap-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="grid grid-cols-10 gap-0.5">
          {screens.map(({ name, art }) => (
            <span key={name} className="aspect-square overflow-hidden">
              <ThemedImage
                light={`/lab/art/${art}.jpg`}
                dark={`/lab/art/${art}.jpg`}
                alt=""
                width={180}
                height={180}
                outline={false}
                className="size-full object-cover"
              />
            </span>
          ))}
        </span>
        <span className="flex items-center gap-1.5 text-sm">
          <ArrowDownRightIcon
            strokeWidth={1.5}
            aria-hidden
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:-rotate-45 motion-safe:group-focus-visible:-rotate-45 rtl:-scale-x-100 rtl:motion-safe:group-hover:rotate-45 rtl:motion-safe:group-focus-visible:rotate-45"
          />
          Screen studies{" "}
          <span className="text-muted-foreground">
            {screens.length} working screens
          </span>
        </span>
      </Link>
      <LabIndex />
      <StyleLab />
      <LabInstall items={items} />
    </LabPage>
  )
}
