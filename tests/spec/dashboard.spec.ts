import { test, expect } from '../../fixtures/testFixtures';

test.describe('Dashboard Tests', () => {

    // ==========================================
    // DASHBOARD DISPLAY TESTS
    // ==========================================

    test.describe('Dashboard Display', () => {

        test('should display the dashboard after successful login', async ({ dashboardPage, page }) => {
            await expect(dashboardPage.dashboardHeader).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/dashboard/index');
        });

        test('should remain on the dashboard after refreshing the page', async ({ dashboardPage, page }) => {
            await page.reload();

            await expect(dashboardPage.dashboardHeader).toBeVisible();
            await expect(page).toHaveURL('/web/index.php/dashboard/index');
        });

    });


    // ==========================================
    // DASHBOARD NAVIGATION TESTS
    // ==========================================

    test.describe('Dashboard Navigation', () => {

        test('should navigate to the Assign Leave page', async ({ dashboardPage, page }) => {
            await dashboardPage.assignLeaveBtn.click();
            await expect(page).toHaveURL('/web/index.php/leave/assignLeave');
        });

        test('should navigate to the Leave List page', async ({ dashboardPage, page }) => {
            await dashboardPage.leaveListBtn.click();
            await expect(page).toHaveURL('/web/index.php/leave/viewLeaveList');
        });

        test('should navigate to the Timesheets page', async ({ dashboardPage, page }) => {
            await dashboardPage.timesheetsBtn.click();
            await expect(page).toHaveURL('/web/index.php/time/viewEmployeeTimesheet');
        });

        test('should navigate to the Apply Leave page', async ({ dashboardPage, page }) => {
            await dashboardPage.applyLeaveBtn.click();
            await expect(page).toHaveURL('/web/index.php/leave/applyLeave');
        });

        test('should navigate to the My Leave page', async ({ dashboardPage, page }) => {
            await dashboardPage.myLeaveBtn.click();
            await expect(page).toHaveURL('/web/index.php/leave/viewMyLeaveList');
        });

        test('should navigate to the My Timesheet page', async ({ dashboardPage, page }) => {
            await dashboardPage.myTimeSheetBtn.click();
            await expect(page).toHaveURL('/web/index.php/time/viewMyTimesheet');
        });

    });


    // ==========================================
    // DASHBOARD EXTERNAL LINK TESTS
    // ==========================================

    test.describe('External Links', () => {

        test('should navigate to the company website after clicking the company logo', async ({ dashboardPage, page }) => {
            const companyWebsite = dashboardPage.getCompanyWebsite();

            await dashboardPage.companyLogo.click();

            await expect(page).toHaveURL(companyWebsite);
        });

        test('should open the Upgrade page in a new tab', async ({ dashboardPage, context }) => {
            const newPagePromise = context.waitForEvent('page');

            await dashboardPage.upgradeBtn.click();

            const newPage = await newPagePromise;

            await expect(newPage).toHaveURL('https://orangehrm.com/open-source/upgrade-to-advanced');
        });

        test('should open the Help page in a new tab', async ({ dashboardPage, context }) => {
            const newPagePromise = context.waitForEvent('page');

            await dashboardPage.helpBtn.click();

            const newPage = await newPagePromise;

            await expect(newPage).toHaveURL('https://starterhelp.orangehrm.com/hc/en-us');
        });

        test('should open the company website in a new tab', async ({ dashboardPage, context }) => {
            const newPagePromise = context.waitForEvent('page');

            await dashboardPage.companyWebsiteLink.click();

            const newPage = await newPagePromise;

            await expect(newPage).toHaveURL('https://orangehrm.com');
        });

    });


    // ==========================================
    // USER DROPDOWN TESTS
    // ==========================================

    test.describe('User Dropdown', () => {

        test('should display the About modal after clicking About', async ({ dashboardPage }) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.aboutBtn.click();

            await expect(dashboardPage.aboutModal).toBeVisible();
            await expect(dashboardPage.aboutModalHeader).toBeVisible();
        });

        test('should navigate to the Support page', async ({ dashboardPage, page }) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.supportBtn.click();

            await expect(page).toHaveURL('/web/index.php/help/support');
        });

        test('should navigate to the Change Password page', async ({ dashboardPage, page }) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.changePasswordBtn.click();

            await expect(page).toHaveURL('/web/index.php/pim/updatePassword');
        });

    });


    // ==========================================
    // DASHBOARD WIDGET TESTS
    // ==========================================

    test.describe('Dashboard Widgets', () => {

        test('should display the Employees on Leave modal after clicking the Time at Work gear icon', async ({ dashboardPage }) => {
            await dashboardPage.gearIcon.click();

            await expect(dashboardPage.employeesOnLeaveTodayModalHeader).toBeVisible();
        });

    });


    // ==========================================
    // LOGOUT TESTS
    // ==========================================

    test.describe('Logout', () => {

        test.use({
            storageState: {
                cookies: [],
                origins: [],
            },
        });

        test('should log out successfully', async ({ page, loginPage, dashboardPage }) => {
            await loginPage.login(
                loginPage.getUsername(),
                loginPage.getPassword(),
            );

            await dashboardPage.dropdownMenu.click();
            await dashboardPage.logOutBtn.click();

            await expect(page).toHaveURL('/web/index.php/auth/login');
            await expect(page.getByRole('heading', {
                name: 'Login',
                exact: true,
            })).toBeVisible();
        });

    });

});
