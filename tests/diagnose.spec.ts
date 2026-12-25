import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Temporary: finds the first refused (401) API call around login. Delete when done.
// Prints only the time, status, method, path and whether a login token was attached.
// It never prints the token itself.
async function run(page: Page, waitBeforeLogin: boolean): Promise<void> {
    const token = process.env.GHOSTFOLIO_TOKEN;
    if (!token) {
        throw new Error('GHOSTFOLIO_TOKEN is not defined');
    }

    const start = Date.now();
    const lines: string[] = [];
    let unauthorized = 0;
    const log = (text: string) => lines.push(`${String(Date.now() - start).padStart(6)} ms  ${text}`);

    page.on('request', (r) => {
        const { pathname } = new URL(r.url());
        if (pathname.startsWith('/api/') && lines.length < 45) {
            const signedIn = 'authorization' in r.headers();
            log(`-->     ${r.method()} ${pathname}  token attached: ${signedIn ? 'yes' : 'NO'}`);
        }
    });
    page.on('response', (r) => {
        const { pathname } = new URL(r.url());
        if (!pathname.startsWith('/api/')) return;
        if (r.status() === 401) unauthorized++;
        if (lines.length < 45) log(`<-- ${r.status()} ${r.request().method()} ${pathname}`);
    });

    const loginPage = new LoginPage(page);
    await page.goto('/en/start');
    if (waitBeforeLogin) {
        await page.waitForLoadState('networkidle');
    }
    log('=== opening the Sign in dialog');
    await loginPage.clickLoginLink();
    await loginPage.login(token);
    log('=== Sign in clicked');
    await expect(page).toHaveURL(/\/en\/home$/);
    log('=== reached /en/home');

    await page.waitForTimeout(4000);
    const before = unauthorized;
    await page.waitForTimeout(2000);
    const during = unauthorized - before;

    console.log(lines.join('\n'));
    console.log(`RESULT: ${during > 5 ? 'STILL LOOPING' : 'STABLE'} (${during} refused calls in the last 2 seconds)`);
}

test.describe.configure({ mode: 'serial' });

test('DIAGNOSE A - sign in immediately, like the smoke tests', async ({ page }) => {
    await run(page, false);
});

test('DIAGNOSE B - let the start page finish loading first', async ({ page }) => {
    await run(page, true);
});