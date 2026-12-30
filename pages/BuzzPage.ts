import { Page, Locator, expect } from '@playwright/test';
import {BasePage} from './BasePage';

export class BuzzPage extends BasePage {
    readonly submitButton: Locator;
    readonly postInput: Locator;
    readonly sharePhotosButton: Locator;
    readonly shareVideoButton: Locator;
    readonly sharePhotosText: Locator;
    readonly shareVideoText: Locator;
    readonly videoUrlInput: Locator;
    readonly shareButton: Locator;
    readonly closeButton: Locator;
    constructor(page: Page) {
        super(page);
        this.submitButton = page.getByRole('button', { name: 'Post' });
        this.postInput = page.getByPlaceholder("What's on your mind?");
        this.sharePhotosButton = page.getByRole('button', { name: 'Share Photos' });
        this.shareVideoButton = page.getByRole('button', { name: 'Share Video' });
        this.sharePhotosText = page.getByRole('dialog').getByText('Share Photos', { exact: true });
        this.shareVideoText = page.getByRole('dialog').getByText('Share Video', { exact: true });
        this.videoUrlInput = page.getByPlaceholder('Paste Video URL');
        this.shareButton = page.getByRole('button', { name: 'Share', exact: true });
        this.closeButton = page.locator('.oxd-dialog-close-button');
    }

    async goto(): Promise<void> {
        await this.page.goto('/web/index.php/buzz/viewBuzz', {
            waitUntil: 'domcontentloaded'
        });
        await this.waitForLoad();
    }
}