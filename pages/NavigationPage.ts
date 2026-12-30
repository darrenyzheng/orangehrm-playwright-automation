import { Page, Locator } from '@playwright/test';

export class NavigationPage {
    readonly page: Page;
    readonly search: Locator;
    readonly expandedSidebarLinks: Locator;
    readonly collapsedSideBarLinks: Locator;
    readonly adminLink: Locator;
    readonly PIMLink: Locator;
    readonly leaveLink: Locator;
    readonly timeLink: Locator;
    readonly recruitmentLink: Locator;
    readonly myInfoLink: Locator;
    readonly performanceLink: Locator;
    readonly dashboardLink: Locator;
    readonly directoryLink: Locator;
    readonly maintenanceLink: Locator;
    readonly claimLink: Locator;
    readonly buzzLink: Locator;
    readonly collapseSidebar: Locator;
    readonly expandSidebar: Locator;

    constructor(page: Page) {
        this.page = page;
        this.search = page.getByPlaceholder('Search');
        this.expandedSidebarLinks = page.locator('a.oxd-main-menu-item');
        this.collapsedSideBarLinks = page.locator('a.oxd-main-menu-item.toggle');
        this.adminLink = page.getByRole('link', { name: 'Admin'});
        this.PIMLink = page.getByRole('link', { name: 'PIM'});
        this.leaveLink = page.getByRole('link', { name: 'Leave'});
        this.timeLink = page.getByRole('link', { name: 'Time'});
        this.recruitmentLink = page.getByRole('link', { name: 'Recruitment'});
        this.myInfoLink = page.getByRole('link', { name: 'My Info'});
        this.performanceLink = page.getByRole('link', { name: 'Performance'});
        this.dashboardLink = page.getByRole('link', { name: 'Dashboard'});
        this.directoryLink = page.getByRole('link', { name: 'Directory'});
        this.maintenanceLink = page.getByRole('link', { name: 'Maintenance'});
        this.claimLink = page.getByRole('link', { name: 'Claim'});
        this.buzzLink = page.getByRole('link', { name: 'Buzz'});
        this.collapseSidebar = page.locator('button.oxd-main-menu-button').filter({ has: page.locator('.bi-chevron-left') });
        this.expandSidebar = page.locator('button.oxd-main-menu-button').filter({ has: page.locator('.bi-chevron-right') });
    }

    async goto() {
        await this.page.goto('/web/index.php/dashboard/index');
    }
}