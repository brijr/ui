import { defineConfig } from "@playwright/test"
import base from "../playwright.config"

export default defineConfig({
  ...base,
  testDir: ".",
  updateSnapshots: "none",
  snapshotPathTemplate: "{testDir}/baseline/{arg}{ext}",
  workers: 4,
  fullyParallel: true,
  timeout: 180_000,
  use: { ...base.use, reducedMotion: "reduce", deviceScaleFactor: 1 },
})
