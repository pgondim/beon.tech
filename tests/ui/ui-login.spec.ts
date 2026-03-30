import { test, expect } from './fixtures/pages';

const INVENTORY_URL = 'https://www.saucedemo.com/inventory.html';

const VALID_USER = 'standard_user';
const LOCKED_USER = 'locked_out_user';
const PASSWORD = 'secret_sauce';

test.describe('Sauce Demo - Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(VALID_USER, PASSWORD);

    await expect(page).toHaveURL(INVENTORY_URL);
  });

  test('should show error with empty username and password', async ({ loginPage }) => {
    await loginPage.submitEmpty();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('should show error with empty password', async ({ loginPage }) => {
    await loginPage.usernameInput.fill(VALID_USER);
    await loginPage.submitEmpty();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Password is required');
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(LOCKED_USER, PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });
});
