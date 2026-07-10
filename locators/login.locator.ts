import { Locator, Page } from "@playwright/test";

export default class LoginLocators {

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly alertMessage: Locator;
    readonly dashboard:Locator;

    constructor(page: Page) {

        this.emailInput = page.locator('[type="email"]');

        this.passwordInput = page.locator('[type="password"]');

        this.loginButton = page.locator('button[type="submit"]');

        this.alertMessage = page.getByRole('alert');
        this.dashboard=page.getByText('Dashboard').nth(1);

    }

}