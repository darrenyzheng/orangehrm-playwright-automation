import { test as base, expect, Page} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

type MyFixtures = {
    loginPage: LoginPage;
    loggedInPage: Page;
    dashboardPage: DashboardPage
};

export { expect };

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await use(loginPage);
    },

    loggedInPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        const username = loginPage.getUsername();
        const password = loginPage.getPassword();

        await Promise.all([
            page.waitForURL(
                'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
            ),
            loginPage.login(username, password)
        ]);

        await use(page);
    },

    dashboardPage: async ({loggedInPage}, use) => {
        const dashboardPage = new DashboardPage(loggedInPage);
        await use(dashboardPage);
    }
});
