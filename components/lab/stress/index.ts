import { fixtures as content } from "./content"
import { fixtures as dataDisplay } from "./data-display"
import { fixtures as forms } from "./forms"
import { fixtures as overlays } from "./overlays"
import type { StressFixture } from "./types"

/**
 * Dev-only worst-case fixtures, rendered at `/stress`. Keep them as
 * regression tests when a component changes.
 */
export const fixtures: StressFixture[] = [
  ...dataDisplay,
  ...forms,
  ...overlays,
  ...content,
]
