import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.errorMessage = page.locator('[data-test="error"]');
  }

  usernameField = '#user-name';
  passwordField = '#password';
  loginButton = '#login-button';

  // TC-LOGIN-001: Login using Login button
  async login(username: string, password: string) {

    await this.page.locator(this.usernameField)
      .fill(username);

    await this.page.locator(this.passwordField)
      .fill(password);

    await this.page.locator(this.loginButton)
      .click();
  }

  // TC-LOGIN-002: Login using Enter key
  async loginWithEnter(username: string, password: string) {

    await this.page.locator(this.usernameField)
      .fill(username);

    await this.page.locator(this.passwordField)
      .fill(password);

    await this.page.locator(this.passwordField)
      .press('Enter');
  }
}