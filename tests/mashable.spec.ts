import { test, expect } from '@playwright/test';

test('Mashable loads, search returns results, and the Tech tag filters posts', async ({ page }) => {
  await page.goto('https://me.mashable.com/');
  await expect(page).toHaveTitle(/Mashable/i);

  const searchInput = page.getByLabel('Search Mashable Content');
  const searchLabel = page.locator('span.searchlabel:visible');
  if (await searchLabel.count()) {
    await searchLabel.click();
  } else {
    await page.locator('#sprite-search-solid').click();
  }
  await expect(searchInput).toBeVisible();
  await searchInput.fill('Apple');
  await searchInput.press('Enter');

  await expect(page).toHaveURL(/\/se\/\?q=Apple/);
  await expect(page.getByRole('heading', { name: /Search results:\s*Apple/i })).toBeVisible();
  const searchResults = page.locator('h2.article-title a');
  await expect(searchResults.filter({ hasText: /Apple/i }).first()).toBeVisible();

  await page.locator('a[href$="/tech/"]:visible').first().click();

  await expect(page).toHaveURL(/\/tech\/?$/);
  await expect(page.getByRole('heading', { name: /^Tech$/i })).toBeVisible();
  const techPosts = page.locator('main a[href*="/tech/"]');
  await expect(techPosts.first()).toBeVisible();
  await expect(techPosts.first()).toHaveAttribute('href', /\/tech\/\d+\//);
});
