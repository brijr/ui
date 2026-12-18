import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  CircleDotIcon,
  Loader2Icon,
  XIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"

import { Case, Demo, Pattern } from "../demo"

const variants = [
  "default",
  "secondary",
  "destructive",
  "success",
  "warning",
  "info",
  "outline",
  "ghost",
  "link",
] as const

export default function BadgeDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex items-center gap-2">
          <h3 className="text-base">Billing</h3>
          <Badge variant="secondary">Beta</Badge>
        </div>
      </Demo>
      <Demo title="Variants">
        {variants.map((variant) => (
          <Case key={variant} label={variant}>
            <Badge variant={variant}>Badge</Badge>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="With icon">
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · start`}>
              <Badge variant={variant}>
                <BadgeCheckIcon data-icon="inline-start" />
                Verified
              </Badge>
            </Case>
          ))}
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · end`}>
              <Badge variant={variant}>
                Docs
                <ArrowUpRightIcon
                  data-icon="inline-end"
                  className="rtl:-scale-x-100"
                />
              </Badge>
            </Case>
          ))}
          <Case label="spinner · start">
            <Badge variant="secondary">
              <Loader2Icon
                data-icon="inline-start"
                className="animate-spin motion-reduce:animate-none"
              />
              Syncing
            </Badge>
          </Case>
          <Case label="icon only">
            <Badge variant="outline" role="img" aria-label="Live">
              <CircleDotIcon />
            </Badge>
          </Case>
        </Pattern>
        <Pattern
          title="As link"
          note="render={<a />}. Hover each one; tab to see the focus ring."
        >
          {variants.map((variant) => (
            <Case key={variant} label={variant}>
              <Badge variant={variant} render={<a href="#badge" />}>
                Changelog
                <ArrowUpRightIcon
                  data-icon="inline-end"
                  className="rtl:-scale-x-100"
                />
              </Badge>
            </Case>
          ))}
        </Pattern>
        <Pattern title="aria-invalid">
          {variants.map((variant) => (
            <Case key={variant} label={variant}>
              <Badge variant={variant} aria-invalid>
                Expired
              </Badge>
            </Case>
          ))}
          <Case label="outline · render={<a />}">
            <Badge variant="outline" aria-invalid render={<a href="#badge" />}>
              Fix
              <XIcon data-icon="inline-end" />
            </Badge>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="single digit">
            <Badge>8</Badge>
          </Case>
          <Case label="single digit · destructive">
            <Badge variant="destructive">3</Badge>
          </Case>
          <Case label="two digits">
            <Badge variant="secondary">42</Badge>
          </Case>
          <Case label="99+">
            <Badge>99+</Badge>
          </Case>
          <Case label="tabular-nums">
            <Badge variant="outline">
              <span className="tabular-nums">1,204</span>
            </Badge>
          </Case>
          <Case label="long text">
            <Badge variant="secondary">
              Waiting for approval from the finance team
            </Badge>
          </Case>
          <Case label="long text · max-w-40 · plain text" className="max-w-40">
            <Badge variant="outline">
              Waiting for approval from the finance team
            </Badge>
          </Case>
          <Case label="long text · max-w-40 · span" className="max-w-40">
            <Badge variant="outline">
              <span>Waiting for approval from the finance team</span>
            </Badge>
          </Case>
        </Pattern>
        <Pattern title="Inline">
          <Case label="in a sentence">
            <p className="text-sm">
              Version <Badge variant="outline">2.4.0</Badge> is now available.
            </p>
          </Case>
          <Case label="group">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline">react</Badge>
              <Badge variant="outline">typescript</Badge>
              <Badge variant="outline">tailwind</Badge>
              <Badge variant="outline">a11y</Badge>
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
