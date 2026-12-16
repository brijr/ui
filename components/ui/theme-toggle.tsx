"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

type ColorScheme = "light" | "dark"
type ColorSchemeChoice = ColorScheme | "system"

function asScheme(value: string | undefined): ColorScheme | undefined {
  return value === "light" || value === "dark" ? value : undefined
}

const noSubscription = () => () => {}

/**
 * False on the server and while hydrating, then true. A stored theme, as
 * next-themes reads it, is known in the browser's first render but not on the
 * server, and React keeps the server's attributes when the two disagree.
 */
function useHydrated() {
  return React.useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  )
}

function systemScheme(): ColorScheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

/**
 * Switches between light and dark. The app keeps the choice, usually with
 * next-themes: pass `theme`, `resolvedTheme` and `setTheme` as `value`,
 * `resolvedValue` and `onValueChange`. A press shows the other scheme, and
 * chooses "system" instead when that is the scheme the system uses.
 *
 * Before the app knows the scheme, and until the page hydrates, the icon
 * follows the `.dark` class.
 */
function ThemeToggle({
  value,
  resolvedValue,
  onValueChange,
  label = "Dark mode",
  onClick,
  variant = "ghost",
  size,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "value" | "aria-label" | "aria-pressed" | "children"
> & {
  /** The choice: "light", "dark" or "system". */
  value?: ColorSchemeChoice | (string & {})
  /** The scheme on screen. Needed while the choice is "system". */
  resolvedValue?: ColorScheme | (string & {})
  onValueChange?: (value: ColorSchemeChoice) => void
  /** The accessible name. It stays the same; `aria-pressed` says which. */
  label?: string
  children?: React.ReactNode
}) {
  const hydrated = useHydrated()
  const shown = hydrated
    ? (asScheme(resolvedValue) ?? asScheme(value))
    : undefined

  function toggle() {
    const system = systemScheme()
    const next = (shown ?? system) === "dark" ? "light" : "dark"
    onValueChange?.(next === system ? "system" : next)
  }

  return (
    <Button
      variant={variant}
      size={size ?? (children == null ? "icon-sm" : "sm")}
      data-value={hydrated ? value : undefined}
      aria-label={children == null ? label : undefined}
      aria-pressed={shown === "dark"}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (!event.defaultPrevented) toggle()
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        data-icon={children == null ? undefined : "inline-start"}
        className="grid place-items-center"
      >
        {(
          [
            ["light", SunIcon],
            ["dark", MoonIcon],
          ] as const
        ).map(([scheme, Icon]) => (
          <Icon
            key={scheme}
            // Unknown, both are shown and the `.dark` class hides one.
            data-shown={shown === undefined || scheme === shown || undefined}
            className={cn(
              "col-start-1 row-start-1 opacity-0 transition-opacity duration-(--duration-state) ease-(--easing-enter) data-shown:opacity-100 motion-safe:blur-[3px] motion-safe:transition-[opacity,scale,filter] motion-safe:not-data-shown:scale-30 motion-safe:data-shown:blur-none",
              shown === undefined &&
                (scheme === "light" ? "dark:hidden" : "hidden dark:block")
            )}
          />
        ))}
      </span>
      {children}
    </Button>
  )
}

export { ThemeToggle, type ColorScheme, type ColorSchemeChoice }
