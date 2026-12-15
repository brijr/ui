import * as React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/** Each entry in `keys` is one press. Two or more are pressed one after another. */
type Shortcut = { action: string; keys: string[] }
type Group = { value: string; label: string; shortcuts: Shortcut[] }

const defaultGroups: Group[] = [
  {
    value: "general",
    label: "General",
    shortcuts: [
      { action: "Open command menu", keys: ["⌘K"] },
      { action: "Switch project", keys: ["⌘⇧P"] },
      { action: "Search", keys: ["/"] },
      { action: "Show shortcuts", keys: ["?"] },
      { action: "Open settings", keys: ["⌘,"] },
    ],
  },
  {
    value: "editing",
    label: "Editing",
    shortcuts: [
      { action: "Undo", keys: ["⌘Z"] },
      { action: "Redo", keys: ["⌘⇧Z"] },
      { action: "Duplicate", keys: ["⌘D"] },
      { action: "Add a comment", keys: ["⌘⌥M"] },
      { action: "Delete", keys: ["⌫"] },
    ],
  },
  {
    value: "navigation",
    label: "Navigation",
    shortcuts: [
      { action: "Go to inbox", keys: ["G", "I"] },
      { action: "Go to projects", keys: ["G", "P"] },
      { action: "Go to calendar", keys: ["G", "C"] },
      { action: "Next item", keys: ["J"] },
      { action: "Previous item", keys: ["K"] },
    ],
  },
]

// Screen readers skip or misread some of these symbols, so each one is spoken
// as its name.
const keyNames: Record<string, string> = {
  "⌘": "Command",
  "⇧": "Shift",
  "⌥": "Option",
  "⌃": "Control",
  "⌫": "Delete",
  ",": "Comma",
  "/": "Slash",
  "?": "Question mark",
}

const spoken = (keys: string[]) =>
  keys
    .map((press) => Array.from(press, (key) => keyNames[key] ?? key).join(" "))
    .join(" then ")

export default function Shortcuts({
  groups = defaultGroups,
}: {
  groups?: Group[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Keyboard shortcuts</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={groups[0]?.value}>
          <TabsList aria-label="Shortcuts" className="w-full">
            {groups.map((group) => (
              <TabsTrigger key={group.value} value={group.value}>
                {group.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {groups.map((group) => (
            <TabsContent key={group.value} value={group.value}>
              <dl className="flex flex-col divide-y">
                {group.shortcuts.map(({ action, keys }) => (
                  <div
                    key={action}
                    className="flex items-center justify-between gap-4 py-2 last:pb-0"
                  >
                    <dt className="min-w-0">{action}</dt>
                    <dd className="shrink-0">
                      <span className="sr-only">{spoken(keys)}</span>
                      <KbdGroup aria-hidden="true">
                        {keys.map((press, index) => (
                          <React.Fragment key={index}>
                            {index > 0 ? "then" : null}
                            <Kbd>{press}</Kbd>
                          </React.Fragment>
                        ))}
                      </KbdGroup>
                    </dd>
                  </div>
                ))}
              </dl>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
