import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await loginPage.navigate();

});


// ==========================================
// POSITIVE TESTING
// ==========================================

test.describe('Positive Login Tests', () => {

    test('TC-LOGIN-001: Login with valid credentials',
        async ({ page }) => {

            await loginPage.login(
                users.standard.username,
                users.standard.password
            );

            await expect(page).toHaveURL(/inventory.html/);

            await expect(
                page.locator('.title')
            ).toHaveText('Products');

        }
    );


    test('TC-LOGIN-002: Login using Enter key',
        async ({ page }) => {

            await loginPage.loginWithEnter(
                users.standard.username,
                users.standard.password
            );

            await expect(page).toHaveURL(/inventory.html/);

        }
    );

});


// ==========================================
// NEGATIVE TESTING
// ==========================================

test.describe('Negative Login Tests', () => {

    test('TC-LOGIN-003: Login with invalid username',
        async () => {

            await loginPage.login(
                'invalid_user',
                'secret_sauce'
            );

            await expect(loginPage.errorMessage)
                .toContainText(
                    'Username and password do not match'
                );

        }
    );


    test('TC-LOGIN-004: Login with invalid password',
        async () => {

            await loginPage.login(
                'standard_user',
                'wrong_password'
            );

            await expect(loginPage.errorMessage)
                .toContainText(
                    'Username and password do not match'
                );

        }
    );


    test('TC-LOGIN-005: Login without username',
        async () => {

            await loginPage.login(
                '',
                'secret_sauce'
            );

            await expect(loginPage.errorMessage)
                .toContainText('Username is required');

        }
    );


    test('TC-LOGIN-006: Login without password',
        async () => {

            await loginPage.login(
                'standard_user',
                ''
            );

            await expect(loginPage.errorMessage)
                .toContainText('Password is required');

        }
    );


    test('TC-LOGIN-007: Login without username and password',
        async () => {

            await loginPage.login('', '');

            await expect(loginPage.errorMessage)
                .toContainText('Username is required');

        }
    );


    test('TC-LOGIN-008: Login using locked account',
        async () => {

            await loginPage.login(
                users.locked.username,
                users.locked.password
            );

            await expect(loginPage.errorMessage)
                .toContainText(
                    'Sorry, this user has been locked out'
                );

        }
    );

});