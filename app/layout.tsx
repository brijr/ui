import { Geist_Mono, Inter } from "next/font/google"
import type { Metadata, Viewport } from "next"

import "./globals.css"
import { LabShell } from "@/components/lab/chrome"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  metadataBase: new URL("https://ui.bridger.to"),
  title: { default: "brijr/ui", template: "%s · brijr/ui" },
  description:
    "Accessible React components for shadcn, built on UI SDK and Tailwind CSS v4. Copy the source into any React 19 app.",
  applicationName: "brijr/ui",
  authors: [{ name: "Bridger Tower", url: "https://bridger.to" }],
  creator: "Bridger Tower",
  // No title or description here: Next fills og:title and og:description
  // from each page's own, and setting them would pin every page to the root's.
  openGraph: { siteName: "brijr/ui", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@bridgertower" },
  alternates: {
    canonical: "./",
    types: {
      "text/markdown": "/llms.txt",
    },
  },
}

// cover paints under the notch and home indicator; the header, the main
// column, toasts and sheets pad themselves back out with env(safe-area-inset-*).
// resizes-content lets the Android keyboard shrink the layout like iOS does.
export const viewport: Viewport = {
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  // The status bar matches the top of the page: the muted header below lg,
  // the background above it. The first matching tag wins. ThemeColor in
  // theme-provider.tsx keeps these in step with the in-page theme toggle.
  themeColor: [
    {
      media: "(prefers-color-scheme: light) and (max-width: 1023.98px)",
      color: "#f5f5f5",
    },
    {
      media: "(prefers-color-scheme: dark) and (max-width: 1023.98px)",
      color: "#262626",
    },
    { media: "(prefers-color-scheme: light)", color: "#f9f9f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

// Preload both Latin faces. Keep the first layout if the network misses first paint.
const fontSans = Inter({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        fontSans.variable
      )}
    >
      <body>
        <ThemeProvider>
          <LabShell>{children}</LabShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
