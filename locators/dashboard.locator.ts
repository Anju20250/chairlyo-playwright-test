import { Locator, Page } from "@playwright/test";

export default class DashboardLocators {

    readonly dashboardtext: Locator;
    readonly organizationsMenu: Locator;
    readonly plansPricingMenu: Locator;
    readonly platformSettingsMenu: Locator;
    readonly dashboardHeading: Locator;
    readonly totalOrganizationsCard: Locator;
    readonly activeOrganizationsCard: Locator;
    readonly trialOrganizationsCard: Locator;
    readonly suspendedOrganizationsCard: Locator;
    readonly totalUsersCard: Locator;
    readonly expiringSoonCard: Locator;
    readonly profileName: Locator;
    readonly logoutButton: Locator;

    constructor(private page: Page) {

        this.dashboardtext = page.getByText("Dashboard", { exact: true });
        this.organizationsMenu = page.getByText("Organizations", { exact: true });
        this.plansPricingMenu = page.getByText("Plans & Pricing", { exact: true });
        this.platformSettingsMenu = page.getByText("Platform Settings", { exact: true });

        this.dashboardHeading = page.getByRole("heading", {
            name: "Dashboard"
        });

        this.totalOrganizationsCard = page.getByText("Total Organizations", {
            exact: true
        });

        this.activeOrganizationsCard = page.getByText("Active Organizations", {
            exact: true
        });

        this.trialOrganizationsCard = page.getByText("Trial Organizations", {
            exact: true
        });

        this.suspendedOrganizationsCard = page.getByText("Suspended Organizations", {
            exact: true
        });

        this.totalUsersCard = page.getByText("Total Users", {
            exact: true
        });

        this.expiringSoonCard = page.getByText("Expiring Soon", {
            exact: true
        });

        this.profileName = page.getByText("System Admin", {
            exact: true
        });

        this.logoutButton = page.locator("button").last();
    }
}