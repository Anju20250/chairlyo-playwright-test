// import{expect,test}from'../.fixtures'
// import LoginPage from '../playwright-report/pages/LoginPage';

// test.describe('Login',()=>{
//    //to define repeatable things we make variable by :
//   // const email='admin@chairlyo.com'
//   // const password='adminpassword'
//   // const baseUrl = 'https://stage.chairlyo.com/login'
//   let loginPage=LoginPage;

// test.beforeEach('Navigate to chairlyo',async({page,baseUrl})=>{
//    loginPage =new LoginPage(page);
//   await loginPage.navigateToChairlyo(baseUrl);
// })

// test('Login with valid credentials', async ({ page }) => {
//   //to define repeatable things we make variable by :
// //  await page.goto(baseUrl);
// //await page.locator('[type="email"]').fill('admin@chairlyo.com');
// //await page.locator(loginLocators.emailInput).fill(email);

// await loginPage.loginToChairlyo(email,password);
// await loginPage.verifyLoginsuccess();

//   //2. Expect a title "to contain" a substring.
//   // await page.locator('#email').fill('admin@chairlyo.com');
//  //  await page.locator('[name="email"]').fill(email);
//  //await page.getByPlaceholder('e.g. xyz@gmail.com').fill('email');
//  //await page.getByRole('textbox',{name:email}).fill(email);
// // await page.locator(loginLocators.passwordInput).fill(password);

// // await page.locator('/html/body/div[1]/div/div/div[2]/div/form/div[1]/div[2]/div/div/input').fill(password);

//   await page.locator(loginLocators.loginButton).click();
//  await page.pause();

// //while using xpath it didnt separate which button
//  //await page.locator('Button').click();
 
// //await page.getByRole('textbox',{name:"•••••••••"}).fill(password);
//  await expect(page.getByRole('alert')).toBeVisible();
// await expect(page.getByRole('alert')).toHaveText('SuccessLogin successful!')
// });
// });

// // test('get started link', async ({ page }) => {


import { expect, test } from "../fixtures/fixtures";
import LoginPage from "../pages/LoginPage";

test.describe("Login", () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page, baseUrl }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigateToChairlyo(baseUrl);

    });

    test('Login with valid credentials', async ({ email,password,page}) => {
        await loginPage.loginToChairlyo(email, password);
        await loginPage.verifyLoginSuccess();
        await loginPage.verifyDashboard();


         await expect(page.getByText('Dashboard').nth(1)).toBeVisible();
        //await expect(page.getByText('Dashboard').first()).toBeVisible();

    });
test('Verify Email and password fields value',async({email,password})=>{
    await loginPage.fillEmail(email);
    await loginPage.verifyEmailFieldValue(email);

    await loginPage.fillPassword(password);
    await loginPage.verifyPasswordFieldValue(password);

   await loginPage.clickLoginButton();
    await loginPage.verifyLoginSuccess();
})


});

