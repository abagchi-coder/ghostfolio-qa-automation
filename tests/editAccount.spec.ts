import { test, expect, Page } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { LoginPage } from '../pages/LoginPage';
import { EditAccountPage } from '../pages/EditAccountPage';

test.describe('Account Tests', () => {

    // Reusable login helper
    async function loginToGhostfolio(page: Page): Promise<void> {
        const loginPage = new LoginPage(page);

        const validToken = process.env.GHOSTFOLIO_TOKEN;

        if (!validToken) {
            throw new Error('GHOSTFOLIO_TOKEN is not defined');
        }

        await loginPage.openStartPage();
        await loginPage.clickLoginLink();
        await loginPage.enterSecurityToken(validToken);

        // Register response listeners before submitting login
        const authResponsePromise = page.waitForResponse(response =>
            response.url().includes('/api/v1/auth/anonymous') &&
            response.request().method() === 'POST'
        );

        const userResponsePromise = page.waitForResponse(response =>
            response.url().includes('/api/v1/user') &&
            response.request().method() === 'GET'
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

        // Verify token storage without exposing the token
        const tokenStorage = await page.evaluate(() => ({
            sessionTokenExists: !!sessionStorage.getItem('authToken'),
            localTokenExists: !!localStorage.getItem('authToken')
        }));

        console.log('Token storage status:', tokenStorage);

        // Verify authenticated user request
        const userResponse = await userResponsePromise;

        console.log('User API status:', userResponse.status());

        expect(
            userResponse.status(),
            'User API request was not authenticated'
        ).toBe(200);
    }

    // TC_ACCOUNT_001: Account page and menu
    test('TC_ACCOUNT_001 - should navigate to account page and click on menu button', async ({ page }) => {

        await loginToGhostfolio(page);

        const accountPage = new AccountPage(page);

        const accountsResponsePromise = page.waitForResponse(response =>
            response.url().includes('/api/v1/accounts') &&
            response.request().method() === 'GET'
        );

        await accountPage.clickAccountLink();

        const accountsResponse = await accountsResponsePromise;

        console.log('Accounts API status:', accountsResponse.status());

        expect(
            accountsResponse.status(),
            'Accounts API request failed'
        ).toBe(200);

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

    // TC_ACCOUNT_002: Open Edit Account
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

    // TC_ACCOUNT_003: Increase cash balance
    test('TC_ACCOUNT_003 - should increase cash balance by 1000', async ({ page }) => {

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

        const editAccountPage = new EditAccountPage(page);

        const currentBalance =
            await editAccountPage.getCurrentCashBalance();

        const updatedBalance = currentBalance + 1000;

        console.log('Previous balance:', currentBalance);
        console.log('Updated balance:', updatedBalance);

        await editAccountPage.updateCashBalance(updatedBalance);

        await expect(editAccountPage.saveButton).not.toBeVisible();

        // Verify updated cash balance
        const newBalance =
            await editAccountPage.getCurrentCashBalance();

        console.log('New balance:', newBalance);

        expect(newBalance).toBe(updatedBalance);
    });

});