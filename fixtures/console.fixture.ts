import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ noConsoleErrors: void }>({
    noConsoleErrors: [ async ({ page }, use) => {
        const consoleErrors: string[] = [];

        page.on('console', msg => {
            if (msg.type() === 'error' || msg.type() === 'warning') {
                consoleErrors.push('\n' + msg.text());
            }
        });

        await use();
        expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join()}`).toHaveLength(0);
        
    }, { auto: true }],
    
});



