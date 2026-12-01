/* eslint-disable shadcn/no-inline-styles -- ImageResponse has no stylesheet */
import { ImageResponse } from "next/og"

export const alt = "brijr/ui, a shadcn component registry built on UI SDK"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "white",
        color: "#0a0a0a",
      }}
    >
      <div style={{ fontSize: 72, letterSpacing: "-0.03em" }}>brijr/ui</div>
      <div style={{ fontSize: 40, color: "#6b6b6b" }}>
        A shadcn component registry built on UI SDK
      </div>
    </div>,
    size
  )
}
