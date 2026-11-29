import {test} from '../fixtures/auth';
import { expect } from '@playwright/test';

test('should display shopping cart after login', async ({ loggedInPage }) => {
    const cartlink = loggedInPage.locator('.shopping_cart_link');
    await expect(cartlink).toBeVisible();
});
