import { test, expect } from '../../fixtures/testFixtures';

test.describe('Login Tests', () => {

    // ==================================================
    // Login State Tests
    // ==================================================

    test.describe('Login State Tests', () => {

        test('should clear fields after refreshing', async ({ loginPage, page }) => {
            await loginPage.usernameInput.fill(loginPage.getUsername());
            await loginPage.passwordInput.fill(loginPage.getPassword());

            await page.reload();

            await expect(loginPage.usernameInput).toHaveValue('');
            await expect(loginPage.passwordInput).toHaveValue('');
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });
    });

    // ==================================================
    // Login Validation Tests
    // ==================================================

    test.describe('Login Validation Tests', () => {

        test('should display both required errors when username and password are empty', async ({ loginPage, page }) => {
            await loginPage.login('', '');

            await expect(loginPage.requiredErrorText).toHaveCount(2);
            await expect(loginPage.requiredErrorText.nth(0)).toBeVisible();
            await expect(loginPage.requiredErrorText.nth(1)).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should display required error when username is empty', async ({ loginPage, page }) => {
            await loginPage.login('', loginPage.getPassword());

            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(loginPage.requiredErrorText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should display required error when password is empty', async ({ loginPage, page }) => {
            await loginPage.login(loginPage.getUsername(), '');

            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(loginPage.requiredErrorText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should display required error when username contains only whitespace', async ({ loginPage, page }) => {
            await loginPage.login(' ', loginPage.getPassword());

            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(loginPage.requiredErrorText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });
    });

    // ==================================================
    // Login Authorization Tests
    // ==================================================

    test.describe('Login Authorization Tests', () => {

        test('should reject login when a single character is used for username', async ({ loginPage, page }) => {
            await loginPage.login('a', loginPage.getPassword());

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when numeric characters are used for username', async ({ loginPage, page }) => {
            await loginPage.login('0123456789', loginPage.getPassword());

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when special characters are used for username', async ({ loginPage, page }) => {
            await loginPage.login('~!@#$%^&*()_+', loginPage.getPassword());

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when a long username is used', async ({ loginPage, page }) => {
            const longUsername = 'a'.repeat(256);

            await loginPage.login(longUsername, loginPage.getPassword());

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when correct username and wrong password are used', async ({ loginPage, page }) => {
            await loginPage.login(loginPage.getUsername(), 'password');

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when wrong username and correct password are used', async ({ loginPage, page }) => {
            await loginPage.login('username', loginPage.getPassword());

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when password casing does not match', async ({ loginPage, page }) => {
            await loginPage.login(
                loginPage.getUsername(),
                loginPage.getPasswordWrongCasing()
            );

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });

        test('should reject login when username contains leading whitespace', async ({ loginPage, page }) => {
            const usernameWithLeadingWhitespace = ` ${loginPage.getUsername()}`;

            await loginPage.login(
                usernameWithLeadingWhitespace,
                loginPage.getPassword()
            );

            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/auth/login');
        });
    });

    // ==================================================
    // Successful Login Tests
    // ==================================================

    test.describe('Successful Login Tests', () => {

        test('should accept login when username casing does not match', async ({ loginPage, page }) => {
            await loginPage.login(
                loginPage.getUsernameWrongCasing(),
                loginPage.getPassword()
            );

            await expect(page).toHaveURL('/web/index.php/dashboard/index');
        });

        test('should login successfully given correct credentials', async ({ loginPage, page }) => {
            await loginPage.login(
                loginPage.getUsername(),
                loginPage.getPassword()
            );

            await expect(page).toHaveURL('/web/index.php/dashboard/index');
        });

        test('should login successfully when username contains trailing whitespace', async ({ loginPage, page }) => {
            const usernameWithTrailingWhitespace = `${loginPage.getUsername()} `;

            await loginPage.login(
                usernameWithTrailingWhitespace,
                loginPage.getPassword()
            );

            await expect(page).toHaveURL('/web/index.php/dashboard/index');
        });
    });

    // ==================================================
    // Login Navigation Tests
    // ==================================================

    test.describe('Login Navigation Tests', () => {

        test('should navigate to password reset page when forgot password is clicked', async ({ loginPage, page }) => {
            await loginPage.forgotPasswordText.click();

            await expect(page).toHaveURL('/web/index.php/auth/requestPasswordResetCode');
        });

        test('should open OrangeHRM company page in a new tab', async ({ loginPage, context }) => {
            const companyURL = 'https://orangehrm.com';

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.companyWebsiteLink.click()
            ]);

            await expect(newPage).toHaveURL(companyURL);
        });

        test('should open OrangeHRM LinkedIn page in a new tab', async ({ loginPage, context }) => {
            const linkedInURL = 'https://www.linkedin.com/company/orangehrm';

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.linkedInLink.click()
            ]);

            await expect(newPage).toHaveURL(linkedInURL);
        });

        test('should open OrangeHRM Facebook page in a new tab', async ({ loginPage, context }) => {
            const facebookURL = 'https://www.facebook.com/OrangeHRM/';

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.facebookLink.click()
            ]);

            await expect(newPage).toHaveURL(facebookURL);
        });

        test('should open OrangeHRM X page in a new tab', async ({ loginPage, context }) => {
            const twitterURL = 'https://x.com/orangehrm?lang=en';

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.twitterLink.click()
            ]);

            await expect(newPage).toHaveURL(twitterURL);
        });

        test('should open OrangeHRM YouTube page in a new tab', async ({ loginPage, context }) => {
            const youtubeURL = 'https://www.youtube.com/c/OrangeHRMInc';

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.youtubeLink.click()
            ]);

            await expect(newPage).toHaveURL(youtubeURL);
        });
    });
});