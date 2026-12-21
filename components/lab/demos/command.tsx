"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  MoonIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
  createCommandController,
} from "@/components/ui/command"
import { Dialog, DialogShortcut, DialogTrigger } from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"

import { Case, Demo, Pattern } from "../demo"

const suggestions = [
  { value: "calendar", label: "Calendar", Icon: CalendarIcon },
  { value: "emoji", label: "Search emoji", Icon: SmileIcon },
  {
    value: "calculator",
    label: "Calculator",
    Icon: CalculatorIcon,
    disabled: true,
  },
]

const settings = [
  {
    value: "profile",
    label: "Profile",
    Icon: UserIcon,
    shortcut: "mod+shift+p",
  },
  {
    value: "billing",
    label: "Billing",
    Icon: CreditCardIcon,
    shortcut: "mod+shift+b",
  },
  {
    value: "settings",
    label: "Settings",
    Icon: SettingsIcon,
    shortcut: "mod+,",
  },
]

const projects = Array.from({ length: 40 }, (_, i) => `Project ${i + 1}`)

function AllItems() {
  return (
    <>
      <CommandGroup>
        <CommandGroupLabel>Suggestions</CommandGroupLabel>
        {suggestions.map(({ value, label, Icon, disabled }) => (
          <CommandItem key={value} value={value} disabled={disabled}>
            <CommandItemIcon>
              <Icon />
            </CommandItemIcon>
            <CommandItemText>{label}</CommandItemText>
          </CommandItem>
        ))}
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup>
        <CommandGroupLabel>Settings</CommandGroupLabel>
        {settings.map(({ value, label, Icon, shortcut }) => (
          <CommandItem key={value} value={value} shortcut={shortcut}>
            <CommandItemIcon>
              <Icon />
            </CommandItemIcon>
            <CommandItemText>{label}</CommandItemText>
            <CommandShortcut className="inline-flex min-w-20 justify-end" />
          </CommandItem>
        ))}
      </CommandGroup>
    </>
  )
}

function Palette() {
  const [open, setOpen] = React.useState(false)
  const [ran, setRan] = React.useState("")

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          shortcut="mod+k"
          render={
            <Button
              variant="outline"
              className="w-72 max-w-full justify-start"
            />
          }
        >
          Search…
          <DialogShortcut render={<Kbd className="ms-auto min-w-12" />} />
        </DialogTrigger>
        <CommandDialogContent description="Search for a command to run.">
          <Command
            onAction={(value) => {
              setRan(`Ran ${value}.`)
              setOpen(false)
            }}
          >
            <CommandInput
              aria-label="Search commands"
              placeholder="Type a command or search"
            />
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              <AllItems />
              <CommandSeparator />
              <CommandGroup>
                <CommandGroupLabel>Projects</CommandGroupLabel>
                {projects.map((project) => (
                  <CommandItem key={project} value={project}>
                    <CommandItemText>{project}</CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialogContent>
      </Dialog>
      <output className="text-sm text-muted-foreground">{ran}</output>
    </>
  )
}

function Pages() {
  const [controller] = React.useState(createCommandController)
  const [pages, setPages] = React.useState<string[]>([])

  return (
    <Command
      variant="outline"
      controller={controller}
      pages={pages}
      onPagesChange={setPages}
      onAction={(value) => {
        if (value === "back") controller.pop()
      }}
    >
      <CommandInput
        aria-label="Search workspace commands"
        placeholder={
          pages.length ? "Search… Backspace goes back" : "What do you need?"
        }
      />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        <CommandPage>
          <CommandItem value="theme" page="theme">
            <CommandItemIcon>
              <MoonIcon />
            </CommandItemIcon>
            Change theme…
          </CommandItem>
          <CommandItem value="teams" page="teams">
            <CommandItemIcon>
              <UsersIcon />
            </CommandItemIcon>
            Switch team…
          </CommandItem>
        </CommandPage>
        <CommandPage value="theme">
          <CommandItem value="light">Light</CommandItem>
          <CommandItem value="dark">Dark</CommandItem>
          <CommandItem value="system">System</CommandItem>
        </CommandPage>
        <CommandPage value="teams">
          <CommandItem value="design">Design</CommandItem>
          <CommandItem value="engineering">Engineering</CommandItem>
        </CommandPage>
        {pages.length > 0 ? (
          <CommandItem value="back">
            <CommandItemIcon mirror>
              <ArrowLeftIcon />
            </CommandItemIcon>
            Go back
          </CommandItem>
        ) : null}
      </CommandList>
    </Command>
  )
}

export default function CommandDemo() {
  const [query, setQuery] = React.useState("zzz")

  return (
    <>
      <Demo
        title="Example"
        anchor="palette"
        note="CommandDialogContent inside a Dialog. Press Cmd+K or Ctrl+K."
        preview="plain"
      >
        <Palette />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Inline"
          layout="stack"
          note="Use outline on the page. Type “prof” and clear the search. The input stays in place as the results resize."
        >
          <Case label="all parts" className="w-full max-w-md">
            <Command variant="outline">
              <CommandInput
                aria-label="Search all commands"
                placeholder="Type a command or search"
              />
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandList>
                <AllItems />
              </CommandList>
            </Command>
          </Case>
          <Case label="long labels" className="w-full max-w-xs">
            <Command variant="outline">
              <CommandInput
                aria-label="Search sharing commands"
                placeholder="Search sharing"
              />
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandList>
                <CommandItem value="invite">
                  <CommandItemIcon>
                    <UsersIcon />
                  </CommandItemIcon>
                  <CommandItemText>
                    Invite bartholomew.fitzgerald@northwind.example.com to
                    Customer Success
                  </CommandItemText>
                  {/* Shown only, so the page's own shortcuts stay free. */}
                  <CommandShortcut
                    shortcut="mod+shift+i"
                    className="inline-flex min-w-20 justify-end"
                  />
                </CommandItem>
                <CommandItem value="transfer">
                  <CommandItemIcon>
                    <UserIcon />
                  </CommandItemIcon>
                  <CommandItemText>
                    Transfer ownership of Northwind Industries Holdings to
                    Hollis Grant
                  </CommandItemText>
                </CommandItem>
              </CommandList>
            </Command>
          </Case>
          <Case label="empty" className="w-full max-w-md">
            <Command variant="outline" query={query} onQueryChange={setQuery}>
              <CommandInput aria-label="Search with no results" />
              {/* The initial query is known to miss before the list registers. */}
              <CommandEmpty
                className={
                  query === "zzz"
                    ? "empty:before:my-2.5 empty:before:block empty:before:h-lh"
                    : undefined
                }
              >
                No commands match “{query}”.
              </CommandEmpty>
              <CommandList>
                <AllItems />
              </CommandList>
            </Command>
          </Case>
          <Case label="CommandStatus · loading" className="w-full max-w-md">
            <Command variant="outline" status="loading">
              <CommandInput aria-label="Search while loading" />
              <CommandStatus>Loading commands…</CommandStatus>
              <CommandList />
            </Command>
          </Case>
          <Case label="icon null · Kbd shortcuts" className="w-full max-w-md">
            <Command variant="outline">
              <CommandInput
                icon={null}
                aria-label="Search settings"
                placeholder="Search settings"
              />
              <CommandEmpty>No settings found.</CommandEmpty>
              <CommandList>
                {settings.map(({ value, label, shortcut }) => (
                  <CommandItem key={value} value={value}>
                    {label}
                    <CommandShortcut
                      shortcut={shortcut}
                      render={<Kbd className="min-w-20" />}
                    />
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </Case>
          <Case label="pending action" className="w-full max-w-md">
            <Command
              variant="outline"
              onAction={() =>
                new Promise((resolve) => setTimeout(resolve, 2000))
              }
            >
              <CommandInput aria-label="Search slow commands" />
              <CommandList>
                <CommandItem value="deploy">
                  Deploy (takes 2 seconds)
                </CommandItem>
              </CommandList>
            </Command>
          </Case>
          <Case label="pages" className="w-full max-w-md">
            <Pages />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
