import { test, expect } from '../../fixtures/testFixtures';

test.describe('Sidebar Navigation Tests', () => {

    // ==================================================
    // Sidebar Navigation Tests
    // ==================================================

    test('should navigate to Admin', async ({ navigationPage }) => {
        await navigationPage.adminLink.click();
    });

    test('should navigate to PIM', async ({ navigationPage }) => {
        await navigationPage.PIMLink.click();
    });

    test('should navigate to Leave', async ({ navigationPage }) => {
        await navigationPage.leaveLink.click();
    });

    test('should navigate to Time', async ({ navigationPage }) => {
        await navigationPage.timeLink.click();
    });

    test('should navigate to Recruitment', async ({ navigationPage }) => {
        await navigationPage.recruitmentLink.click();
    });

    test('should navigate to My Info', async ({ navigationPage }) => {
        await navigationPage.myInfoLink.click();
    });

    test('should navigate to Performance', async ({ navigationPage }) => {
        await navigationPage.performanceLink.click();
    });

    test('should navigate to Dashboard', async ({ navigationPage }) => {
        await navigationPage.dashboardLink.click();
    });

    test('should navigate to Directory', async ({ navigationPage }) => {
        await navigationPage.directoryLink.click();
    });

    test('should navigate to Maintenance', async ({ navigationPage, page }) => {
        await navigationPage.maintenanceLink.click();

        await expect(page).toHaveURL('/web/index.php/maintenance/purgeEmployee');
        await expect(page.getByRole('heading', { name: 'Administrator Access' })).toBeVisible();
    });

    test('should navigate to Claim', async ({ navigationPage }) => {
        await navigationPage.claimLink.click();
    });

    test('should navigate to Buzz', async ({ navigationPage }) => {
        await navigationPage.buzzLink.click();
    });


    // ==================================================
    // Sidebar Search Tests
    // ==================================================

    test('should display matching links when searching for the character a', async ({ navigationPage }) => {
        await navigationPage.search.fill('a');

        await expect(navigationPage.adminLink).toBeVisible();
        await expect(navigationPage.leaveLink).toBeVisible();
        await expect(navigationPage.performanceLink).toBeVisible();
        await expect(navigationPage.dashboardLink).toBeVisible();
        await expect(navigationPage.maintenanceLink).toBeVisible();
        await expect(navigationPage.claimLink).toBeVisible();
    });

    test('should display matching link when searching for Dashboard', async ({ navigationPage }) => {
        await navigationPage.search.fill('Dashboard');

        await expect(navigationPage.dashboardLink).toBeVisible();
    });

    test('should display no links when searching for a nonexistent link', async ({ navigationPage }) => {
        await navigationPage.search.fill('invalid');

        await expect(navigationPage.expandedSidebarLinks).toHaveCount(0);
    });

    test('should return matching links regardless of search case', async ({ navigationPage }) => {
        await navigationPage.search.fill('DaShBoArD');

        await expect(navigationPage.dashboardLink).toBeVisible();
    });

    test('should display all links when search is cleared', async ({ navigationPage }) => {
        await navigationPage.search.fill('Admin');
        await expect(navigationPage.expandedSidebarLinks).toHaveCount(1);

        await navigationPage.search.fill('');
        await expect(navigationPage.expandedSidebarLinks).toHaveCount(12);
    });


    // ==================================================
    // Sidebar Collapse and Expand Tests
    // ==================================================

    test('should hide and show sidebar links when collapse and expand buttons are clicked', async ({ navigationPage }) => {
        await navigationPage.collapseSidebar.click();
        await expect(navigationPage.collapsedSideBarLinks).toHaveCount(12);

        await navigationPage.expandSidebar.click();
        await expect(navigationPage.expandedSidebarLinks).toHaveCount(12);
    });
});