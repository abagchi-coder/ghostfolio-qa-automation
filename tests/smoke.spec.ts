import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OverViewPage } from '../pages/OverViewPage';

// Reusable login function
async function loginToGhostfolio(page: any): Promise<void> {
    const token = process.env.GHOSTFOLIO_TOKEN;

    if (!token) {
        throw new Error('GHOSTFOLIO_TOKEN is not defined');
    }

    const loginPage = new LoginPage(page);

    await loginPage.openStartPage();
    await loginPage.clickLoginLink();
    await loginPage.login(token);

    await expect(page).toHaveURL(/\/en\/home$/);
}

// SMOKE TEST SUITE
test.describe('Ghostfolio Smoke Tests', () => {

    // TC_SMOKE_001 - Login
    test('TC_SMOKE_001 @smoke - should login successfully', async ({ page }) => {
  await loginToGhostfolio(page);
});

    // TC_SMOKE_002 - Overview Summary
    test('TC_SMOKE_002 @smoke - should navigate to Overview Summary', async ({ page }) => {

   /* await loginToGhostfolio(page);

    const overviewPage = new OverViewPage(page);

    await overviewPage.clickSummaryPageLink();

    await expect(overviewPage.summaryPagelink)
        .toHaveAttribute('aria-selected', 'true');

    await expect(page).toHaveURL(/\/en\/home\/summary$/);*/
    await loginToGhostfolio(page);

    const overviewPage = new OverViewPage(page);

    await expect(overviewPage.summaryPagelink).toBeVisible();

    await overviewPage.clickSummaryPageLink();

    await expect(page).toHaveURL(/\/en\/home\/summaryX$/);

    await expect(overviewPage.summaryPagelink)
        .toHaveAttribute('aria-selected', 'true');

    });


    // TC_SMOKE_003 - Overview Holdings
    test('TC_SMOKE_003 @smoke- should navigate to Overview Holdings', async ({ page }) => {

    await loginToGhostfolio(page);

    const overviewPage = new OverViewPage(page);

    await overviewPage.clickHoldingPageLink();

    await expect(page).toHaveURL(/\/en\/home\/holdings$/);

    await expect(overviewPage.holdingPagelink)
        .toHaveAttribute('aria-selected', 'true');
    });

});