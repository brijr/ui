import { readFile } from "node:fs/promises"
import { cache } from "react"

/** Custom properties by name, without the leading dashes. */
export type Tokens = Record<string, string>

/**
 * The values app/globals.css ships, so the foundations page can't drift from
 * them. Dark repeats the light values it leaves alone, as the cascade does.
 */
export const readTokens = cache(async () => {
  const css = (await readFile("app/globals.css", "utf8")).replaceAll(
    /\/\*[\s\S]*?\*\//g,
    ""
  )
  const light = block(css, ":root")
  return {
    light,
    dark: { ...light, ...block(css, ".dark") },
    theme: block(css, "@theme inline"),
  }
})

// Only the top-level blocks start a line. Those inside media queries are
// indented, and so are their closing braces.
function block(css: string, selector: string): Tokens {
  const start = css.indexOf("\n" + selector + " {")
  if (start === -1) throw new Error(`app/globals.css has no ${selector} block`)
  const body = css.slice(start, css.indexOf("\n}", start))
  return Object.fromEntries(
    Array.from(body.matchAll(/--([\w-]+):\s*([^;]+);/g), ([, name, value]) => [
      name,
      value.replaceAll(/\s+/g, " ").trim(),
    ])
  )
}
