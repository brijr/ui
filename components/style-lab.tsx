import { PlusIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import { LabGallery } from "./lab-gallery"
import s from "./lab/page.module.css"
import { TypeSpecimen } from "./lab/type-specimen"
import { LabSection } from "./lab/section"

const surfaces = [
  ["background", "bg-background"],
  ["card", "bg-card"],
  ["popover", "bg-popover"],
  ["muted", "bg-muted"],
  ["secondary", "bg-secondary"],
  ["accent", "bg-accent"],
] as const

const ink = [
  ["foreground", "bg-foreground"],
  ["muted-foreground", "bg-muted-foreground"],
  ["primary", "bg-primary"],
  ["primary-foreground", "bg-primary-foreground"],
  ["destructive", "bg-destructive"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["info", "bg-info"],
] as const

const chrome = [
  ["border", "bg-border"],
  ["input", "bg-input"],
  ["control", "bg-control"],
  ["ring", "bg-ring"],
] as const

const radii = [
  ["sm", "rounded-sm"],
  ["md", "rounded-md"],
  ["lg", "rounded-lg"],
  ["xl", "rounded-xl"],
] as const

const elevations = [
  ["control", "shadow-(--elevation-control)"],
  ["popup", "shadow-(--elevation-popup)"],
  ["overlay", "shadow-(--elevation-overlay)"],
] as const

const motions = [
  ["state", "duration-(--duration-state) ease-(--easing-state)"],
  ["popup", "duration-(--duration-popup) ease-(--easing-enter)"],
  ["overlay", "duration-(--duration-overlay) ease-(--easing-enter)"],
  ["layout", "duration-(--duration-layout) ease-(--easing-move)"],
] as const

const buttonVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const

const buttonSizes = ["xs", "sm", "default", "lg"] as const

const badgeVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "link",
  "destructive",
  "success",
  "warning",
  "info",
] as const

function Swatch({ name, className }: { name: string; className: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "size-8 shrink-0 rounded-md border border-border",
          className
        )}
      />
      <code className="font-mono text-xs text-muted-foreground">{name}</code>
    </div>
  )
}

export function LabInstall({
  items,
}: {
  items: { name: string; title?: string }[]
}) {
  return (
    <div className={s.body}>
      <div className={s.spanAll}>
        <CodeBlock
          language="bash"
          code={`npx shadcn@latest init https://ui.bridger.to\nnpx shadcn@latest add @brijr/button`}
        >
          <CodeBlockHeader />
          <CodeBlockContent wrap />
        </CodeBlock>
      </div>
      <div
        className={cn(s.spanAll, "flex flex-wrap items-center gap-x-5 text-sm")}
      >
        <a
          className="inline-flex min-h-11 items-center underline underline-offset-4"
          href="/llms.txt"
        >
          Agent guide
        </a>
        <a
          className="inline-flex min-h-11 items-center underline underline-offset-4"
          href="/r/registry.json"
        >
          Registry JSON
        </a>
      </div>
      <div
        className={cn(
          s.spanAll,
          "-mx-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
        )}
      >
        {items.map((item) => (
          <a
            key={item.name}
            className="flex min-h-9 min-w-0 items-center rounded-md px-2 font-mono text-xs wrap-anywhere outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted pointer-coarse:min-h-11"
            href={`/r/${item.name}.json`}
            title={item.title}
          >
            {item.name}
          </a>
        ))}
      </div>
    </div>
  )
}

export function Foundations() {
  return (
    <>
      <LabSection title="Color">
        <p
          className={cn(s.spanAll, "text-sm text-pretty text-muted-foreground")}
        >
          Semantic tokens from{" "}
          <code className="font-mono text-xs">app/globals.css</code>. Change the
          variables; these swatches follow.
        </p>
        <div className={cn(s.span4, "flex flex-col gap-3")}>
          {surfaces.map(([name, className]) => (
            <Swatch key={name} name={name} className={className} />
          ))}
        </div>
        <div className={cn(s.span4, "flex flex-col gap-3")}>
          {ink.map(([name, className]) => (
            <Swatch key={name} name={name} className={className} />
          ))}
        </div>
        <div className={cn(s.span4, "flex flex-col gap-3")}>
          {chrome.map(([name, className]) => (
            <Swatch key={name} name={name} className={className} />
          ))}
        </div>
      </LabSection>

      <LabSection title="Type">
        <div className={s.spanAll}>
          <TypeSpecimen />
        </div>
      </LabSection>

      <LabSection title="Radius">
        {radii.map(([name, className]) => (
          <div key={name} className={cn(s.span2, "flex flex-col gap-2")}>
            <div
              className={cn("size-12 border border-border bg-muted", className)}
            />
            <code className="font-mono text-xs text-muted-foreground">
              {name}
            </code>
          </div>
        ))}
      </LabSection>

      <LabSection title="Elevation">
        <p
          className={cn(s.spanAll, "text-sm text-pretty text-muted-foreground")}
        >
          Three levels. Popups and overlays carry their own 1px edge, and each
          level becomes a ring in dark mode.
        </p>
        {elevations.map(([name, className]) => (
          <div key={name} className={cn(s.span4, "flex flex-col gap-3")}>
            <div className={cn("h-16 rounded-xl bg-popover", className)} />
            <code className="font-mono text-xs text-muted-foreground">
              --elevation-{name}
            </code>
          </div>
        ))}
      </LabSection>

      <LabSection title="Motion">
        <p
          className={cn(s.spanAll, "text-sm text-pretty text-muted-foreground")}
        >
          Durations are named for what moves. Press Move to compare them.
        </p>
        <div className={cn(s.spanAll, "group/motion flex flex-col gap-3")}>
          <Toggle variant="outline" size="sm" className="self-start">
            Move
          </Toggle>
          {motions.map(([name, className]) => (
            <div key={name} className="flex items-center gap-3">
              <code className="w-40 shrink-0 font-mono text-xs text-muted-foreground">
                --duration-{name}
              </code>
              <div className="h-2 flex-1 rounded-full bg-muted pr-2">
                <div
                  className={cn(
                    "size-full group-has-data-pressed/motion:translate-x-full motion-safe:transition-transform",
                    className
                  )}
                >
                  <div className="size-2 rounded-full bg-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </LabSection>
    </>
  )
}

export function StyleLab() {
  return (
    <>
      <LabSection title="Button">
        <div className={cn(s.spanAll, "flex flex-wrap items-center gap-2")}>
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className={cn(s.spanAll, "flex flex-wrap items-center gap-2")}>
          {buttonSizes.map((size) => (
            <Button key={size} size={size}>
              {size}
            </Button>
          ))}
          <Button size="icon" aria-label="Icon button">
            <PlusIcon />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </LabSection>

      <LabSection title="Badge">
        <div className={cn(s.spanAll, "flex flex-wrap items-center gap-2")}>
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </div>
      </LabSection>

      <LabSection title="Form">
        <div className={cn(s.spanAll, "flex max-w-md flex-col gap-1.5")}>
          <Label htmlFor="lab-name">Display name</Label>
          <Input id="lab-name" defaultValue="Ada Lovelace" />
        </div>
        <div className={cn(s.spanAll, "flex max-w-md flex-col gap-1.5")}>
          <Label htmlFor="lab-email">Email</Label>
          <Input
            id="lab-email"
            type="email"
            defaultValue="not-an-email"
            aria-invalid
          />
          <p className="text-xs text-muted-foreground">
            Invalid state via <code className="font-mono">aria-invalid</code>.
          </p>
        </div>
        <div className={cn(s.spanAll, "flex max-w-md flex-col gap-1.5")}>
          <Label htmlFor="lab-notes">Notes</Label>
          <Textarea id="lab-notes" defaultValue="A short note." />
        </div>
        <div className={cn(s.spanAll, "flex max-w-md flex-col gap-1.5")}>
          <Label htmlFor="lab-disabled">Disabled</Label>
          <Input id="lab-disabled" defaultValue="Can’t edit this" disabled />
        </div>
        <div className={cn(s.spanAll, "flex items-center gap-2")}>
          <Checkbox id="lab-alerts" defaultChecked />
          <Label htmlFor="lab-alerts">Email me about product updates</Label>
        </div>
        <div className={cn(s.spanAll, "flex items-center gap-2")}>
          <Switch id="lab-preview" defaultChecked />
          <Label htmlFor="lab-preview">Preview unpublished changes</Label>
        </div>
      </LabSection>

      <LabSection title="Card">
        <div className={cn(s.spanAll, "max-w-md")}>
          <Card>
            <CardHeader>
              <CardTitle>Workspace</CardTitle>
              <CardDescription>
                A contained, repeatable surface, not a default wrapper.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-pretty">
                Use a card when the block is discrete. Otherwise let spacing do
                the grouping.
              </p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">Save</Button>
              <Button size="sm" variant="ghost">
                Cancel
              </Button>
            </CardFooter>
          </Card>
        </div>
      </LabSection>

      <LabGallery />
    </>
  )
}
