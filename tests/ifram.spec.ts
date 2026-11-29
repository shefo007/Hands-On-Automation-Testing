import { test, expect } from '@playwright/test';

test('Interact with iframe', async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/embedded-pages/iframes/');
    // const frame = page.frameLocator('#alist').first();
    const frame = page.locator('#alist').contentFrame().first();

    await expect(frame.getByRole('heading', { name: 'iFrame' })).toBeVisible();
});