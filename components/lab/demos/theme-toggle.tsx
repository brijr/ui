"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import {
  ThemeToggle,
  type ColorSchemeChoice,
} from "@/components/ui/theme-toggle"

import { Case, Demo, Pattern } from "../demo"

const query = "(prefers-color-scheme: dark)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function useSystemScheme() {
  return React.useSyncExternalStore(
    subscribe,
    () => (window.matchMedia(query).matches ? "dark" : "light"),
    () => "light"
  )
}

/** The site's own theme, from next-themes. */
function SiteToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  return (
    <ThemeToggle
      variant="outline"
      value={theme}
      resolvedValue={resolvedTheme}
      onValueChange={setTheme}
    />
  )
}

/** A choice kept in local state, so it leaves the page alone. */
function LocalToggle({
  defaultValue = "system",
  ...props
}: Omit<
  React.ComponentProps<typeof ThemeToggle>,
  "value" | "resolvedValue" | "onValueChange"
> & { defaultValue?: ColorSchemeChoice }) {
  const system = useSystemScheme()
  const [value, setValue] = React.useState(defaultValue)
  const resolved = value === "system" ? system : value

  return (
    <div className="flex items-center gap-3">
      <ThemeToggle
        value={value}
        resolvedValue={resolved}
        onValueChange={setValue}
        {...props}
      />
      <output className="grid text-sm text-muted-foreground">
        <span aria-hidden className="invisible col-start-1 row-start-1">
          system · {system}
        </span>
        <span className="col-start-1 row-start-1">
          {value === "system" ? `system · ${resolved}` : value}
        </span>
      </output>
    </div>
  )
}

export default function ThemeToggleDemo() {
  return (
    <>
      <Demo
        title="Example"
        anchor="with-next-themes"
        note="This one switches the whole site, as the D key does. Switch to what your system uses and the choice goes back to system."
        preview="plain"
      >
        <SiteToggle />
      </Demo>
      <Demo
        title="States"
        note="These keep their choice in local state and leave the page alone. Screen readers hear “Dark mode, toggle button”, pressed or not."
      >
        <Case label="light">
          <LocalToggle defaultValue="light" />
        </Case>
        <Case label="dark">
          <LocalToggle defaultValue="dark" />
        </Case>
        <Case label="system">
          <LocalToggle />
        </Case>
        <Case label="before mount · follows .dark">
          <ThemeToggle />
        </Case>
        <Case label="disabled">
          <ThemeToggle value="dark" resolvedValue="dark" disabled />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Sizes and variants">
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <Case key={size} label={size} className="self-end">
              <LocalToggle size={size} />
            </Case>
          ))}
          <Case label="outline" className="self-end">
            <LocalToggle variant="outline" />
          </Case>
        </Pattern>
        <Pattern title="Text" note="Children make it a text button.">
          <Case label="sm">
            <LocalToggle variant="outline">Dark mode</LocalToggle>
          </Case>
          <Case label='label="Dark theme"'>
            <LocalToggle label="Dark theme" />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
