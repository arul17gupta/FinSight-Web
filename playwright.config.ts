import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end tests against a running FinSight server.
 *
 * Start the server first (see README), then `pnpm test:e2e`. The specs expect the seeded demo
 * data with writes allowed (FINSIGHT_DEMO_SEED=true, FINSIGHT_DEMO_READ_ONLY=false).
 * They run in the installed Microsoft Edge, so no browser download is needed; set
 * PW_CHANNEL=chrome to use Chrome instead.
 */
const WEB_URL = process.env.E2E_WEB_URL ?? 'http://localhost:5173'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // the specs share one database
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 60_000,
  use: {
    baseURL: WEB_URL,
    channel: process.env.PW_CHANNEL ?? 'msedge',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Edge'], channel: process.env.PW_CHANNEL ?? 'msedge' },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], channel: process.env.PW_CHANNEL ?? 'msedge' },
      testMatch: /navigation\.spec\.ts/,
    },
  ],
  webServer: {
    command: 'pnpm dev --port 5173 --strictPort',
    url: WEB_URL,
    reuseExistingServer: true,
    timeout: 60_000,
  },
})
