import{expect, test}from '@playwright/test';

test.beforeEach('Kerala Property Test', async ({ page }) => {

    await page.goto('https://keralaproperty.in/member/register/');
});

test('Verify the title of the page', async ({ page })=>{
        await expect.soft(page).toHaveTitle("Real Estate Website in Kerala - Buy,Sell,Rent | Kerala Property");
});

test("Verify the dropdown selection", async({page})=>{
        const dropdown = await page.getByRole('combobox');
        await dropdown.selectOption({ label: 'Builder'});

         await page.locator('#utitle').fill("baby rugma");
    await page.locator('#umail').fill("somemail@gmail.com");
    await page.locator('#memberpass').fill("12345678");
    await page.locator('#repass').fill("12345678");
    await page.locator('#umobile').fill("9488563207");

    
    await page.screenshot({path:'.//Screenshot/fullpage.png'});
        
});

// test("Fill details",async ({page})=>{

   

//     await page.locator('#utitle').fill("baby rugma");
//     await page.locator('#umail').fill("somemail@gmail.com");
//     await page.locator('#memberpass').fill("12345678");
//     await page.locator('#repass').fill("12345678");
//     await page.locator('#umobile').fill("9488563207");

    
//     await page.screenshot({path:'.//Screenshot/fullpage.png'});

// });

        
    

