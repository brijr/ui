"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import type { DialogController } from "@ui-sdk/react/dialog"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@/components/ui/command"
import { DialogShortcut, DialogTrigger } from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"

import type { LabNavGroup, LabNavItem } from "./nav"

// These pages show Cmd+K demos of their own.
const ownShortcut = ["/lab/command", "/lab/dialog"]

/**
 * Both triggers share the surrounding Dialog so the server-rendered buttons
 * stay connected through hydration. Keep the palette outside the hidden rail.
 */
export function LabNavPalette({
  pages,
  groups,
  controller,
}: {
  pages: LabNavItem[]
  groups: LabNavGroup[]
  controller: DialogController
}) {
  const router = useRouter()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const sections = [{ title: "Pages", items: pages }, ...groups]

  return (
    <CommandDialogContent
      title="Go to a page"
      // By touch too: it was opened to type in.
      initialFocus={() => inputRef.current}
    >
      <Command
        filter="contains"
        onAction={(href) => {
          controller.close()
          router.push(href)
        }}
      >
        <CommandInput
          ref={inputRef}
          aria-label="Search pages"
          placeholder="Search components and pages"
        />
        <CommandEmpty>No matching pages.</CommandEmpty>
        <CommandList>
          {sections.map((section) => (
            <CommandGroup key={section.title}>
              <CommandGroupLabel>{section.title}</CommandGroupLabel>
              {section.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.href}
                  label={item.title}
                >
                  <CommandItemText>{item.title}</CommandItemText>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialogContent>
  )
}

/**
 * The sidebar's search button. Cmd+K or Ctrl+K presses it. Its name comes from
 * its text, since a label would not contain the shortcut shown beside it.
 */
export function LabNavSearch() {
  const shortcut = !ownShortcut.includes(usePathname())

  return (
    <DialogTrigger
      // UI SDK names the trigger only in the browser, so the server's HTML and
      // the first client render disagree; a fixed id keeps them the same.
      id="lab-nav-search"
      shortcut={shortcut ? "mod+k" : undefined}
      render={<Button variant="outline" className="w-full justify-start" />}
    >
      <SearchIcon data-icon="inline-start" />
      <span className="font-normal text-muted-foreground">Search</span>
      {shortcut ? (
        <DialogShortcut render={<Kbd className="ms-auto min-w-12" dir="ltr" />}>
          <span className="hidden [[data-apple]_&]:inline">⌘K</span>
          <span className="[[data-apple]_&]:hidden">Ctrl+K</span>
        </DialogShortcut>
      ) : null}
    </DialogTrigger>
  )
}
