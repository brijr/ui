import { defineConfig } from "@playwright/test"

const origin = process.env.TEST_BASE_URL
const local = "http://127.0.0.1:3220"

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: {
    baseURL: origin || local,
    viewport: { width: 1080, height: 769 },
    trace: "retain-on-failure",
  },
  webServer: origin
    ? undefined
    : {
        command:
          "bun run build && bun run start --hostname 127.0.0.1 --port 3220",
        url: local,
        timeout: 180_000,
      },
})
