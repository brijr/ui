import { ChevronsUpDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import { Case, Demo, Pattern } from "../demo"

const repos = ["@ui-sdk/react", "@ui-sdk/core", "@ui-sdk/docs"]

function Repos({
  defaultOpen,
  disabled,
}: {
  defaultOpen?: boolean
  disabled?: boolean
}) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      disabled={disabled}
      className="flex w-72 flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-3">
        <span className="text-sm">4 starred repositories</span>
        <CollapsibleTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label="Repositories"
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="mt-2 rounded-md border px-3 py-2 font-mono text-sm">
        @ui-sdk/primitives
      </div>
      <CollapsibleContent>
        <div className="flex flex-col gap-2 pt-2">
          {repos.map((repo) => (
            <div
              key={repo}
              className="rounded-md border px-3 py-2 font-mono text-sm"
            >
              {repo}
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export default function CollapsibleDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <Repos defaultOpen />
      </Demo>
      <Demo
        title="Open state"
        note="Trigger is a Button through render. The panel animates its height."
      >
        <Case label="closed">
          <Repos />
        </Case>
      </Demo>
      <Demo
        title="Disabled"
        note="The trigger stays focusable but does not toggle."
      >
        <Case label="disabled · closed">
          <Repos disabled />
        </Case>
        <Case label="disabled · open">
          <Repos disabled defaultOpen />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Trigger">
          <Case label="Button outline · text" className="w-64">
            <Collapsible className="flex w-full flex-col">
              <CollapsibleTrigger render={<Button variant="outline" />}>
                Show details
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="pt-2 text-muted-foreground">
                  Created March 4 by Inès Moreau. Last edited yesterday.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </Case>
          <Case label="Button link" className="w-64">
            <Collapsible
              defaultOpen
              className="flex w-full flex-col items-start"
            >
              <CollapsibleTrigger
                render={<Button variant="link" className="-ms-3" />}
              >
                Advanced options
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="pt-2 text-muted-foreground">
                  Retry failed jobs up to three times.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </Case>
          <Case label="CollapsibleTrigger · no render" className="w-64">
            <Collapsible className="flex w-full flex-col items-start">
              <CollapsibleTrigger>Show details</CollapsibleTrigger>
              <CollapsibleContent>
                <p className="pt-2 text-muted-foreground">Unstyled trigger.</p>
              </CollapsibleContent>
            </Collapsible>
          </Case>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="long panel · defaultOpen" className="w-full max-w-md">
            <Collapsible defaultOpen className="flex w-full flex-col">
              <CollapsibleTrigger render={<Button variant="outline" />}>
                Release notes
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-2 flex flex-col gap-2 rounded-md border p-3">
                  <p>
                    Scroll areas now keep the end in view while content grows,
                    and let go as soon as you scroll up.
                  </p>
                  <p>
                    Tabs report which way the selection moved, so panels can
                    slide in from the matching side. Accordions can keep closed
                    panels findable with the browser’s find in page.
                  </p>
                  <p>
                    Pagination links work before JavaScript loads when you pass
                    getHref, and keep their state on modifier clicks.
                  </p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
