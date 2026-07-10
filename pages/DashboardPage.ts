import { expect, Page } from "@playwright/test";
import BasePage from "./BasePage";
import DashboardLocators from "../locators/dashboard.locator";

export default class DashboardPage extends BasePage {

    readonly dashboardLocators: DashboardLocators;

    constructor(page: Page) {

        super(page);

        this.dashboardLocators = new DashboardLocators(page);

    }

    async verifyDashboardLoaded() {

        await expect(this.dashboardLocators.dashboardHeading).toBeVisible();

    }

    async verifyDashboardCards() {

        await expect(this.dashboardLocators.totalOrganizationsCard).toBeVisible();

        await expect(this.dashboardLocators.activeOrganizationsCard).toBeVisible();

        await expect(this.dashboardLocators.trialOrganizationsCard).toBeVisible();

        await expect(this.dashboardLocators.suspendedOrganizationsCard).toBeVisible();

        await expect(this.dashboardLocators.totalUsersCard).toBeVisible();

        await expect(this.dashboardLocators.expiringSoonCard).toBeVisible();

    }

    async openOrganizations() {

        await this.dashboardLocators.organizationsMenu.click();

    }

    async logout() {

        await this.dashboardLocators.logoutButton.click();

    }

}