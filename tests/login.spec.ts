import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { users } from '../test-data/users';

test('Successful Login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.navigate(
    'https://www.saucedemo.com'
  );

  await loginPage.login(
    users.standard.username,
    users.standard.password
  );

  await expect(page)
    .toHaveURL(/inventory/);

});