import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import s from "@/components/lab/page.module.css"
import { ExampleActions } from "@/components/lab/example-tile"
import { screens } from "@/components/lab/screens/catalog"
import Settings from "@/components/lab/screens/settings"
import Files from "@/components/lab/screens/files"
import Agent from "@/components/lab/screens/agent"
import Records from "@/components/lab/screens/records"
import Product from "@/components/lab/screens/product"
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

import Photos from "@/components/lab/screens/photos"
import Issues from "@/components/lab/screens/issues"
import Kit from "@/components/lab/screens/kit"
import Docs from "@/components/lab/screens/docs"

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
  const View = views[name]
  const code = await readScreenSource(name)

  return (
    <div
      className={
        name === "agent"
          ? "flex h-dvh min-h-96 flex-col"
          : "flex min-h-dvh flex-col"
      }
    >
      <nav
        aria-label="Screen references"
        className={
          s.referenceBar +
          " flex shrink-0 flex-wrap items-center gap-2 border-b px-2 pb-2 text-sm sm:px-6"
        }
      >
        <Button
          size="sm"
          variant="ghost"
          aria-label="Screens"
          render={<Link href={`/screens?screen=${name}`} />}
        >
          <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
          <span className="hidden min-[360px]:inline">Screens</span>
        </Button>
        <span className="hidden items-baseline gap-2 sm:flex">
          <span className="text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          {title}
        </span>
        <div className="ms-auto flex items-center gap-1 pointer-coarse:gap-3">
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
              </DialogBody>
            </DialogContent>
          </Dialog>
          <ExampleActions name={name} title={title} code={code} inToolbar />
          <ThemeToggle />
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
            <TooltipContent side="bottom" align="end">
              Next · {next.title}
            </TooltipContent>
          </Tooltip>
        </div>
      </nav>
      <View />
    </div>
  )
}
