import { codeToHtml, pierreDark, pierreLight } from "@pierre/highlights"

/** The code block's background in each theme: `--card`. */
const surfaces = { l: "#ffffff", d: "#171717" } as const

function channels(hex: string) {
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))
}

function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((value) => {
    const c = value / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: number[], b: number[]) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/**
 * Some theme colors fall short of 4.5:1 on the card. Mix each one toward
 * black, or white in dark mode, until it passes.
 */
function readable(hex: string, scheme: keyof typeof surfaces) {
  const surface = channels(surfaces[scheme])
  const toward = scheme === "l" ? 0 : 255
  let rgb = channels(hex)
  for (let step = 0; step < 20 && contrast(rgb, surface) < 4.5; step++) {
    rgb = rgb.map((value) => Math.round(value + (toward - value) * 0.1))
  }
  return `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`
}

/**
 * Highlights code at build time, as the inside of a `code` element. Each token
 * carries its light color as `--l` and its dark one as `--d`. The names are
 * short because a page can hold thousands of tokens.
 */
export function highlight(code: string, lang: "tsx" | "bash") {
  const html = new TextDecoder().decode(
    codeToHtml(code, {
      lang,
      themes: { l: pierreLight, d: pierreDark },
      defaultColor: false,
      cssVariablePrefix: "--",
    })
  )
  const inner = html.slice(
    html.indexOf("<code>") + "<code>".length,
    html.lastIndexOf("</code>")
  )
  return inner.replaceAll(
    /--(l|d):(#[0-9a-f]{6})/g,
    (_, scheme: keyof typeof surfaces, hex: string) =>
      `--${scheme}:${readable(hex, scheme)}`
  )
}
