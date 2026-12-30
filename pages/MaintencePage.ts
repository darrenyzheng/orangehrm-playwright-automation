import { Page, Locator } from '@playwright/test';
import {BasePage} from './BasePage';

export class MaintencePage extends BasePage {
    readonly passwordField: Locator;
    readonly confirmButton: Locator;
    readonly cancelButton: Locator;
    readonly administratorAccessHeading: Locator;
    readonly maintenanceHeading: Locator;
    readonly purgeRecordsHeading: Locator;
    readonly purgeEmployeesRecordsHeading: Locator;
    readonly purgeCanidateRecordsHeading: Locator;
    readonly downloadPersonalDataHeading: Locator;
    readonly inputField: Locator;
    readonly accessRecordsLink: Locator;
    readonly searchButton: Locator;


    constructor(page: Page) {
        super(page);
        this.passwordField = page.locator('input[type="password"]');
        this.confirmButton = page.getByRole('button', {name: 'Confirm'});
        this.cancelButton = page.getByRole('button', {name:'Cancel'});
        this.administratorAccessHeading = page.getByRole('heading', {name : 'Administrator Access'});
        this.maintenanceHeading = page.getByRole('heading', {name: 'Maintenance'});
        this.purgeRecordsHeading = page.getByRole('heading', {name: 'Purge Records'});
        this.purgeEmployeesRecordsHeading = page.getByRole('heading', {name: 'Purge Employee Records'});
        this.purgeCanidateRecordsHeading = page.getByRole('heading', {name: 'Purge Candidate Records'});
        this.downloadPersonalDataHeading = page.getByRole('heading', {name: 'Download Personal Data'});
        this.inputField = page.getByPlaceholder('Type for hints...');
        this.accessRecordsLink = page.getByRole('link', { name: 'Access Records', exact: true });
        this.searchButton = page.getByRole('button', {name: 'Search'}); 
    }

    async goto(): Promise<void> {
        await this.page.goto('/web/index.php/maintenance/purgeEmployee', {
            waitUntil: 'domcontentloaded'
        });
    }

    async authenticate(password: string) {
        await this.passwordField.fill(password);
        await this.confirmButton.click();
    }
}