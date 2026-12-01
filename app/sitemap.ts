import type { MetadataRoute } from "next"

import { labEntries } from "@/components/lab/entries"

const site = "https://ui.bridger.to"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site },
    { url: `${site}/examples` },
    ...labEntries.map(({ name }) => ({ url: `${site}/lab/${name}` })),
  ]
}
