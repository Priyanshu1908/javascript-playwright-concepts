import {test, expect} from '@playwright/test';

test('More Locators', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // await page.waitForSelector('img[alt="company-branding"]');
    
    const logo = await page.getByAltText('company-branding');

    await expect(logo).toBeVisible();

    const userNameInput = await page.getByPlaceholder('Username');
    await expect(userNameInput).toBeVisible();
    await userNameInput.fill('Admin');

    const passwordInput = await page.getByPlaceholder('Password');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill('admin123');

    const loginButton = await page.getByRole('button', { type: 'submit' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    await expect(page.getByText('Time at Work')).toBeVisible();

});