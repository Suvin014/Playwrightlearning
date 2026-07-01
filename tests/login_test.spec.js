import {test, expect, locator} from '@playwright/test';

test('Login test', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');
const username = page.locator('#user-name');
const password = page.locator('#password');
await gotourl('https://www.saucedemo.com/');
await password.fill('secret_sauce');
await page.locator('#login-button').click();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    
    });