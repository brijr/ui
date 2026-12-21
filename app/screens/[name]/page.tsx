import { screenInstall } from "@/components/lab/screens/install"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import s from "@/components/lab/page.module.css"
import { ExampleActions } from "@/components/lab/example-tile"
import { screens } from "@/components/lab/screens/catalog"
import {
  WorkspaceKeyboard,
  Settings,
  Files,
  Agent,
  Records,
  Product,
  Photos,
  Issues,
  Kit,
  Docs,
} from "./views"
import Article from "@/components/lab/screens/article"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { readScreenSource } from "../source"
import { StateMenu } from "./state"

const views = {
  photos: Photos,
  issues: Issues,
  kit: Kit,
  docs: Docs,

  settings: Settings,
  files: Files,
  agent: Agent,
  records: Records,
  product: Product,
  article: Article,
}
type Props = { params: Promise<{ name: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return screens.map(({ name }) => ({ name }))
}

async function getScreen({ params }: Props) {
  const { name } = await params
  return screens.find((item) => item.name === name) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const { title, note } = await getScreen(props)
  return { title, description: note }
}

export default async function Screen(props: Props) {
  const screen = await getScreen(props)
  const { name, title } = screen
  const index = screens.indexOf(screen)
  const next = screens[(index + 1) % screens.length]
  // These workspaces own their scroll areas. Editorial pages use the document.
  const workspace = screen.profile !== "Editorial"
  const View = views[name]
  const stateful = name === "issues" || name === "records"
  const code = await readScreenSource(name)

  return (
    <div
      className={cn(
        s.screen,
        "flex flex-col",
        workspace ? s.workspace : "min-h-dvh"
      )}
    >
      <nav
        aria-label="Screen references"
        className={cn(
          s.referenceBar,
          "pointer-events-none fixed z-20 flex items-center justify-between gap-2 text-sm"
        )}
      >
        <div className={s.referencePill}>
          <Button
            size="sm"
            variant="ghost"
            aria-label="Screens"
            render={<Link href={`/screens?screen=${name}`} prefetch={false} />}
          >
            <ArrowLeftIcon
              data-icon="inline-start"
              className="rtl:rotate-180"
            />
            <span
              className={cn(
                "hidden",
                stateful ? "min-[26rem]:inline" : "min-[20rem]:inline"
              )}
            >
              Screens
            </span>
          </Button>
          <span className="ms-1 me-3 hidden min-w-0 items-center gap-2 border-s ps-3 md:flex">
            <span className="text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="truncate">{title}</span>
          </span>
        </div>
        <div className={s.referencePill}>
          {stateful && <StateMenu />}
          <Dialog>
            <DialogTrigger render={<Button size="sm" variant="ghost" />}>
              Details
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{screen.note}</DialogDescription>
              </DialogHeader>
              <DialogBody>
                <dl className="flex flex-col gap-4 text-sm">
                  {screen.details.map(([label, description]) => (
                    <div
                      key={label}
                      className="grid gap-1.5 sm:grid-cols-4 sm:gap-4"
                    >
                      <dt className="leading-relaxed text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="leading-relaxed text-pretty sm:col-span-3">
                        {description}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm sm:hidden">
                  Appearance
                  <ThemeToggle />
                </div>
              </DialogBody>
            </DialogContent>
          </Dialog>
          <ExampleActions
            name={name}
            title={title}
            code={code}
            install={screenInstall(name)}
            inToolbar
          />
          <div className="hidden sm:flex">
            <ThemeToggle />
          </div>
          <span aria-hidden className="mx-1 hidden h-4 border-s sm:block" />
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Next screen, ${next.title}`}
                  render={
                    <Link href={`/screens/${next.name}`} prefetch={false} />
                  }
                />
              }
            >
              <ArrowRightIcon className="rtl:rotate-180" />
            </TooltipTrigger>
            <TooltipContent align="end">Next · {next.title}</TooltipContent>
          </Tooltip>
        </div>
      </nav>
      {workspace && <WorkspaceKeyboard />}
      <View />
    </div>
  )
}
