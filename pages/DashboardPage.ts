
import { Page, Locator } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly companyLogo: Locator;
    readonly upgradeBtn: Locator;
    readonly helpBtn: Locator;
    readonly dashboardHeader: Locator;
    readonly timeAtWorkWidget: Locator;
    readonly punchInBtn: Locator;
    readonly myActionsWidget: Locator;
    readonly quickLaunchWidget: Locator;
    readonly buzzLatestPostsWidget: Locator;
    readonly employeesOnLeaveTodayWidget: Locator;
    readonly gearIcon: Locator;
    readonly employeesOnLeaveTodayModalHeader: Locator;
    readonly subunitEmployeeDistributionWidget: Locator;
    readonly locationEmployeeDistributionWidget: Locator;
    readonly companyWebsiteLink: Locator;
    readonly dropdownMenu: Locator;
    readonly aboutBtn: Locator;
    readonly aboutModal: Locator;
    readonly aboutModalHeader: Locator;
    readonly supportBtn: Locator;
    readonly changePasswordBtn: Locator;
    readonly logOutBtn: Locator;
    readonly assignLeaveBtn: Locator;
    readonly leaveListBtn: Locator;
    readonly timesheetsBtn: Locator;
    readonly applyLeaveBtn: Locator;
    readonly myLeaveBtn: Locator;
    readonly myTimeSheetBtn: Locator;


    constructor(page: Page) {
        this.page = page;
        this.companyLogo = page.getByRole('link', { name: 'client brand banner' });
        this.upgradeBtn = page.getByRole('link', { name: 'Upgrade' });
        this.helpBtn = page.locator('button.oxd-icon-button[title="Help"]');
        this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard' });
        this.timeAtWorkWidget = page.getByText('Time at Work', { exact: true});
        this.punchInBtn = page.locator('.orangehrm-attendance-card-action');
        this.myActionsWidget = page.getByText('My Actions', {exact: true});
        this.quickLaunchWidget = page.getByText('Quick Launch', {exact: true});
        this.buzzLatestPostsWidget = page.getByText('Buzz Latest Posts', {exact: true});
        this.employeesOnLeaveTodayWidget = page.getByText('Employees on Leave Today', {exact: true});
        this.gearIcon = page.locator('.oxd-icon.bi-gear-fill.orangehrm-leave-card-icon');
        this.employeesOnLeaveTodayModalHeader = page.getByRole('dialog').getByText('Employees on Leave Today');
        this.subunitEmployeeDistributionWidget = page.getByText('Employee Distribution by Sub Unit', {exact: true});
        this.locationEmployeeDistributionWidget = page.getByText('Employee Distribution by Location', {exact: true});
        this.companyWebsiteLink = page.getByRole('link', { name: 'OrangeHRM, Inc' });
        this.dropdownMenu = page.locator('.oxd-userdropdown-tab');
        this.aboutBtn = page.getByRole('menuitem', { name: 'About' });
        this.aboutModal = page.locator('.oxd-dialog-container-default--inner');
        this.aboutModalHeader = page.getByRole('heading', { name: 'About' });
        this.supportBtn = page.getByRole('menuitem', { name: 'Support' });
        this.changePasswordBtn = page.getByRole('menuitem', { name: 'Change Password' });
        this.logOutBtn = page.getByRole('menuitem', { name: 'Logout' });
        this.assignLeaveBtn = page.getByRole('button', { name: 'Assign Leave' });
        this.leaveListBtn = page.getByRole('button', { name: 'Leave List'});
        this.timesheetsBtn = page.getByRole('button', { name: 'Timesheets'});
        this.applyLeaveBtn = page.getByRole('button', { name: 'Apply Leave'});
        this.myLeaveBtn = page.getByRole('button', { name: 'My Leave'});
        this.myTimeSheetBtn = page.getByRole('button', { name: 'My Timesheet'});


    }

    getCompanyWebsite(): string {
        return this.getEnvVariable('COMPANY_WEBSITE');
    }

    private getEnvVariable(name: string): string {
        const value = process.env[name];

        if (!value) {
            throw new Error(`Missing environmental variable ${name}`);
        }

        return value;
    }
}
