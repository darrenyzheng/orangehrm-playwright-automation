import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NavigationPage } from '../pages/NavigationPage';
import { MaintencePage } from '../pages/MaintencePage';
import { BuzzPage } from '../pages/BuzzPage';
import { DirectoryPage } from '../pages/DirectoryPage';
import { ClaimPage } from '../pages/ClaimPage';

type MyFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    navigationPage: NavigationPage;
    maintencePage: MaintencePage;
    authenticatedMaintenancePage: MaintencePage;
    buzzPage: BuzzPage;
    directoryPage: DirectoryPage;
    claimPage: ClaimPage;
};

export { expect };

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await use(loginPage);
    },

    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await dashboardPage.goto();
        await use(dashboardPage);
    },

    navigationPage: async ({ page }, use) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.goto();
        await use(navigationPage);
    },

maintencePage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
        loginPage.getUsername(),
        loginPage.getPassword()
    );

    await expect(page).toHaveURL(/dashboard/);

    const maintencePage = new MaintencePage(page);
    await maintencePage.goto();

    await use(maintencePage);
},
authenticatedMaintenancePage: async ({ maintencePage }, use) => {
    const password = maintencePage.getPassword();

    await maintencePage.authenticate(password);

    await use(maintencePage);
},

    buzzPage: async ({ page }, use) => {
        const buzzPage = new BuzzPage(page);
        await buzzPage.goto();
        await use(buzzPage);
    },

    directoryPage: async({ page }, use) => {
        const directoryPage = new DirectoryPage(page);
        await directoryPage.goto();
        await use(directoryPage);
    },

    claimPage: async ({page}, use) => {
        const claimPage = new ClaimPage(page);
        await claimPage.goto();
        await use(claimPage);
    }
});