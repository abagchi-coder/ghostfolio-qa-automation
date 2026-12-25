import {Page, Locator} from '@playwright/test';
export class OverViewPage {
    readonly page: Page;
    readonly overviewLink: Locator;
    readonly holdingPagelink: Locator;
    readonly summaryPagelink: Locator;


    constructor(page: Page) {
        this.page = page;
            this.overviewLink = page.getByRole('link', {
        name: 'Overview',
        exact: true
    });

    this.holdingPagelink = page.getByRole('tab', {
        name: 'Holdings',
        exact: true
    });

    this.summaryPagelink = page.getByRole('tab', {
        name: 'Summary',
        exact: true
    });
   
    }
    //function to click on overview link

    async clickOverviewLink(): Promise<void> {
        await this.overviewLink.click();
    }
    //function to click on holdings link
    async clickHoldingPageLink(): Promise<void> {
        await this.holdingPagelink.click();
    }
    //function to click on summary link
    async clickSummaryPageLink(): Promise<void> {
        await this.summaryPagelink.click();
    }       
    
}