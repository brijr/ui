import {
  AlignCenterIcon,
  AlignLeftIcon,
  BoldIcon,
  ItalicIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Toolbar, ToolbarButton } from "@/components/ui/toolbar"

import { Case, Demo, Pattern } from "../demo"

const details = [
  { term: "Plan", value: "Pro" },
  { term: "Seats", value: "8 of 10" },
  { term: "Renews", value: "December 1, 2026" },
]

const link =
  "rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

const stats = [
  { value: "24", label: "Projects" },
  { value: "1,280", label: "Followers" },
  { value: "312", label: "Following" },
]

export default function SeparatorDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full items-center justify-evenly gap-3">
          <div className="grid gap-1">
            <span className="text-xs text-muted-foreground">Edition</span>
            <span className="text-sm">12 of 25</span>
          </div>
          <Separator orientation="vertical" />
          <div className="grid gap-1">
            <span className="text-xs text-muted-foreground">Format</span>
            <span className="text-sm">30 × 40 cm</span>
          </div>
        </div>
      </Demo>
      <Demo title="Orientation">
        <Case label="horizontal" className="w-72">
          <div className="flex w-full flex-col gap-3 text-sm">
            <div>
              <p>Hollis Grant</p>
              <p className="text-muted-foreground">Design engineer</p>
            </div>
            <Separator />
            <p className="text-muted-foreground">
              Designs the billing and onboarding flows.
            </p>
          </div>
        </Case>
        <Case label='orientation="vertical"'>
          <nav
            aria-label="Legal"
            className="flex h-5 items-center gap-3 text-sm"
          >
            <a href="#separator" className={link}>
              Privacy
            </a>
            <Separator orientation="vertical" />
            <a href="#separator" className={link}>
              Terms
            </a>
            <Separator orientation="vertical" />
            <a href="#separator" className={link}>
              Cookies
            </a>
          </nav>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In a toolbar"
          note="A vertical separator stretches to the row height; give it a height to shorten it."
        >
          <Case label="vertical · self-stretch">
            <Toolbar aria-label="Formatting" variant="outline" size="sm">
              <ToolbarButton aria-label="Bold">
                <BoldIcon />
              </ToolbarButton>
              <ToolbarButton aria-label="Italic">
                <ItalicIcon />
              </ToolbarButton>
              <Separator orientation="vertical" />
              <ToolbarButton aria-label="Align left">
                <AlignLeftIcon />
              </ToolbarButton>
              <ToolbarButton aria-label="Align center">
                <AlignCenterIcon />
              </ToolbarButton>
            </Toolbar>
          </Case>
          <Case label="vertical · h-4 · self-center">
            <Toolbar aria-label="Formatting short" variant="outline" size="sm">
              <ToolbarButton aria-label="Bold">
                <BoldIcon />
              </ToolbarButton>
              <ToolbarButton aria-label="Italic">
                <ItalicIcon />
              </ToolbarButton>
              <Separator
                orientation="vertical"
                className="mx-1 h-4 data-vertical:self-center"
              />
              <ToolbarButton aria-label="Align left">
                <AlignLeftIcon />
              </ToolbarButton>
              <ToolbarButton aria-label="Align center">
                <AlignCenterIcon />
              </ToolbarButton>
            </Toolbar>
          </Case>
        </Pattern>
        <Pattern title="Composition">
          <Case label="stacked content · vertical">
            <div className="flex items-stretch gap-4">
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-stretch gap-4">
                  {index > 0 ? <Separator orientation="vertical" /> : null}
                  <div className="flex flex-col">
                    <span className="text-lg tabular-nums">{stat.value}</span>
                    <span className="text-xs text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Case>
          <Case label="rows · horizontal" className="w-72">
            <div className="flex w-full flex-col gap-2 text-sm">
              {details.map((row, index) => (
                <div key={row.term} className="flex flex-col gap-2">
                  {index > 0 ? <Separator /> : null}
                  <dl className="flex justify-between">
                    <dt className="text-muted-foreground">{row.term}</dt>
                    <dd>{row.value}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </Case>
          <Case label="decorative · or" className="w-72">
            <div className="flex w-full flex-col gap-3">
              <Button>Sign in with passkey</Button>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Separator decorative className="flex-1" />
                <span>or</span>
                <Separator decorative className="flex-1" />
              </div>
              <Button variant="outline">Email me a link</Button>
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
