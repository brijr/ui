import { useEffect } from "react"

// The page and navigation can hydrate while the dynamic demo is still loading.
// Hand back each region as soon as its own handlers are attached.
export function usePressReady(
  scope: "nav" | "header" | "demo" | "drawer" | "settings"
) {
  useEffect(() => {
    document
      .getElementById("lab-early-press")
      ?.dispatchEvent(new CustomEvent("lab-ready", { detail: scope }))
  }, [scope])
}
