import { test, expect } from "@playwright/test";
import OrganizationPage from "../pages/OrganizationPage";


test.describe("Organizations Module",()=>{

let organizationsPage: OrganizationPage;

test.beforeEach(async({page})=>{
    organizationsPage = new OrganizationPage(page);
    await page.goto('URL');
});

test("Verify organization page",async()=>{

    await organizationsPage.verifyOrganizationPage();

});

test("Search organization",async()=>{
    await organizationsPage.searchOrganization(
        "asdf"
    );

});

test("Verify organization table data",async()=>{


    const count = await organizationsPage.getOrganizationCount();
    expect(count).toBeGreaterThan(0);

});

test("Navigate next page",async()=>{

    await organizationsPage.clickNextPage();
});
});