import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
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
      title="Overview"
      command="npx shadcn@latest init https://ui.bridger.to"
      lead={
        <>
          React components built on UI SDK. Read the{" "}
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
      <nav
        aria-label="Quick links"
        className="mt-4 flex flex-wrap items-center gap-3"
      >
        <Button size="sm" render={<a href="#components" />}>
          Components
        </Button>
        <Button
          size="sm"
          variant="outline"
          render={<Link href="/examples" prefetch={false} />}
        >
          Examples
        </Button>
        <Button size="sm" variant="ghost" render={<a href="#install" />}>
          Install
        </Button>
      </nav>
      <section id="studies" className="scroll-mt-16 pt-7 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base">Screen studies</h2>
          <Link
            href="/screens"
            prefetch={false}
            className="inline-flex min-h-11 items-center gap-1 rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            All {screens.length} screens{" "}
            <ArrowUpRightIcon className="size-4 rtl:-scale-x-100" aria-hidden />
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
                className="group flex min-w-0 flex-col gap-2 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="relative aspect-3/2 overflow-hidden bg-muted">
                  <ThemedImage
                    light={"/lab/art/" + art}
                    dark={"/lab/art/" + art}
                    width={400}
                    height={300}
                    alt=""
                    loading="eager"
                    fetchPriority={name === "photos" ? "high" : undefined}
                    outline={false}
                    className="absolute inset-0 size-full object-cover"
                  />
                </span>
                <span className="flex items-center justify-between gap-1 text-sm group-hover:underline group-hover:underline-offset-4">
                  {title}
                  <ArrowUpRightIcon
                    aria-hidden
                    className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover:rotate-45 motion-safe:group-focus-visible:rotate-45 rtl:-scale-x-100"
                  />
                </span>
              </Link>
            ))}
        </div>
      </section>
      <LabIndex />
      <StyleLab />
      <LabInstall items={items} />
    </LabPage>
  )
}
