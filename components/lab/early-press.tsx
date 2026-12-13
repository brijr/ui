// Opt in only to discrete actions in known lab examples. Never
// simulate typing, drag gestures, navigation, form submissions or file picks.
const targets = {
  "/screens/docs": "[data-lab-press=drawer]",
  "/screens/photos":
    '[data-lab-press=drawer], [aria-label="Previous photo"], [aria-label="Next photo"]',
  "/screens/settings": "[role=switch]",
  "/screens/records": "[role=checkbox], [role=radio], th button",
  "/screens/kit": "[role=radio], [role=switch]",
  "/screens/files": "[role=radio]",
  "/screens/product": "[role=radio]",
  "/screens/issues": "button[id^=row-], [role=checkbox]",
  "/lab/accordion": "[data-slot=accordion-trigger]",
  "/lab/button": "#example button, #pending button",
  "/lab/checkbox": "[role=checkbox]",
  "/lab/copy-button": "[data-status]",
  "/lab/dialog": "[aria-haspopup=dialog]",
  "/lab/overlay-host": "#confirm button",
  "/lab/radio-group": "[role=radio]",
  "/lab/share-button": "[data-status]",
  "/lab/switch": "[role=switch]",
  "/lab/theme-toggle": "[aria-pressed]",
}

// Run before the server HTML becomes clickable, even if every external
// script is stalled. The selector is data, never interpolated into the script.
// Keep only the latest intent. Discard stale actions and never try to extend
// browser activation for clipboard access or sharing. A dialog needs its
// trigger focused before opening so WebKit has a focus return target.
const capture = `(() => {
  // Match UI SDK before the parser reaches the shortcut in the sidebar.
  if (/Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent))
    document.documentElement.dataset.apple = ""
  // Set the saved density before any specimen is painted, including on reload.
  try {
    if (localStorage.getItem("lab-view") === "compact")
      document.documentElement.dataset.compactSpecimens = ""
  } catch {}
  const script = document.currentScript
  const path = location.pathname
  const target = JSON.parse(script.dataset.targets)[path]
  const screen = path.startsWith("/screens/") && target
  if (path.startsWith("/screens/") && !screen) return
  const demo = path.startsWith("/lab/")
    ? [target, "[data-specimen-action]"].filter(Boolean).join(", ")
    : null
  const waiting = new Set(screen ? ["screen"] : ["nav", "header"])
  if (demo) waiting.add("demo")
  const controller = new AbortController()
  const options = { capture: true, signal: controller.signal }
  let pending
  const cancel = () => { pending = null }
  const eligible = button => button && button.isConnected && !button.form &&
    !button.matches(':disabled,[aria-disabled=true],[data-disabled],[data-readonly],[data-pending]')

  // Keep the focused textarea's live value independent of its server
  // default. Otherwise setting defaultValue during hydration can collapse a
  // selection before the first input event, even before layout effects run.
  if (path === "/screens/docs") {
    document.addEventListener("focusin", ({target}) => {
      if (target instanceof HTMLTextAreaElement && target.value === target.defaultValue)
        target.value = target.defaultValue
    }, options)
  }
  window.addEventListener("pointerdown", cancel, options)
  window.addEventListener("keydown", cancel, options)
  document.addEventListener("visibilitychange", cancel, options)
  window.addEventListener("pagehide", cancel, options)
  window.addEventListener("click", event => {
    cancel()
    if (location.pathname !== path) return controller.abort()
    if (!event.isTrusted || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const button = event.target.closest?.('button[type=button]')
    if (!eligible(button)) return
    const scope = screen && button.matches(screen)
      ? "screen"
      : button.closest("[data-lab-press]")?.dataset.labPress
    if (!waiting.has(scope) || (scope === "demo" && !button.matches(demo))) return
    event.stopPropagation()
    event.preventDefault()
    pending = { button, scope, time: performance.now() }
  }, options)

  script.addEventListener("lab-ready", ({detail}) => {
    waiting.delete(detail)
    if (!waiting.size) controller.abort()
    if (pending?.scope !== detail) return
    const { button, time } = pending
    cancel()
    if (location.pathname !== path || document.hidden || !eligible(button)) return
    if (performance.now() - time > 2000) return
    if (button.hasAttribute("data-status") && navigator.userActivation?.isActive === false) return
    if (detail === "nav" || button.matches('#confirm button,[aria-haspopup=dialog]')) {
      button.focus({ preventScroll: true })
    }
    button.click()
  }, options)
})()`

export function EarlyPress() {
  return (
    <script
      id="lab-early-press"
      data-targets={JSON.stringify(targets)}
      dangerouslySetInnerHTML={{ __html: capture }}
    />
  )
}
