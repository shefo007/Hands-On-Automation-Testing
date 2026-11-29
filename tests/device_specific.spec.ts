import { test, expect, devices } from '@playwright/test';

// console.log(devices);

test('Try device emulation with iPhone 17 Pro Max', async ({ page,  browserName, isMobile }) => {
    await page.goto('https://www.github.com');
    console.log(`Running test on ${browserName} , isMobile: ${isMobile}`);

    if (isMobile) {
        await page.getByRole('button', {name: 'Toggle navigation'}).click();
        await expect(page.getByRole('link', {name: 'Sign up'})).toBeVisible();
    } else {
        await expect(page.getByRole('link', {name: 'Sign in'})).toBeVisible();
    }

});