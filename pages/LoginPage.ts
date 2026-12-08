import {Page,Locator} from '@playwright/test';
export class LoginPage {
	readonly page: Page;
	readonly securityToken: Locator;
	readonly submitButton: Locator;
    readonly loginLink: Locator;
    readonly errorMessage: Locator;
//creaate constructor

    constructor(page: Page) {   
        this.page = page;
        this.securityToken = page.getByLabel('Security Token');
        this.submitButton = page.getByRole('dialog').getByRole('button', { name: 'Sign in' });
        this.loginLink = page.getByRole('banner').getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.getByText('Oops! Incorrect Security Token.');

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

