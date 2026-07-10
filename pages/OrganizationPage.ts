import { Page } from "@playwright/test";
import OrganizationsLocators from "../locators/organization.locator";


export default class OrganizationsPage {


    private locator: OrganizationsLocators;


    constructor(private page: Page){

        this.locator = new OrganizationsLocators(page);

    }


    async verifyOrganizationPage(){

        await this.locator.organizationHeading
            .isVisible();

        await this.locator.organizationDescription
            .isVisible();

    }



    async searchOrganization(name:string){

        await this.locator.searchOrganizationInput
            .fill(name);

    }



    async clickAddOrganization(){

        await this.locator.addOrganizationButton
            .click();

    }



    async getOrganizationCount(){

        return await this.locator.organizationRows
            .count();

    }


    async clickNextPage(){

        await this.locator.nextButton.click();

    }


}