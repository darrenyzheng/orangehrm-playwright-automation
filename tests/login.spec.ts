import { test, expect } from '../fixtures/testFixtures';
test.describe('Login Tests', () => {
    test.describe('Login State Tests', () => {
        test('should clear fields after refreshing', async ({loginPage, page}) => {
            const username = loginPage.getUsername();
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            const usernameInput = loginPage.usernameInput;
            const passwordInput = loginPage.passwordInput;
            await usernameInput.fill(username);
            await passwordInput.fill(password);

            await page.reload();
            
            await expect(usernameInput).toHaveValue('');
            await expect(passwordInput).toHaveValue('');
            await expect(page).toHaveURL(baseURL);
        });
});
    test.describe('Login Validation Tests', () => {
        test('should display both required error fields when username and password are empty', async ({ loginPage, page }) => {
            const baseURL = loginPage.getBaseUrl();
            await loginPage.login('', '');

            await expect(loginPage.requiredErrorText).toHaveCount(2);
            await expect(page).toHaveURL(baseURL);
        });

        test('should display required error when username is empty', async ({ loginPage, page }) => {
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login('', password);

            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(page).toHaveURL(baseURL);
        });

        test('should display required error when password is empty', async ({ loginPage, page }) => {
            const username = loginPage.getUsername();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(username, '');

            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(page).toHaveURL(baseURL);
        });

        test('should display required error when single white space is given for username', async ({ loginPage, page }) => {
            const whiteSpace = ' ';
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(whiteSpace, password);
            await expect(loginPage.requiredErrorText).toHaveCount(1);
            await expect(page).toHaveURL(baseURL);
        });
    });

    test.describe('Login Authorization Tests', () => {
        test('should reject login when single character is given ', async ({ loginPage, page }) => {
            const singleCharUserName = 'a';
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(singleCharUserName, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject login when numeric characters are used for username', async ({ loginPage, page }) => {
            const numericChars = '0123456789';
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(numericChars, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject when special characters are used for username', async ({ loginPage, page }) => {
            const specialChars = '~!@#$%^&*()_+';
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(specialChars, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject when long username is used for username', async ({ loginPage, page }) => {
            const longUsername = 'a'.repeat(256);
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(longUsername, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject when correct username and wrong password is given', async ({ loginPage, page }) => {
            const username = loginPage.getUsername();
            const wrongPassword = 'password';
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(username, wrongPassword);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject when wrong username and correct password is given', async ({ loginPage, page }) => {
            const wrongUsername = 'username';
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(wrongUsername, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject login when password casing does not match', async ({ loginPage, page }) => {
            const username = loginPage.getUsername();
            const wrongCasePassword = loginPage.getPasswordWrongCasing();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(username, wrongCasePassword);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        });

        test('should reject login when there is a leading whitespace added to the username', async ({loginPage, page}) => {
            const usernameWithLeadingWhitespace = ` ${loginPage.getUsername()}`;
            const password = loginPage.getPassword();
            const baseURL = loginPage.getBaseUrl();

            await loginPage.login(usernameWithLeadingWhitespace, password);
            await expect(loginPage.invalidCredentialsText).toBeVisible();
            await expect(page).toHaveURL(baseURL);
        })
    });

    test.describe('Successful Login Tests', () => {
        test('should accept login when username casing does not match', async ({ loginPage, page }) => {
            const wrongCaseUsername = loginPage.getUsernameWrongCasing();
            const password = loginPage.getPassword();

            await loginPage.login(wrongCaseUsername, password);
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
        });

        test('should login successfully given correct credentials', async ({ loginPage, page }) => {
            const username = loginPage.getUsername();
            const password = loginPage.getPassword();

            await loginPage.login(username, password);
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
        });

        test('should login successfully when there is a trailing whitespace added to the username', async ({loginPage, page}) => {
            const usernameWithTrailingWhitespace = `${loginPage.getUsername()} `;
            const password = loginPage.getPassword();

            await loginPage.login(usernameWithTrailingWhitespace, password);
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
        })

    });

    test.describe('Login Navigation Tests', () => {
        test('should navigate to password reset page when forgot password is clicked', async ({ loginPage, page }) => {
            const forgotPasswordURL = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode";
            await loginPage.forgotPasswordText.click();

            await expect(page).toHaveURL(forgotPasswordURL);
        });

        test('should open OrangeHRM company page in a new tab', async ({ loginPage, context }) => {
            const companyURL = "https://orangehrm.com";
            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.companyWebsiteLink.click()
            ]);

            await expect(newPage).toHaveURL(companyURL);
        });

        test('should open OrangeHRM LinkedIn page in a new tab', async ({ loginPage, context }) => {
            const linkedInURL = "https://www.linkedin.com/company/orangehrm";

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.linkedInLink.click()
            ]);

            await expect(newPage).toHaveURL(linkedInURL);
        });

        test('should open OrangeHRM Facebook page in a new tab', async ({ loginPage, context }) => {
            const facebookURL = "https://www.facebook.com/OrangeHRM/";

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.facebookLink.click()
            ]);

            await expect(newPage).toHaveURL(facebookURL);
        });

        test('should open OrangeHRM X page in a new tab', async ({ loginPage, context }) => {
            const twitterURL = "https://x.com/orangehrm?lang=en";

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.twitterLink.click()
            ]);

            await expect(newPage).toHaveURL(twitterURL);
        });

        test('should open OrangeHRM YouTube page in a new tab ', async ({ loginPage, context }) => {
            const youtubeURL = "https://www.youtube.com/c/OrangeHRMInc";

            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                loginPage.youtubeLink.click()
            ]);

            await expect(newPage).toHaveURL(youtubeURL);
        });
    });
});
