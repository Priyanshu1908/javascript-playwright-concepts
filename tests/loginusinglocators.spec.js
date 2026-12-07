import {test, expect} from '@playwright/test';

test('Locators', async({ page }) => {

    await page.goto('https://demoblaze.com/');

    // Click on the login button using property locator
    await page.locator("id=login2").click();
    
    // Fill the username and password fields using CSS selectors
    await page.fill("#loginusername", "pavanol");

    await page.fill("#loginpassword", "test@123");

    //Click on the login button using XPath locator
    await page.locator("//button[normalize-space()='Log in']").click();

    const logoutLocator = await page.locator("#logout2");
    
    await expect(logoutLocator).toBeVisible();

    await page.close();

});