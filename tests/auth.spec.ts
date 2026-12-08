import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

//test login
test.describe('Login Tests', () => {
    test('TC01-should login with valid security token', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.page.goto('en/start');
        await loginPage.clickLoginLink();
        
        const validToken = process.env.GHOSTFOLIO_TOKEN;
        if (!validToken) {
                 throw new Error('GHOSTFOLIO_TOKEN is not defined');
                        }
        expect(validToken).toBeTruthy();
        await loginPage.enterSecurityToken(validToken);
        await loginPage.clickSubmitButton();
        await expect(page).toHaveURL('en/home');  
        
    });
    test('TC_AUTH_002 - should reject invalid security token', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/en/start');
    await loginPage.clickLoginLink();

    await loginPage.login('INVALID_TOKEN_12345');
    await expect(loginPage.errorMessage).toBeVisible();

    });
});



