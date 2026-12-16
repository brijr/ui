import { fixtures as content } from "./content"
import { fixtures as dataDisplay } from "./data-display"
import { fixtures as forms } from "./forms"
import { fixtures as formsChoice } from "./forms-choice"
import { fixtures as overlays } from "./overlays"
import type { StressFixture } from "./types"
import { fixtures as website } from "./website"

/**
 * Dev-only worst-case fixtures, rendered at `/stress`. Keep them as
 * regression tests when a component changes.
 */
export const fixtures: StressFixture[] = [
  ...dataDisplay,
  ...formsChoice,
  ...forms,
  ...overlays,
  ...content,
  ...website,
]
