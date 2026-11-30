// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const desktop = { viewport: { width: 1280, height: 800 } };
// Layout checks again at phone size, plus touch-only checks.
const phoneOnly = /(layout|touch)\.spec\.js/;
// Playwright's WebKit on Windows runs fake-clock timers ~1000x slower than on
// Linux, so long steps time out. Run WebKit locally only on macOS/Linux; CI always does.
const withWebKit = !!process.env.CI || process.platform !== 'win32';

module.exports = defineConfig({
  testDir: './specs',
  fullyParallel: true,
  timeout: 60_000,
  retries: process.env.CI ? 2 : 0,  // a test that passes on retry is reported as "flaky"
  outputDir: './test-results',
  reporter: [['list'], ['html', { open: 'never', outputFolder: './playwright-report' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    headless: true,
    serviceWorkers: 'block',    // notifications use the (mocked) constructor; SW tests opt in
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'node server.js',
    url: 'http://127.0.0.1:4173/index.html',
    reuseExistingServer: true
  },
  projects: [
    // Desktop: full suite on all three engines (Playwright's bundled browsers).
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...desktop } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...desktop } },
    ...(withWebKit ? [{ name: 'webkit', use: { ...devices['Desktop Safari'], ...desktop } }] : []),

    // Phones: layout and touch checks only.
    { name: 'android', testMatch: phoneOnly, use: { ...devices['Pixel 7'] } },   // Chromium
    ...(withWebKit ? [{ name: 'iphone', testMatch: phoneOnly, use: { ...devices['iPhone 15'] } }] : []),  // WebKit

    // Local convenience: the installed Edge, no browser download. Not in CI.
    ...(process.env.CI ? [] : [
      { name: 'edge', use: { ...devices['Desktop Edge'], ...desktop, channel: 'msedge' } }
    ])
  ]
});
