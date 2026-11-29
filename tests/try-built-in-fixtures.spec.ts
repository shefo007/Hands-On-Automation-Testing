import { test, expect } from '@playwright/test';

test.describe('Try built-in fixtures', () => {
  test('manage browser-level settings', async ({ browser }) => {

    const context = await browser.newContext({
        viewport: { width: 1280, height: 720 },
        locale: 'en-US',
    });

    const page = await context.newPage();
    await page.goto('https://en.wikipedia.org/wiki/Playwright_(software)');
    
    expect(await page.title()).toContain('Playwright');
  });

  test('visit page should have correct page title', async ({ page }) => {
    await page.goto('https://google.com');
    await expect(page).toHaveTitle(/Google/);
  });

  test('should share cookies between pages in the same context', async ({ context }) => {
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto('https://playwright.com');
    await page1.context().addCookies([{
        name: 'test_cookie',
        value: 'test_value',
        domain: '.example.com',
        path: '/',
    }]);

    await page2.goto('https://playwright.com');
    const cookies = await page2.context().cookies();
    const testCookie = cookies.find(cookie => cookie.name === 'test_cookie');

    expect(testCookie).toBeDefined();
    expect(testCookie?.value).toBe('test_value');

    await page1.close();
    await page2.close();
  });

  test('API request should return a successful response', async ({ request }) => {
    
    const response = await request.get('https://api.github.com/repos/microsoft/playwright');
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.name).toBe('playwright');
  });


});