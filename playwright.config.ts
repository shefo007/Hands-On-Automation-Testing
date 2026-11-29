import { defineConfig, devices } from '@playwright/test';

declare const process: { env: { CI?: string } };

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  
  testIgnore: '**/*.unit.ts',
  
  
  /* Run tests in files in parallel */
  timeout: 30000,
  /* run every test (no matter which file it’s in) in parallel */
  // fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'test-results' , open: 'never'}],
    ['json', { outputFile: 'test-results/test-results.json' }],
  ],
  /* Shared settings for all the projects below. 
  See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    // browserName: 'chromium',
    headless: false,
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
    // storageState: 'loggedInState.json',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // viewport: { width: 1920, height: 1080 },
        channel: 'chrome',
      },
    },

    // {
    //   name: 'mobile-chrome',
    //   use: {
    //     ...devices['Pixel 10 Pro'],
    //     channel: 'chrome',
    //     // isMobile: true,
    //   },
    // }

    // {
    //   name: 'mobile-chrome',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     channel: 'chrome',
    //     isMobile: false,
    //   },
    // }
  ]

  /* Run Lightpanda server before starting the tests */
  // webServer: {
  //   command: 'lightpanda serve',
  //   url: 'http://127.0.0.1:9222',
  //   reuseExistingServer: !process.env.CI,
  //   stdout: 'pipe',
  // },

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
