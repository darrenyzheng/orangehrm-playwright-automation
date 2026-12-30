import { test, expect } from '../../fixtures/testFixtures';

test.describe('Claims Tests', () => {

    // ==========================================
    // NAVIGATION TESTS
    // ==========================================

    test.describe('Navigation', () => {

        test('should navigate to Submit Claim', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to My Claims', async ({ claimPage, page }) => {
            await claimPage.myClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate from My Claims to Submit Claim', async ({ claimPage, page }) => {
            await claimPage.myClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');

            await claimPage.submitClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to Employee Claims', async ({ claimPage, page }) => {
            await claimPage.employeeClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to Assign Claim', async ({ claimPage, page }) => {
            await claimPage.assignClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to Assign Claim using the Assign Claim button', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to Events', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should navigate to Expense Types', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');
            await expect(claimPage.claimsHeader).toBeVisible();
            await expect(claimPage.configurationHeader).toBeVisible();
        });

    });


    // ==========================================
    // SUBMIT CLAIM PAGE TESTS
    // ==========================================

    test.describe('Submit Claim', () => {

        test('should display required errors when submitting an empty form', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');

            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(2);
        });

        test('should display required errors when only description is entered', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');

            await claimPage.textArea.fill('Test');
            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(2);
        });

        test('should display one required error when only an event is selected', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');

            await claimPage.eventDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(1);
            await expect(claimPage.requiredErrorText).toBeVisible();
        });

        test('should display one required error when only a currency is selected', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');

            await claimPage.currencyDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(1);
            await expect(claimPage.requiredErrorText).toBeVisible();
        });

        test('should cancel the Submit Claim form', async ({ claimPage, page }) => {
            await claimPage.submitClaimTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/submitClaim');

            await claimPage.cancelButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');
        });

    });


    // ==========================================
    // MY CLAIMS PAGE TESTS
    // ==========================================

    test.describe('My Claims', () => {

        test('should reset all search filters', async ({ claimPage, page }) => {
            await claimPage.myClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');

            await claimPage.resetButton.click();

            await expect(claimPage.referenceIdSearch).toHaveValue('');
            await expect(claimPage.eventNameDropdown).toContainText('-- Select --');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.fromDate).toHaveValue('');
            await expect(claimPage.toDate).toHaveValue('');
        });

        test('should populate multiple search filters and reset them', async ({ claimPage, page }) => {
            await claimPage.myClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');

            await claimPage.referenceIdSearch.fill('Test');

            await claimPage.eventNameDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.statusDropdown.click();
            await claimPage.options.nth(1).click();

            const today = new Date().toISOString().split('T')[0];

            await claimPage.fromDate.fill(today);
            await claimPage.toDate.fill(today);

            await claimPage.resetButton.click();

            await expect(claimPage.referenceIdSearch).toHaveValue('Test');
            await expect(claimPage.eventNameDropdown).toContainText('-- Select --');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.fromDate).toHaveValue('');
            await expect(claimPage.toDate).toHaveValue('');
        });

        test('should display records when searching without filters', async ({ claimPage, page }) => {
            await claimPage.myClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewClaim');

            await claimPage.searchButton.click();
            await expect(claimPage.recordsFoundText).toBeVisible();
        });

    });


    // ==========================================
    // EMPLOYEE CLAIMS PAGE TESTS
    // ==========================================

    test.describe('Employee Claims', () => {

        test('should reset all search filters', async ({ claimPage, page }) => {
            await claimPage.employeeClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');

            await claimPage.resetButton.click();

            await expect(claimPage.employeeNameSearch).toHaveValue('');
            await expect(claimPage.referenceIdSearch).toHaveValue('');
            await expect(claimPage.eventNameDropdown).toContainText('-- Select --');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.fromDate).toHaveValue('');
            await expect(claimPage.toDate).toHaveValue('');
            await expect(claimPage.includeDropdown).toContainText('-- Select --');
        });

        test('should populate multiple search filters and reset them', async ({ claimPage, page }) => {
            await claimPage.employeeClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');

            await claimPage.employeeNameSearch.fill('Test');
            await claimPage.referenceIdSearch.fill('Test');

            await claimPage.eventNameDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.statusDropdown.click();
            await claimPage.options.nth(1).click();

            const today = new Date().toISOString().split('T')[0];

            await claimPage.fromDate.fill(today);
            await claimPage.toDate.fill(today);

            await claimPage.resetButton.click();

            await expect(claimPage.employeeNameSearch).toHaveValue('');
            await expect(claimPage.referenceIdSearch).toHaveValue('Test');
            await expect(claimPage.eventNameDropdown).toContainText('-- Select --');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.fromDate).toHaveValue('');
            await expect(claimPage.toDate).toHaveValue('');
        });

        test('should search by employee name', async ({ claimPage, page }) => {
            await claimPage.employeeClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');

            await claimPage.employeeNameSearch.fill('Test');
            await claimPage.searchButton.click();

            await expect(claimPage.invalidMessage).toHaveCount(1);
            await expect(claimPage.invalidMessage).toBeVisible();
        });

        test('should display records when searching without filters', async ({ claimPage, page }) => {
            await claimPage.employeeClaimsTab.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');

            await claimPage.searchButton.click();
            await expect(claimPage.recordsFoundText).toBeVisible();
        });

    });


    // ==========================================
    // ASSIGN CLAIM PAGE TESTS
    // ==========================================

    test.describe('Assign Claim', () => {

        test('should display required errors when submitting an empty form', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');

            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(3);
        });

        test('should display required errors when only description is entered', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');

            await claimPage.textArea.fill('Test');
            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(3);
        });

        test('should display required errors when employee name is missing', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');

            await claimPage.employeeNameSearch.fill('');
            await claimPage.createButton.click();

            await expect(claimPage.requiredErrorText).toHaveCount(3);
        });

        test('should display a required error when currency is missing', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');

            await claimPage.eventDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.currencyDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.createButton.click();
            await expect(claimPage.requiredErrorText).toHaveCount(1);
            await expect(claimPage.requiredErrorText).toBeVisible();
        });

        test('should cancel the Assign Claim form', async ({ claimPage, page }) => {
            await claimPage.assignClaimButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/assignClaim');

            await claimPage.cancelButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewAssignClaim');
        });

    });


    // ==========================================
    // EVENTS PAGE TESTS
    // ==========================================

    test.describe('Events', () => {

        test('should display the Add Event form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveEvents');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should cancel the Add Event form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveEvents');

            await claimPage.cancelButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');
        });

        test('should display required errors when saving an empty Event form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveEvents');

            await claimPage.textArea.fill('Test');
            await claimPage.saveButton.click();

            await expect(claimPage.requiredErrorText).toHaveCount(1);
            await expect(claimPage.requiredErrorText).toBeVisible();
        });

        test('should reset Event search filters', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');

            await claimPage.eventNameSearch.fill('Test');

            await claimPage.statusDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.resetButton.click();

            await expect(claimPage.eventNameSearch).toHaveValue('Test');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.recordsFoundText).toHaveText(/\(\d+\) Records Found/);
        });

        test('should display records when searching Events without filters', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Events');
            await expect(page).toHaveURL('/web/index.php/claim/viewEvents');

            await claimPage.searchButton.click();
            await expect(claimPage.recordsFoundText).toBeVisible();
        });

    });


    // ==========================================
    // EXPENSE TYPES PAGE TESTS
    // ==========================================

    test.describe('Expense Types', () => {

        test('should display the Add Expense Type form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveExpense');
            await expect(claimPage.claimsHeader).toBeVisible();
        });

        test('should cancel the Add Expense Type form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveExpense');

            await claimPage.cancelButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');
        });

        test('should display required errors when saving an empty Expense Type form', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.addButton.click();
            await expect(page).toHaveURL('/web/index.php/claim/saveExpense');

            await claimPage.textArea.fill('Test');
            await claimPage.saveButton.click();

            await expect(claimPage.requiredErrorText).toHaveCount(1);
            await expect(claimPage.requiredErrorText).toBeVisible();
        });

        test('should reset Expense Type search filters', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.resetButton.click();

            await expect(claimPage.nameSearch).toHaveValue('');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
        });

        test('should populate and reset Expense Type search filters', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.nameSearch.fill('Test');

            await claimPage.statusDropdown.click();
            await claimPage.options.nth(1).click();

            await claimPage.resetButton.click();

            await expect(claimPage.nameSearch).toHaveValue('Test');
            await expect(claimPage.statusDropdown).toContainText('-- Select --');
            await expect(claimPage.recordsFoundText).toHaveText(/\(\d+\) Records Found/);
        });

        test('should search Expense Types by name', async ({ claimPage, page }) => {
            await claimPage.configurationMenu.click();
            await claimPage.clickMenuItem('Expense Types');
            await expect(page).toHaveURL('/web/index.php/claim/viewExpense');

            await claimPage.nameSearch.fill('Test');
            await claimPage.searchButton.click();

            await expect(claimPage.recordsFoundText).toHaveText('No Records Found');
        });

    });

});