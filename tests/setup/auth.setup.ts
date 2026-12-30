import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

const authFile = '.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        loginPage.getUsername(),
        loginPage.getPassword(),
    );

    await expect(page).toHaveURL(/dashboard/);


    await page.context().storageState({ path: authFile });
});