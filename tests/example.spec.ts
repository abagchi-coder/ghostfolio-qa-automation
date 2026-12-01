
import { test, expect } from '@playwright/test';

test('Ghostfolio application should load', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Ghostfolio/i);
});
