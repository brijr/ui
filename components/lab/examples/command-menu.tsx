"use client"

import * as React from "react"
import {
  FolderKanbanIcon,
  FolderPlusIcon,
  InboxIcon,
  SettingsIcon,
  SquarePenIcon,
  UserPlusIcon,
  type LucideIcon,
} from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

type MenuCommand = {
  value: string
  label: string
  icon: LucideIcon
  /** Keys pressed one after another. */
  keys: string[]
  /** What the line under the menu says once it runs. */
  result: string
}

const defaultGroups: { label: string; commands: MenuCommand[] }[] = [
  {
    label: "Suggestions",
    commands: [
      {
        value: "new-issue",
        label: "New issue",
        icon: SquarePenIcon,
        keys: ["C"],
        result: "Started a new issue",
      },
      {
        value: "new-project",
        label: "New project",
        icon: FolderPlusIcon,
        keys: ["P"],
        result: "Started a new project",
      },
      {
        value: "invite",
        label: "Invite people",
        icon: UserPlusIcon,
        keys: ["I"],
        result: "Opened the invite form",
      },
    ],
  },
  {
    label: "Go to",
    commands: [
      {
        value: "inbox",
        label: "Inbox",
        icon: InboxIcon,
        keys: ["G", "I"],
        result: "Opened Inbox",
      },
      {
        value: "projects",
        label: "Projects",
        icon: FolderKanbanIcon,
        keys: ["G", "P"],
        result: "Opened Projects",
      },
      {
        value: "settings",
        label: "Settings",
        icon: SettingsIcon,
        keys: ["⌘,"],
        result: "Opened Settings",
      },
    ],
  },
]

export default function CommandMenu({
  groups = defaultGroups,
}: {
  groups?: { label: string; commands: MenuCommand[] }[]
}) {
  const [query, setQuery] = React.useState("")
  const [result, setResult] = React.useState("")

  return (
    <div className="flex flex-col gap-2">
      <Command
        variant="outline"
        query={query}
        onQueryChange={setQuery}
        onAction={(value) => {
          const command = groups
            .flatMap((group) => group.commands)
            .find((item) => item.value === value)
          if (command) setResult(command.result)
        }}
      >
        <CommandInput
          aria-label="Search commands"
          placeholder="Type a command or search"
        />
        <CommandEmpty>
          No commands match “{query.trim()}”. Try another word.
        </CommandEmpty>
        {/* A short list shows whole, even with touch-sized rows. */}
        <CommandList className="max-h-none">
          {groups.map((group, index) => (
            <React.Fragment key={group.label}>
              {index > 0 ? <CommandSeparator /> : null}
              <CommandGroup>
                <CommandGroupLabel>{group.label}</CommandGroupLabel>
                {group.commands.map((command) => (
                  <CommandItem
                    key={command.value}
                    value={command.value}
                    label={command.label}
                  >
                    <CommandItemIcon>
                      <command.icon />
                    </CommandItemIcon>
                    <CommandItemText>{command.label}</CommandItemText>
                    {/* The keys are a hint here: they don't run anything. */}
                    <CommandShortcut render={<KbdGroup />}>
                      {command.keys.map((key, step) => (
                        <React.Fragment key={step}>
                          {step > 0 ? "then" : null}
                          {/* Keys read left to right, as “⌘,” does in any language. */}
                          <Kbd dir="ltr">{key}</Kbd>
                        </React.Fragment>
                      ))}
                    </CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </React.Fragment>
          ))}
        </CommandList>
      </Command>
      <p aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {result}
      </p>
    </div>
  )
}
