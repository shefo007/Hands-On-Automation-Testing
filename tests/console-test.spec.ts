import {test} from '../fixtures/console.fixture';

test.describe('Page load Console Logs', () => {
    test('should not have console errors or warnings', async ({ page }) => {
        await page.goto('https://with-bugs.practicesoftwaretesting.com/');
    });
});