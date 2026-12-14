import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { loadRegistry } from "shadcn/registry"

import { LabIndex, LabPage } from "@/components/lab/chrome"
import { ReferenceShelf } from "@/components/lab/reference-shelf"
import { screens } from "@/components/lab/screens/catalog"
import { Foundations, LabInstall, StyleLab } from "@/components/style-lab"
import { ThemedImage } from "@/components/ui/themed-image"

export default async function Page() {
  const registry = await loadRegistry()
  const items = (registry.items ?? []).map(({ name, title }) => ({
    name,
    title,
  }))

  return (
    <LabPage
      href="/"
      title="Overview"
      command="npx shadcn@latest init https://ui.bridger.to"
      lead={
        <>
          React components built on UI SDK.
          <span className="mt-1.5 flex gap-4 sm:ms-4 sm:mt-0 sm:inline-flex">
            <a
              className="text-foreground underline decoration-brand underline-offset-4"
              href="/DESIGN.md"
            >
              Design guide
            </a>
            <a
              className="text-foreground underline decoration-brand underline-offset-4"
              href="/llms.txt"
            >
              For agents
            </a>
          </span>
        </>
      }
    >
      <div className="flex flex-col gap-8 pt-7 sm:gap-12 sm:pt-10">
        <section id="studies" className="scroll-mt-16">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm leading-relaxed">Screen studies</h2>
            <Link
              href="/screens"
              prefetch={false}
              className="inline-flex min-h-8 items-center gap-1 rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
            >
              All {screens.length} screens
              <ArrowUpRightIcon
                className="size-4 rtl:-scale-x-100"
                aria-hidden
              />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
            {screens
              .filter((screen) => "featured" in screen)
              .map(({ name, title, art }) => (
                <Link
                  href={"/screens/" + name}
                  prefetch={false}
                  key={name}
                  className="group flex min-w-0 flex-col gap-2.5 rounded-sm text-sm outline-none hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="relative aspect-3/2 overflow-hidden rounded-md bg-muted">
                    <ThemedImage
                      light={"/lab/art/" + art}
                      dark={"/lab/art/" + art}
                      width={540}
                      height={360}
                      alt=""
                      loading="eager"
                      fetchPriority={name === "photos" ? "high" : undefined}
                      outline={false}
                      className="absolute inset-0 size-full object-cover"
                    />
                  </span>
                  {title}
                </Link>
              ))}
          </div>
        </section>
        <LabIndex />
        <div>
          <p className="mb-3 text-sm leading-relaxed">Reference</p>
          <div className="-mx-3 divide-y">
            <ReferenceShelf id="foundations" title="Color, type and motion">
              <Foundations />
            </ReferenceShelf>
            <ReferenceShelf id="examples" title="Component gallery">
              <StyleLab />
            </ReferenceShelf>
            <ReferenceShelf id="install" title="Installation and registry">
              <div className="pt-3">
                <LabInstall items={items} />
              </div>
            </ReferenceShelf>
          </div>
        </div>
      </div>
    </LabPage>
  )
}
