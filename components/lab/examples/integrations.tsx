"use client"

import * as React from "react"
import {
  CalendarSyncIcon,
  CloudIcon,
  GitBranchIcon,
  WebhookIcon,
  type LucideIcon,
} from "lucide-react"

import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"

type Integration = {
  id: string
  name: string
  description: string
  icon: LucideIcon
  enabled: boolean
  /** Where it connects, and the message when that's left empty. */
  target: { label: string; value: string; error: string; type?: "url" }
  /** What it sends or syncs. */
  options: { legend: string; items: string[]; checked: string[] }
}

const defaultIntegrations: Integration[] = [
  {
    id: "calendar",
    name: "Calendar sync",
    description: "Add due dates to your calendar.",
    icon: CalendarSyncIcon,
    enabled: true,
    target: {
      label: "Calendar",
      value: "Acme team",
      error: "Enter a calendar name.",
    },
    options: {
      legend: "Add to calendar",
      items: ["Due dates", "Meetings", "Time off"],
      checked: ["Due dates", "Meetings"],
    },
  },
  {
    id: "git",
    name: "Git repository",
    description: "Link commits to tasks.",
    icon: GitBranchIcon,
    enabled: false,
    target: {
      label: "Repository",
      value: "acme/website",
      error: "Enter a repository, like acme/website.",
    },
    options: {
      legend: "Link to tasks",
      items: ["Commits", "Pull requests", "Releases"],
      checked: ["Commits", "Pull requests"],
    },
  },
  {
    id: "storage",
    name: "Cloud storage",
    description: "Back up files every night.",
    icon: CloudIcon,
    enabled: false,
    target: {
      label: "Folder",
      value: "/Acme/Backups",
      error: "Enter a folder.",
    },
    options: {
      legend: "Back up",
      items: ["Files", "Exports", "Comments"],
      checked: ["Files", "Exports"],
    },
  },
  {
    id: "webhooks",
    name: "Webhooks",
    description: "Send events to your server.",
    icon: WebhookIcon,
    enabled: true,
    target: {
      label: "Endpoint URL",
      value: "https://example.com/hooks/acme",
      error: "Enter the URL that receives events.",
      type: "url",
    },
    options: {
      legend: "Events",
      items: ["Invoice paid", "Member joined", "Project deleted"],
      checked: ["Invoice paid"],
    },
  },
]

export default function Integrations({
  integrations = defaultIntegrations,
}: {
  integrations?: Integration[]
}) {
  const [items, setItems] = React.useState(integrations)
  const [notice, setNotice] = React.useState("")

  const update = (id: string, change: Partial<Integration>) =>
    setItems(
      items.map((item) => (item.id === id ? { ...item, ...change } : item))
    )

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Integrations</CardTitle>
      </CardHeader>
      <CardContent>
        <p aria-live="polite" className="sr-only">
          {notice}
        </p>
        <Sheet>
          <AutoHeight>
            <ul className="flex flex-col divide-y">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md border text-muted-foreground">
                    <item.icon aria-hidden="true" className="size-4" />
                  </span>
                  <Field orientation="horizontal" className="flex-1">
                    <FieldContent>
                      <FieldLabel>{item.name}</FieldLabel>
                      <FieldDescription>{item.description}</FieldDescription>
                      {item.enabled ? (
                        <SheetTrigger
                          payload={item.id}
                          render={
                            <Button
                              variant="outline"
                              size="xs"
                              className="self-start"
                              aria-label={`Configure ${item.name}`}
                            />
                          }
                        >
                          Configure
                        </SheetTrigger>
                      ) : null}
                    </FieldContent>
                    <Switch
                      checked={item.enabled}
                      onCheckedChange={(enabled) =>
                        update(item.id, { enabled })
                      }
                    />
                  </Field>
                </li>
              ))}
            </ul>
          </AutoHeight>
          <SheetContent<string>>
            {({ payload }) => {
              const item = items.find((entry) => entry.id === payload)
              if (!item) return null
              return (
                <>
                  <SheetHeader>
                    <SheetTitle>{item.name}</SheetTitle>
                    <SheetDescription>{item.description}</SheetDescription>
                  </SheetHeader>
                  {/* A valid submission closes the sheet, and focus returns to
                      Configure. The key gives each service fresh fields. */}
                  <form
                    key={item.id}
                    method="dialog"
                    className="flex min-h-0 flex-1 flex-col gap-4"
                    onSubmit={(event) => {
                      const data = new FormData(event.currentTarget)
                      update(item.id, {
                        target: {
                          ...item.target,
                          value: String(data.get("target")).trim(),
                        },
                        options: {
                          ...item.options,
                          checked: data.getAll("options").map(String),
                        },
                      })
                      setNotice(`${item.name} settings saved.`)
                    }}
                  >
                    <SheetBody>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>{item.target.label}</FieldLabel>
                          <Input
                            name="target"
                            type={item.target.type ?? "text"}
                            required
                            pattern=".*\S.*"
                            autoComplete="off"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            defaultValue={item.target.value}
                          />
                          <FieldError match="valueMissing">
                            {item.target.error}
                          </FieldError>
                          <FieldError match="patternMismatch">
                            {item.target.error}
                          </FieldError>
                          <FieldError match="typeMismatch">
                            Enter a full URL, starting with https://.
                          </FieldError>
                        </Field>
                        <FieldSet>
                          <FieldLegend>{item.options.legend}</FieldLegend>
                          <CheckboxGroup
                            name="options"
                            defaultValue={item.options.checked}
                          >
                            {item.options.items.map((option) => (
                              <Label key={option}>
                                <Checkbox value={option} />
                                {option}
                              </Label>
                            ))}
                          </CheckboxGroup>
                        </FieldSet>
                      </FieldGroup>
                    </SheetBody>
                    <SheetFooter>
                      <Button type="submit">Save</Button>
                      <SheetClose render={<Button variant="outline" />}>
                        Cancel
                      </SheetClose>
                    </SheetFooter>
                  </form>
                </>
              )
            }}
          </SheetContent>
        </Sheet>
      </CardContent>
    </Card>
  )
}
