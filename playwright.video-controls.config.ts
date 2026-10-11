import { defineConfig } from "@playwright/test";

const port = process.env.PORT ?? "3000";
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;

// These UI regressions mock authentication, video data, tracking and YouTube.
// A fresh run needs only the development server, with no database seeding.
export default defineConfig({
  testDir: "./tests/e2e/video",
  testMatch: "player-controls.spec.ts",
  timeout: 30_000,
  expect: { timeout: 8000 },
  workers: 1,
  reporter: "list",
  use: { baseURL, screenshot: "only-on-failure", trace: "retain-on-failure" },
  webServer: {
    command: `npm run dev -- --hostname localhost --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
