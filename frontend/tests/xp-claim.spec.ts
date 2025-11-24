import { test, expect } from '@playwright/test';

test.describe('XP Claim Flow (Local Video)', () => {
    let email: string;
    let password = 'password123';

    test.beforeEach(async ({ page }) => {
        const uniqueId = Date.now();
        email = `xp${uniqueId}@example.com`;
        const nickname = `XPUser${uniqueId}`;

        // Register
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });

        // Purchase course (Spring Boot 實戰)
        await page.click('.grid > a:first-child');
        await expect(page).toHaveURL(/.*\/courses\/1/);

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible();
        await page.click('a:has-text("開始課程")');
    });

    test('should claim XP after watching local video', async ({ page }) => {
        test.setTimeout(60000); // Increase timeout for this test

        // Debug: Take screenshot of course page
        await page.screenshot({ path: 'debug-course-page.png', fullPage: true });

        // Find the lesson item container that contains the text "Local Video Test"
        const lessonItem = page.locator('div.flex.items-center.justify-between').filter({ hasText: 'Local Video Test' }).last();

        // Ensure the chapter is expanded (if applicable)
        if (!(await lessonItem.isVisible())) {
            console.log('Lesson item not visible, trying to expand chapter...');
            const chapterTitle = page.locator('text=課程介紹&試聽');
            if (await chapterTitle.isVisible()) {
                await chapterTitle.click();
                await page.waitForTimeout(1000);
            }
        }

        // Within that item, find the "Start" button (Link)
        const startButton = lessonItem.locator('a:has-text("Start")');

        // Wait for the button to be visible
        try {
            await expect(startButton).toBeVisible({ timeout: 10000 });
        } catch (e) {
            console.log('Start button not found. Page text:', await page.locator('body').innerText());
            throw e;
        }
        await startButton.click();

        // Wait for video player (HTML5 video)
        const video = page.locator('video');
        try {
            await expect(video).toBeVisible({ timeout: 10000 });
        } catch (e) {
            console.log('Video element not found. Taking screenshot...');
            await page.screenshot({ path: 'C:/Users/user/.gemini/antigravity/brain/c8d6d83f-e577-4abc-8cd5-85a29b291add/failure-debug.png', fullPage: true });
            console.log('Page text content:', await page.locator('body').innerText());
            throw e;
        }

        // Seek to near end and trigger completion event directly
        await page.evaluate(async () => {
            const v = document.querySelector('video');
            if (v) {
                // Dispatch ended event directly to ensure onComplete is called
                v.dispatchEvent(new Event('ended'));
            }
        });

        // Wait for "Claim XP" button to appear
        const claimButton = page.locator('button:has-text("Claim XP")');
        await expect(claimButton).toBeVisible({ timeout: 20000 });
        await expect(claimButton).toBeEnabled();

        // Handle alert dialog if any
        page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.dismiss();
        });

        // Click Claim XP
        await claimButton.click();

        // Verify UI update (XP Claimed)
        // Use first() to avoid strict mode violation if multiple "XP Claimed" texts exist (e.g. in sidebar)
        await expect(page.locator('text=XP Claimed').first()).toBeVisible();
        await expect(claimButton).not.toBeVisible();
    });
});
