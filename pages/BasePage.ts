import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
    readonly page: Page;
    readonly loadingSpinner: Locator; 
    readonly invalidCredentialsText: Locator;
    readonly requiredErrorText: Locator;
    readonly dropdownMenu: Locator;
    readonly menuItems: Locator;
    readonly textArea: Locator;
    readonly employeeNameSearch: Locator;
    readonly options: Locator;
    readonly referenceIdSearch: Locator;
    readonly eventNameSearch: Locator;
    readonly nameSearch: Locator;
    readonly invalidMessage: Locator;
    readonly toast: Locator;
    readonly recordsFoundText: Locator;
    constructor(page: Page) {
        this.page = page;
        this.loadingSpinner = page.locator('.oxd-loading-spinner');
        this.invalidCredentialsText = page.getByText('Invalid credentials');
        this.requiredErrorText = page.getByText('Required', {exact: true});
        this.dropdownMenu = page.locator('.oxd-icon.bi-chevron-down');
        this.menuItems = page.getByRole('menuitem');
        this.textArea = page.locator('textarea.oxd-textarea');
        this.options = page.locator('.oxd-select-option');
        this.employeeNameSearch = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Employee Name', { exact: true }) })
            .getByPlaceholder('Type for hints...');

        this.referenceIdSearch = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Reference Id', { exact: true }) })
            .getByPlaceholder('Type for hints...');
        
        this.eventNameSearch = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Event Name', { exact: true }) })
            .getByPlaceholder('Type for hints...');

        this.nameSearch = page.locator('.oxd-input-group')
            .filter({ has: page.locator('label').getByText('Name', { exact: true }) })
            .getByPlaceholder('Type for hints...');
        this.invalidMessage = page.getByText('Invalid');
        this.toast = page.locator('.oxd-toast');
        this.recordsFoundText = page.locator('.oxd-text--span') .filter({ hasText: 'Records Found' });
    }

    async waitForLoad(): Promise<void> {
        await this.loadingSpinner.first().waitFor({
            state: 'detached',
            timeout: 5_000
        });
    }


    async clickMenuItem(name: string) {
        await this.menuItems.filter({ hasText: name }).click();
    }
    
    getUsername(): string {
        return this.getEnvVariable('APP_USERNAME');
    }

    getPassword(): string {
        return this.getEnvVariable('APP_PASSWORD');
    }

    getUsernameWrongCasing(): string {
        return this.getEnvVariable('APP_USERNAME_WRONG_CASING');
    }

    getPasswordWrongCasing(): string {
        return this.getEnvVariable('APP_PASSWORD_WRONG_CASING');
    }

    getBaseUrl(): string {
        return this.getEnvVariable('BASE_URL');
    }

    protected getEnvVariable(name: string): string {
        const value = process.env[name];

        if (!value) {
            throw new Error (`Missing environmental variable ${name}`);
        }

        return value;
    }
}