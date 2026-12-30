import { test, expect } from '../../fixtures/testFixtures';

test.use({
    storageState: {
        cookies: [],
        origins: [],
    },
});

test.describe('Maintenance Tests', () => {

    // ==================================================
    // Authentication Tests
    // ==================================================

    test.describe('Maintenance Authentication Tests', () => {

        test('should show invalid credentials when wrong password casing is submitted', async ({ maintencePage }) => {
            const passwordWrongCasing = maintencePage.getPasswordWrongCasing();
            await maintencePage.authenticate(passwordWrongCasing);
            await expect(maintencePage.invalidCredentialsText).toBeVisible();
        });

        test('should show required error when Confirm is clicked with an empty password field', async ({ maintencePage }) => {
            await maintencePage.confirmButton.click();
            await expect(maintencePage.requiredErrorText).toBeVisible();
        });

        test('should show required error when password field contains only whitespace', async ({ maintencePage }) => {
            await maintencePage.authenticate(' ');
            await expect(maintencePage.requiredErrorText).toBeVisible();
        });

        test('should navigate to employee records after successful password authentication', async ({ authenticatedMaintenancePage, page }) => {
            await expect(authenticatedMaintenancePage.maintenanceHeading).toBeVisible();
            await expect(authenticatedMaintenancePage.purgeRecordsHeading).toBeVisible();
            await expect(authenticatedMaintenancePage.purgeEmployeesRecordsHeading).toBeVisible();
            await expect(page).toHaveURL(/\/web\/index\.php\/maintenance\/purgeEmployee$/);
        });

    });

    // ==================================================
    // Navigation Tests
    // ==================================================

    test.describe('Maintenance Navigation Tests', () => {

        test('should navigate away from employee records when Cancel is clicked', async ({ maintencePage, page }) => {
            await maintencePage.cancelButton.click();
            await expect(page).not.toHaveURL(/\/web\/index\.php\/maintenance\/purgeEmployee$/);
        });

        test('should navigate to Candidate Records with the correct heading and URL', async ({ authenticatedMaintenancePage, page }) => {
            await authenticatedMaintenancePage.dropdownMenu.click();
            await authenticatedMaintenancePage.clickMenuItem('Candidate Records');
            await expect(authenticatedMaintenancePage.purgeCanidateRecordsHeading).toBeVisible();
            await expect(page).toHaveURL(/\/web\/index\.php\/maintenance\/purgeCandidateData$/);
        });

        test('should navigate to Download Personal Data with the correct heading and URL', async ({ authenticatedMaintenancePage, page }) => {
            await authenticatedMaintenancePage.accessRecordsLink.click();
            await expect(authenticatedMaintenancePage.downloadPersonalDataHeading).toBeVisible();
            await expect(page).toHaveURL(/\/web\/index\.php\/maintenance\/accessEmployeeData$/);
        });

        test('should navigate back to Employee Records from Candidate Records', async ({ authenticatedMaintenancePage, page }) => {
            await authenticatedMaintenancePage.dropdownMenu.click();
            await authenticatedMaintenancePage.clickMenuItem('Candidate Records');
            await authenticatedMaintenancePage.dropdownMenu.click();
            await authenticatedMaintenancePage.clickMenuItem('Employee Records');
            await expect(authenticatedMaintenancePage.maintenanceHeading).toBeVisible();
            await expect(authenticatedMaintenancePage.purgeRecordsHeading).toBeVisible();
            await expect(page).toHaveURL(/\/web\/index\.php\/maintenance\/purgeEmployee$/);
        });

    });

    // ==================================================
    // Search Tests
    // ==================================================

    test.describe('Maintenance Search Tests', () => {

        test('should show required error when Employee Records search is submitted empty', async ({ authenticatedMaintenancePage }) => {
            await authenticatedMaintenancePage.searchButton.click();
            await expect(authenticatedMaintenancePage.requiredErrorText).toBeVisible();
        });

        test('should show required error when Candidate Records search is submitted empty', async ({ authenticatedMaintenancePage }) => {
            await authenticatedMaintenancePage.dropdownMenu.click();
            await authenticatedMaintenancePage.clickMenuItem('Candidate Records');
            await authenticatedMaintenancePage.searchButton.click();
            await expect(authenticatedMaintenancePage.requiredErrorText).toBeVisible();
        });

        test('should show required error when Access Records search is submitted empty', async ({ authenticatedMaintenancePage }) => {
            await authenticatedMaintenancePage.accessRecordsLink.click();
            await authenticatedMaintenancePage.searchButton.click();
            await expect(authenticatedMaintenancePage.requiredErrorText).toBeVisible();
        });

    });

});
