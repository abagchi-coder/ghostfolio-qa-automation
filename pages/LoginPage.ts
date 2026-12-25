// importing page and locator modules from playwright
import {Page,Locator} from '@playwright/test';
//creating the Loginpage class
export class LoginPage {
    //declaring the properties of the class 
	readonly page: Page;
	readonly securityToken: Locator;
	readonly submitButton: Locator;
    readonly loginLink: Locator;
    readonly errorMessage: Locator;
//creaate constructor to initialize the properties of the class

    constructor(page: Page) {   
        //initializing the properties of the class
        this.page = page;
        //initializing the locators for the elements on the login page
        this.securityToken = page.getByLabel('Security Token');
        this.submitButton = page.getByRole('dialog').getByRole('button', { name: 'Sign in' });
        this.loginLink = page.getByRole('banner').getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.getByText('Oops! Incorrect Security Token.');

    }
    //creating methods for the class
    // Opens the start page and waits for Ghostfolio's "is anyone signed in?" check.
    // That check returns 401 for a visitor and clears the stored token, so signing in
    // before it finishes deletes the new token and Overview reloads endlessly.
    async openStartPage(): Promise<void> {
        const sessionCheck = this.page.waitForResponse(response =>
            new URL(response.url()).pathname === '/api/v1/user' &&
            response.request().method() === 'GET'
        );
        await this.page.goto('/en/start');
        await (await sessionCheck).finished();
    }
    async enterSecurityToken(token: string): Promise<void> {
        await this.securityToken.fill(token);
    }
    async clickSubmitButton(): Promise<void> {
        await this.submitButton.click();
    }
    async login(token: string): Promise<void> {
    // Your implementation
        await this.enterSecurityToken(token);
        await this.clickSubmitButton();
    }
    async clickLoginLink(): Promise<void> {
        await this.loginLink.click();


    }

}