"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const states = [
  { value: "full", label: "Full" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
] as const

type ScreenState = (typeof states)[number]["value"]

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("popstate", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("popstate", listener)
  }
}

/** The state in the URL. The page is static, so it starts full and follows. */
export function useScreenState(): ScreenState {
  return React.useSyncExternalStore(
    subscribe,
    () => {
      const wanted = new URLSearchParams(location.search).get("state")
      return states.find(({ value }) => value === wanted)?.value ?? "full"
    },
    () => "full"
  )
}

export function setScreenState(state: ScreenState) {
  const url = new URL(location.href)
  if (state === "full") url.searchParams.delete("state")
  else url.searchParams.set("state", state)
  history.replaceState(null, "", url)
  listeners.forEach((listener) => listener())
}

/** Shows a screen full, empty, loading or failed. */
export function StateMenu() {
  const state = useScreenState()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size="sm" variant="ghost" />}>
        <span className="sr-only">State: </span>
        {states.find(({ value }) => value === state)?.label}
        <ChevronDownIcon data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          aria-label="State"
          value={state}
          onValueChange={(value) => {
            if (value) setScreenState(value as ScreenState)
          }}
        >
          {states.map(({ value, label }) => (
            <DropdownMenuRadioItem key={value} value={value}>
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
