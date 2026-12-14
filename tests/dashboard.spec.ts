import { test, expect } from '../fixtures/testFixtures';

// check headers after nav,             // find locator for dropdown menu

test.describe('Dashboard Tests', () => {
    test.describe('Dashboard Navigation Tests', () => {
        test('should go to company website after logo is clicked', async ({ loggedInPage, dashboardPage, page }) => {
            const companyWebsite = dashboardPage.getCompanyWebsite();
            await dashboardPage.companyLogo.click();
            await expect(page).toHaveURL(companyWebsite);
        });

        test('should be  logged in after refresh and widgets to be visible', async ({ loggedInPage, dashboardPage, page }) => {
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
            await expect(dashboardPage.dashboardHeader).toBeVisible();
            await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
            await expect(dashboardPage.myActionsWidget).toBeVisible();
            await expect(dashboardPage.quickLaunchWidget).toBeVisible();
            await expect(dashboardPage.buzzLatestPostsWidget).toBeVisible();
            await expect(dashboardPage.employeesOnLeaveTodayWidget).toBeVisible();
            await expect(dashboardPage.subunitEmployeeDistributionWidget).toBeVisible();
            await expect(dashboardPage.locationEmployeeDistributionWidget).toBeVisible();
        });

        test('should still be logged in after refresh and widgets to be visible', async ({ loggedInPage, dashboardPage, page }) => {
            await page.reload();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
            await expect(dashboardPage.dashboardHeader).toBeVisible();
            await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
            await expect(dashboardPage.myActionsWidget).toBeVisible();
            await expect(dashboardPage.quickLaunchWidget).toBeVisible();
            await expect(dashboardPage.buzzLatestPostsWidget).toBeVisible();
            await expect(dashboardPage.employeesOnLeaveTodayWidget).toBeVisible();
            await expect(dashboardPage.subunitEmployeeDistributionWidget).toBeVisible();
            await expect(dashboardPage.locationEmployeeDistributionWidget).toBeVisible();
        });
        
        test('should go to upgrade page after upgrade button is clicked', async ({loggedInPage, dashboardPage, context}) => {
            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                dashboardPage.upgradeBtn.click()
            ]);

            await expect(newPage).toHaveURL('https://orangehrm.com/open-source/upgrade-to-advanced');
        });

        test('should go to punch in after punch in btn is clicked', async ({loggedInPage, dashboardPage, page}) => {
            await dashboardPage.punchInBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/attendance/punchIn');
        });

        test('should go to gear in after punch in btn is clicked', async ({loggedInPage, dashboardPage, page}) => {
            await dashboardPage.gearIcon.click();
            await expect(dashboardPage.employeesOnLeaveTodayModalHeader).toBeVisible();
        });

        test('should go to help page after help button is clicked', async({page, loggedInPage, dashboardPage, context}) => {
            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                dashboardPage.helpBtn.click()
            ]);

            await expect(newPage).toHaveURL('https://starterhelp.orangehrm.com/hc/en-us');
        });
        
        test('should open OrangeHRM company page in a new tab', async ({ loggedInPage, dashboardPage, context }) => {
            const companyURL = "https://orangehrm.com";
            const [newPage] = await Promise.all([
                context.waitForEvent('page'),
                dashboardPage.companyWebsiteLink.click()
            ]);

            await expect(newPage).toHaveURL(companyURL);
        });

        test('should open about modal after dropdown menu and about is clicked', async ({ loggedInPage, dashboardPage }) => {
        
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.aboutBtn.click();
            await expect(dashboardPage.aboutModal).toBeVisible();
            await expect(dashboardPage.aboutModalHeader).toBeVisible();
        });

        test('should lead to support page after support btn is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.supportBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/help/support');
            
        });

        test('should lead to change password page after change password btn is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.changePasswordBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/updatePassword');
        })

        test('should log out after change log out btn is clicked', async ({ loginPage, loggedInPage, dashboardPage, page}) => {
            await dashboardPage.dropdownMenu.click();
            await dashboardPage.logOutBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
            await expect(loginPage.loginHeading).toBeVisible();
        })

        test('should navigate to assign leave after assign leave button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.assignLeaveBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave');
        })

        test('should navigate to leave list  after leave list  button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.leaveListBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList');
        })
    
        test('should navigate to timesheetsBtn after timesheets button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.timesheetsBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet');
        })

        test('should navigate to apply leave after apply leave button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.applyLeaveBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave');
        })

        test('should navigate to my leave after my leave button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.myLeaveBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList');
        })

        test('should navigate to my time sheet after my time sheet button is clicked', async ({ loggedInPage, dashboardPage, page}) => {
            await dashboardPage.myTimeSheetBtn.click();
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/time/viewMyTimesheet');
        })
    });
});