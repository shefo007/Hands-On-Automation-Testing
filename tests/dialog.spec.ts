import {test, expect} from '@playwright/test';

test('handle dialog', async ({page}) => {
    page.on('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}, message: ${dialog.message()}`);

        if (dialog.type() === 'prompt')
            await dialog.accept('some answer');
        else if (dialog.type() === 'confirm')
            await dialog.accept();
        else
            await dialog.dismiss();
    });

    await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');
    await page.getByRole('button', { name: 'Show alert box'}).click();
    await page.getByRole('button', { name: 'Show confirm box'}).click();

});