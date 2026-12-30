import { test, expect } from '../../fixtures/testFixtures';

test.describe('Directory Tests', () => {

    // ==================================================
    // Directory Display Tests
    // ==================================================

    test.describe('Search Filter Visibility Tests', () => {
        test('should hide search filters when collapse button is clicked', async ({ directoryPage }) => {
            await directoryPage.collapseSearchFiltersButton.click();

            await expect(directoryPage.employeeNameSearch).not.toBeVisible();
            await expect(directoryPage.jobTitleDropdown).not.toBeVisible();
            await expect(directoryPage.locationDropdown).not.toBeVisible();
        });

        test('should show search filters when expand button is clicked', async ({ directoryPage }) => {
            await directoryPage.collapseSearchFiltersButton.click();
            await directoryPage.expandSearchFiltersButton.click();

            await expect(directoryPage.employeeNameSearch).toBeVisible();
            await expect(directoryPage.jobTitleDropdown).toBeVisible();
            await expect(directoryPage.locationDropdown).toBeVisible();
        });
    });


    // ==================================================
    // Directory Search Tests
    // ==================================================

    test.describe('Directory Search Tests', () => {
        test('should return all employees when searching with empty filters', async ({ directoryPage }) => {
            await directoryPage.searchButton.click();

            await expect(directoryPage.employeeNameSearch).toHaveValue('');
            await expect(directoryPage.jobTitleDropdown).toHaveText('-- Select --');
            await expect(directoryPage.locationDropdown).toHaveText('-- Select --');
            await expect(directoryPage.recordsFoundText).toBeVisible();

        });

        test('should display an invalid message when searching for a nonexistent employee', async ({ directoryPage }) => {
            const timestamp = Date.now();
            const employeeName = `TestUser${timestamp}`;

            await directoryPage.employeeNameSearch.fill(employeeName);
            await directoryPage.searchButton.click();

            await expect(directoryPage.invalidMessage).toBeVisible();
        });

        test('should display an invalid message when searching with whitespace only', async ({ directoryPage }) => {
            await directoryPage.employeeNameSearch.fill(' ');
            await directoryPage.searchButton.click();

            await expect(directoryPage.invalidMessage).toBeVisible();
        });
    });


    // ==================================================
    // Directory Reset Tests
    // ==================================================

    test.describe('Directory Reset Tests', () => {
        test('should clear all search filters when reset button is clicked with empty filters', async ({ directoryPage }) => {
            await directoryPage.resetButton.click();

            await expect(directoryPage.employeeNameSearch).toHaveValue('');
            await expect(directoryPage.jobTitleDropdown).toHaveText('-- Select --');
            await expect(directoryPage.locationDropdown).toHaveText('-- Select --');
        });

        test('should clear all populated search filters when reset button is clicked', async ({ directoryPage }) => {
            const timestamp = Date.now();
            const employeeName = `TestUser${timestamp}`;

            await directoryPage.employeeNameSearch.fill(employeeName);
            await directoryPage.jobTitleDropdown.click();
            await directoryPage.options.first().click();
            await directoryPage.locationDropdown.click();
            await directoryPage.options.first().click();

            await directoryPage.resetButton.click();

            await expect(directoryPage.employeeNameSearch).toHaveValue('');
            await expect(directoryPage.jobTitleDropdown).toHaveText('-- Select --');
            await expect(directoryPage.locationDropdown).toHaveText('-- Select --');
        });
    });
});