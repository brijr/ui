import type { MetadataRoute } from "next"

import { screens } from "@/components/lab/screens/catalog"
import { labEntries } from "@/components/lab/entries"

const site = "https://ui.bridger.to"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site },
    { url: `${site}/foundations` },
    { url: `${site}/examples` },
    { url: `${site}/screens` },
    ...screens.map(({ name }) => ({ url: `${site}/screens/${name}` })),
    ...labEntries.map(({ name }) => ({ url: `${site}/lab/${name}` })),
  ]
}
