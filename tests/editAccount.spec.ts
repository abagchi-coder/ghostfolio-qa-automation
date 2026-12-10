
import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { LoginPage } from '../pages/LoginPage';
import { EditAccountPage } from '../pages/EditAccountPage';


test.describe('Account Tests', () => {

    async function loginToGhostfolio(page: import('@playwright/test').Page) {
        const loginPage = new LoginPage(page);

        await page.goto('/en/start');
        await loginPage.clickLoginLink();

        const validToken = process.env.GHOSTFOLIO_TOKEN;

        if (!validToken) {
            throw new Error('GHOSTFOLIO_TOKEN is not defined');
        }

        await loginPage.enterSecurityToken(validToken);

        // Capture the authentication request
        const authResponsePromise = page.waitForResponse(response =>
            response.url().includes('/api/v1/auth/anonymous') &&
            response.request().method() === 'POST'
        );

        await loginPage.clickSubmitButton();

        const authResponse = await authResponsePromise;

        console.log('Authentication status:', authResponse.status());

        expect(
            authResponse.ok(),
            'Ghostfolio authentication request failed'
        ).toBeTruthy();

        const authBody = await authResponse.json();

        console.log(
            'Authentication response fields:',
            Object.keys(authBody)
        );

        // Check token presence without exposing its value
        const tokenStorage = await page.evaluate(() => ({
            sessionTokenExists: !!sessionStorage.getItem('authToken'),
            localTokenExists: !!localStorage.getItem('authToken')
        }));

        console.log('Token storage status:', tokenStorage);

        // Verify that the authenticated user endpoint succeeds
        const userResponse = await page.waitForResponse(response =>
            response.url().includes('/api/v1/user') &&
            response.request().method() === 'GET'
        );

        console.log('User API status:', userResponse.status());

        expect(
            userResponse.status(),
            'User API request was not authenticated'
        ).toBe(200);
    }

    test('TC_ACCOUNT_001 - should navigate to account page and click on menu button', async ({ page }) => {

        await loginToGhostfolio(page);

        const accountPage = new AccountPage(page);

        await accountPage.clickAccountLink();

        const accountRow = page
            .getByRole('row')
            .filter({ hasText: 'My Account' });

        await expect(accountRow).toBeVisible({
            timeout: 15000
        });

        await accountPage.clickMenuButton();

        await expect(accountPage.viewDetailsbutton).toBeVisible();
        await expect(accountPage.editButton).toBeVisible();
        await expect(accountPage.deleteButton).toBeVisible();
    });

    test('TC_ACCOUNT_002 - should click on Edit button', async ({ page }) => {

        await loginToGhostfolio(page);

        const accountPage = new AccountPage(page);

        await accountPage.clickAccountLink();

        const accountRow = page
            .getByRole('row')
            .filter({ hasText: 'My Account' });

        await expect(accountRow).toBeVisible({
            timeout: 15000
        });

        await accountPage.clickMenuButton();
        await accountPage.clickEditButton();

    });

test('TC_ACCOUNT_003 - should increase cash balance by 1000', async ({ page }) => {

    await loginToGhostfolio(page);

    const accountPage = new AccountPage(page);

    await accountPage.clickAccountLink();

    const accountRow = page
        .getByRole('row')
        .filter({ hasText: 'My Account' });

    await expect(accountRow).toBeVisible({ timeout: 15000 });

    await accountPage.clickMenuButton();
    await accountPage.clickEditButton();

    const editAccountPage = new EditAccountPage(page);

    const currentBalance =
        await editAccountPage.getCurrentCashBalance();

    const updatedBalance = currentBalance + 1000;

    console.log('Previous balance:', currentBalance);
    console.log('Updated balance:', updatedBalance);

    await editAccountPage.updateCashBalance(updatedBalance);

    await expect(editAccountPage.saveButton).not.toBeVisible();

});


});
