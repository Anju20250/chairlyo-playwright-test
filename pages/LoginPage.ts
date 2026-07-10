import { expect, Page } from "@playwright/test";
import BasePage from "./BasePage";
import LoginLocators from "../locators/login.locator";

export default class LoginPage extends BasePage {
    readonly loginlocators: LoginLocators;

    constructor(page: Page) {
        super(page);
        this.loginlocators = new LoginLocators(page);
    }

    async fillEmail(email: string) {
        await this.loginlocators.emailInput.fill(email);
    }

    async verifyEmailFieldValue(email: string) {
        await expect.soft(this.loginlocators.emailInput).toHaveValue(email);
    }

    async fillPassword(password: string) {
        await this.loginlocators.passwordInput.fill(password);
    }

 async verifyPasswordFieldValue(password: string) {
        await expect(this.loginlocators.passwordInput).toHaveValue(password);
    }

    async clickLoginButton() {
        await this.loginlocators.loginButton.click();
    }

    async loginToChairlyo(email: string, password: string) {
        await this.loginlocators.emailInput.fill(email);
        await this.loginlocators.passwordInput.fill(password);
       // await this.loginlocators.loginButton.waitFor({state:'visible',timeout:5000});
        await this.loginlocators.loginButton.waitFor();
        await this.loginlocators.loginButton.click();
    }

    async verifyLoginSuccess() {
        await expect(this.loginlocators.alertMessage).toBeVisible();
        await expect(this.loginlocators.alertMessage).toHaveText("SuccessLogin successful!");
        await expect(this.loginlocators.dashboard).toBeVisible();
    }

    async verifyLoginFailure() {
        await expect(this.loginlocators.alertMessage).toBeVisible();
        await expect(this.loginlocators.alertMessage).toHaveText("Error");
    }

    async verifyDashboard() {
        await expect(this.loginlocators.dashboard).toBeVisible();
    }
}