import { test, expect } from '@playwright/test';

test.describe('Negative Login Tests', () => {

  const baseUrl = 'https://stage.chairlyo.com/login';
  const Email = 'admin@chairlyo.com';
  const Password = 'adminpassword';

  test.beforeEach(async ({ page }) => {
    await page.goto(baseUrl);
  });

  //1. Invalid Email + Valid Password

  test('Login fails with invalid email and valid password', async ({ page }) => {
    await page.locator('[type="email"]').fill('anju@chairlyo.com');
    await page.locator('[name="password"]').fill('Password');
    await page.getByRole('button', { name: 'log in' }).click();
    await expect(page.getByRole('alert')).toContainText('Invalid Credentials');
  });


  //2. Valid Email + Invalid Password

  test('Login fails with valid email and invalid password', async ({ page }) => {
    await page.locator('[type="email"]').fill(Email);
    await page.locator('[name="password"]').fill('wrongpassword');
    await page.getByRole('button', { name: 'log in' }).click();
    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  });


  //3. Invalid Email + Invalid Password

  test('Login fails with invalid email and invalid password', async ({ page }) => {
    await page.locator('[type="email"]').fill('anju@chairlyo.com');
    await page.locator('[name="password"]').fill('anjupassword');
    await page.getByRole('button', { name: 'log in' }).click();

    await expect(page.getByRole('alert')).toContainText('Invalid Credentials');
  });


//  4. Empty Credentials

  test('Login fails with empty fields', async ({ page }) => {
    await page.getByRole('button', { name: 'log in' }).click();
    await expect(page.getByText('Invalid email address')).toBeVisible();
  await expect(page.getByText('Password is required')).toBeVisible();
  });

});