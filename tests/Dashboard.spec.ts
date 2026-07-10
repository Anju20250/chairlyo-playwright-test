// import { test } from "../fixtures/fixtures";
// import LoginPage from "../pages/LoginPage";
// import DashboardPage from "../pages/DashboardPage";


// test.describe("Dashboard Tests", () => {


//     let loginPage: LoginPage;
//     let dashboardPage: DashboardPage;



//     test.beforeEach(async ({ page, baseUrl }) => {


//         loginPage = new LoginPage(page);

//         dashboardPage = new DashboardPage(page);


//         await loginPage.navigateToChairlyo(baseUrl);


//     });



//     test("Verify dashboard after login",
//         async ({ email, password }) => {


//         await loginPage.loginToChairlyo(
//             email,
//             password
//         );


//         await loginPage.verifyLoginSuccess();


//         await dashboardPage.verifyDashboardLoaded();


//         await dashboardPage.verifyDashboardCards();


//     });


// });
import { test } from "../fixtures/fixtures";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

test.describe("Dashboard Tests", () => {

    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page, baseUrl }) => {

        loginPage = new LoginPage(page);

        dashboardPage = new DashboardPage(page);

        await loginPage.navigateToChairlyo(baseUrl);

    });

    test("Verify Dashboard after successful login",
        async ({ email, password }) => {

        await loginPage.loginToChairlyo(email, password);

        await loginPage.verifyLoginSuccess();

        await dashboardPage.verifyDashboardLoaded();

        await dashboardPage.verifyDashboardCards();

    });

});