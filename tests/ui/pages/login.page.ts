import { type Locator, type Page } from '@playwright/test';
import '../helpers/dt-locator';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.dtLocator('username');
    this.passwordInput = page.dtLocator('password');
    this.loginButton = page.dtLocator('login-button');
    this.errorMessage = page.dtLocator('error');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async submitEmpty() {
    await this.loginButton.click();
  }
}
