import { Page, Locator, expect } from '@playwright/test';
import {BasePage} from './BasePage';

export class DirectoryPage extends BasePage {
    readonly directoryHeader: Locator;
    readonly expandSearchFiltersButton: Locator;
    readonly collapseSearchFiltersButton: Locator;
    readonly jobTitleDropdown: Locator;
    readonly locationDropdown: Locator;
    readonly resetButton: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        super(page);
        this.directoryHeader = page.getByRole('heading', {name: 'Directory'});
this.expandSearchFiltersButton = page.locator('button.oxd-icon-button')
    .filter({ has: page.locator('.bi-caret-down-fill') });

this.collapseSearchFiltersButton = page.locator('button.oxd-icon-button')
    .filter({ has: page.locator('.bi-caret-up-fill') });
        this.jobTitleDropdown = page.locator('.oxd-input-group')
    .filter({ has: page.locator('label').getByText('Job Title', { exact: true }) })
    .locator('.oxd-select-text-input');
        this.locationDropdown = page.locator('.oxd-input-group')
    .filter({ has: page.locator('label').getByText('Location', { exact: true }) })
    .locator('.oxd-select-text-input');
    this.resetButton = page.getByRole('button', { name: 'Reset'});
    this.searchButton = page.getByRole('button', { name: 'Search'});
    }

    async goto(): Promise<void> {
        await this.page.goto('/web/index.php/directory/viewDirectory', {
            waitUntil: 'domcontentloaded'
        });
        await this.waitForLoad();
    }

}