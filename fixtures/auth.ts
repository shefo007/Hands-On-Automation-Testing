import { test as base, type Page } from '@playwright/test';
import { log } from 'node:console';

export const test = base.extend<{ loggedInPage: Page }>({
    loggedInPage: async ({ page }, use) => {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await page.waitForURL('https://www.saucedemo.com/inventory.html');
        log('User logged in!');
        await use(page);
        await page.click('#react-burger-menu-btn');
        await page.click('#logout_sidebar_link');
        log('Test finished, loggedInPage fixture torn down.');
    }
})