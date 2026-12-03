import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './e2e',
  retries: 0,
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop Chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile Chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run build && npm run preview --workspace client -- --host 127.0.0.1 --port 4173 --strictPort',
    env: { VITE_DEMO: 'true' },
    url: baseURL,
    timeout: 120_000,
  },
});
