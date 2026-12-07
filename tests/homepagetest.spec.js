const {test, expect} = require('@playwright/test');

test('Homepage has \'STORE\' in title', async ({ page }) => {
  
  await page.goto('https://demoblaze.com/');

  const title = await page.title();
  console.log(`Page title: ${title}`);

  await expect(page).toHaveTitle('STORE');

  const url = await page.url();
  console.log(`Page URL: ${url}`);

  await expect(page).toHaveURL('https://demoblaze.com/');

  await page.close();

});