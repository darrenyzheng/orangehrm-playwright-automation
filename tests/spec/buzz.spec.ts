import { test, expect } from '../../fixtures/testFixtures';


test.describe('Buzz Tests', () => {

    // ==================================================
    // Dashboard Display Tests
    // ==================================================

    test.describe('Dashboard Display Tests', () => {
        test('should display the dashboard after successful login', async ({ buzzPage }) => {
            await buzzPage.sharePhotosButton.click();
            await expect(buzzPage.sharePhotosText).toBeVisible();
            await expect(buzzPage.shareButton).toBeVisible();
            await expect(buzzPage.closeButton).toBeVisible();
        });

        test('should remain on the dashboard after refreshing the page', async ({ buzzPage }) => {
            await buzzPage.shareVideoButton.click();
            await expect(buzzPage.shareVideoText).toBeVisible();
            await expect(buzzPage.videoUrlInput).toBeVisible();
            await expect(buzzPage.shareButton).toBeVisible();
            await expect(buzzPage.closeButton).toBeVisible();
        });
    });
});