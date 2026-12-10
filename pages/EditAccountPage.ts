import {Page, Locator} from "@playwright/test";
export class EditAccountPage {
    readonly page: Page;
    readonly accountNameInput: Locator;
    readonly accountCurrencyInput: Locator;
    readonly accountCashBalanceInput: Locator;
    readonly accountNotesInput: Locator;
    readonly saveButton: Locator;
    readonly cancelButton: Locator;
 

    constructor(page: Page) {
        this.page = page;
        this.accountNameInput = page.getByLabel('Name');
        this.accountCurrencyInput = page.getByLabel('Currency');
        this.accountCashBalanceInput = page.getByLabel('Cash Balance');
        this.accountNotesInput = page.getByLabel('Notes');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        
    }
        async getCurrentCashBalance(): Promise<number> {
        const currentValue = await this.accountCashBalanceInput.inputValue();
        return Number(currentValue.replace(/,/g, ''));
    }
 async updateCashBalance(newBalance: number): Promise<void> {
        await this.accountCashBalanceInput.fill(String(newBalance));
        await this.saveButton.click();
    }
}


