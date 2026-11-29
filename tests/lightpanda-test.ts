import { test as base } from '@playwright/test';

export const test = base.extend({
  // Override the default browser fixture
  browser: async ({ playwright }, use) => {
    // Connect to the local Lightpanda CDP server
    const browser = await playwright.chromium.connectOverCDP('ws://127.0.0.1:9222');
    
    // Pass the connected Lightpanda instance to your tests
    await use(browser);
    
    // Clean up the connection after the test completes
    await browser.close();
  },
});

// Re-export expect so you only need one import in your spec files
export { expect } from '@playwright/test';