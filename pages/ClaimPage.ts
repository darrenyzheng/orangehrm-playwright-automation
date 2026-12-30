import { Page, Locator, expect } from '@playwright/test';
import {BasePage} from './BasePage';

export class ClaimPage extends BasePage {
    readonly claimsHeader: Locator;
    readonly configurationMenu: Locator;
    readonly configurationHeader: Locator;
    readonly submitClaimTab: Locator;
    readonly myClaimsTab: Locator;
    readonly employeeClaimsTab: Locator;
    readonly assignClaimTab: Locator;
    readonly assignClaimButton: Locator;
    readonly submitClaimButton: Locator;
    readonly resetButton: Locator;
    readonly searchButton: Locator;
    readonly createButton: Locator;
    readonly cancelButton: Locator;
    readonly eventDropdown: Locator;
    readonly currencyDropdown: Locator;
    readonly eventNameDropdown: Locator;
    readonly statusDropdown: Locator;
    readonly includeDropdown: Locator;
    readonly fromDate: Locator;
    readonly toDate: Locator;
    readonly addButton: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        super(page);
        this.configurationMenu = page.locator('.oxd-topbar-body-nav-tab-item').getByText('Configuration', { exact: true });
        this.claimsHeader = page.getByRole('heading', { name: 'Claim', exact: true });
        this.configurationHeader = page.locator('.oxd-topbar-header-breadcrumb-level');
        this.submitClaimTab = page.getByRole('link', { name: 'Submit Claim' });
        this.myClaimsTab = page.getByRole('link', { name: 'My Claims' });
        this.employeeClaimsTab = page.getByRole('link', { name: 'Employee Claims' });
        this.assignClaimTab = page.getByRole('link', { name: 'Assign Claim' });
        this.assignClaimButton = page.getByRole('button', {name: 'Assign Claim'});
        this.submitClaimButton = page.getByRole('button', {name: 'Submit Claim'});
        this.resetButton = page.getByRole('button', { name: 'Reset'});
        this.searchButton = page.getByRole('button', { name: 'Search'});
        this.cancelButton = page.getByRole('button', {name: 'Cancel'});
        this.createButton = page.getByRole('button', {name: 'Create'});
        this.eventDropdown = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Event', { exact: true }) })
            .locator('.oxd-select-text-input');
        this.currencyDropdown = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Currency', { exact: true }) })
            .locator('.oxd-select-text-input');
        
        this.eventNameDropdown = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Event Name', { exact: true }) })
            .locator('.oxd-select-text-input');

        this.statusDropdown = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Status', { exact: true }) })
            .locator('.oxd-select-text-input');
        
        this.includeDropdown = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Include', { exact: true }) })
            .locator('.oxd-select-text-input');

        this.fromDate = page.locator('.oxd-input-group')
            .filter({ has: page.getByText('From Date', { exact: true }) })
            .getByPlaceholder('yyyy-dd-mm');
        
            this.toDate = page.locator('.oxd-input-group')
            .filter({ has: page.getByText('To Date', { exact: true }) })
            .getByPlaceholder('yyyy-dd-mm');
        this.addButton = page.getByRole('button', {name: 'Add'});
        this.saveButton = page.getByRole('button', {name: 'Save'});
}   

    async goto(): Promise<void> {
        await this.page.goto('/web/index.php/claim/viewAssignClaim', {
            waitUntil: 'domcontentloaded'
        });
        await this.waitForLoad();
    }
}