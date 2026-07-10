import { Page } from "@playwright/test";

export default class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToChairlyo(baseUrl: string) {
        await this.page.goto(baseUrl);
    }

}