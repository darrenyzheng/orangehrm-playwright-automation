import { Page, Locator } from '@playwright/test';

export class MaintenceTest {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
}