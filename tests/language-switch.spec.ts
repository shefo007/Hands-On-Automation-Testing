import { test, expect } from '@playwright/test';

test('Change article language to Deutsch', async ({ page }) => {
    
    await page.goto('https://en.wikipedia.org/wiki/Playwright_(software)');

    await page.getByRole('button', { name: '4 languages' }).click();
    
    await page.getByRole('link', { name: 'Deutsch' }).click();
    
    await page.waitForURL('https://de.wikipedia.org/wiki/Playwright_(Software)');
    
    expect(page.url()).toContain('de.wikipedia.org');
    console.log('Successfully navigated to German Wikipedia.');
});