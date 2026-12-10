import {Page, Locator} from '@playwright/test';
export class AccountPage {
    readonly page: Page;
    readonly accountLink: Locator;
    readonly menuButton: Locator;
    readonly viewDetailsbutton: Locator;
    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly confirmDeleteButton: Locator;
    readonly cancelDeleteButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accountLink = page.getByRole('link', { name: 'Accounts', exact: true });
        this.menuButton = page.locator('button:has(ion-icon[name="ellipsis-horizontal"])');
       this.viewDetailsbutton = page.getByRole('menuitem', { name: 'View Details' });
       this.editButton = page.getByRole('menuitem', { name: 'Edit' });
        this.deleteButton = page.getByRole('menuitem', { name: 'Delete' }); 
        this.confirmDeleteButton = page.getByRole('menuitem', { name: 'Confirm Delete' });
        this.cancelDeleteButton = page.getByRole('menuitem', { name: 'Cancel' });
    }
    //fucntion to click on account link
    async clickAccountLink(): Promise<void> {
        await this.accountLink.click();
    }   
    //function to click on menu button
    async clickMenuButton(): Promise<void> {
        await this.menuButton.click();
    }
    //function to click on view details button
    async clickViewDetailsButton(): Promise<void> {
        await this.viewDetailsbutton.click();
    }
    //function to click on edit button
    async clickEditButton(): Promise<void> {
        await this.editButton.click();
    }
    //function to click on delete button
    async clickDeleteButton(): Promise<void> {
        await this.deleteButton.click();
    }
    //function to click on confirm delete button
    async clickConfirmDeleteButton(): Promise<void> {
        await this.confirmDeleteButton.click();
    }   
    //function to click on cancel delete button
    async clickCancelDeleteButton(): Promise<void> {
        await this.cancelDeleteButton.click();
    }

}

