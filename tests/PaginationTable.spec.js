import {test, expect} from "@playwright/test";

test("Pagination Table - Navigate through pages and verify data", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table = await page.locator("#productTable");
    await table.scrollIntoViewIfNeeded();

    const rows = await table.locator("tbody tr");
    const totalRows = await rows.count();
    console.log("Total rows in the table: " + totalRows);

    const columns = await table.locator("thead tr th");
    const totalColumns = await columns.count();
    console.log("Total columns in the table: " + totalColumns);

    //select single product by name
    const matchedRow = await rows.filter({
        has: page.locator("td"),
        hasText: "Tablet"
    });

    await matchedRow.locator('input').check();
    await expect(matchedRow.locator('input')).toBeChecked();

    await page.waitForTimeout(2000);

    await selectProduct("Wireless Earbuds");
    await selectProduct("Smartphone");

    //reusable function to select product by name
    async function selectProduct(productName) {
        const matchedRow = await rows.filter({
            has: page.locator("td"),
            hasText: productName
        });

        await matchedRow.locator('input').check();
    }

    //read data from the table from all pages and print it to the console
    const pages = await page.locator('#pagination li a');
    console.log("Total pages", await pages.count());

    for(let p = 0; p < await pages.count(); p++){
        if(p > 0){
            await pages.nth(p).click();
        }
        for (let i=0; i < await rows.count(); i++) {
            const row = await rows.nth(i);
            const tds = row.locator("td");

            for(let j =0; j < await tds.count()-1; j++){

                console.log(await tds.nth(j).textContent())

            }
        }
    }
});