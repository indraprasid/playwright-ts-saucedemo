import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  usernameField = '#user-name';
  passwordField = '#password';
  loginButton = '#login-button';

  async login(username: string, password: string) {

    await this.page.locator(this.usernameField)
      .fill(username);

    await this.page.locator(this.passwordField)
      .fill(password);

    await this.page.locator(this.loginButton)
      .click();
  }
}