import { test, expect } from '@playwright/test';

test.describe('Learning Flow', () => {
    let email: string;
    let password = 'password123';

    test.beforeEach(async ({ page }) => {
        test.setTimeout(60000); // Increase timeout to 60 seconds

        const uniqueId = Date.now();
        email = `learn${uniqueId}@example.com`;
        const nickname = `LearnUser${uniqueId}`;

        await page.goto('/register');
        // await page.waitForLoadState('networkidle'); // Removed networkidle
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 30000 });

        // Purchase a course to get access
        await page.click('.grid > a:first-child');
        await page.waitForSelector('main h1', { timeout: 15000 });

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible();
        await page.click('a:has-text("開始課程")');

        // We are now on course detail page. Click "Start" to go to learning page.
        // Wait for the Start button to be visible, indicating purchase is recognized
        const startButton = page.locator('a:has-text("Start")').first();
        await expect(startButton).toBeVisible({ timeout: 20000 });
        await startButton.click();

        // Wait for learning page to load
        await page.waitForSelector('video, iframe', { timeout: 20000 });
    });

    test('should show lesson progress UI', async ({ page }) => {
        // Verify learning page loaded
        await expect(page).toHaveURL(/.*\/courses\/\d+\/learn/);

        // Verify lesson rewards section exists
        const rewardsSection = page.locator('text=Lesson Rewards');
        await expect(rewardsSection).toBeVisible();

        // Verify navigation buttons exist
        await expect(page.locator('button:has-text("Previous")')).toBeVisible();
        await expect(page.locator('button:has-text("Next")')).toBeVisible();
    });

    test('should be able to navigate between lessons', async ({ page }) => {
        // Verify we are on learning page
        await expect(page).toHaveURL(/.*\/courses\/\d+\/learn/);

        // Get current lesson title and URL (page already stable from beforeEach)
        await page.locator('main h1').last().waitFor({ state: 'visible', timeout: 10000 });
        const currentTitle = await page.locator('main h1').last().textContent();

        // Try to click Next button (might be disabled if it's the last lesson)
        const nextButton = page.locator('button:has-text("Next")');
        const isNextEnabled = await nextButton.isEnabled();

        if (isNextEnabled) {
            await nextButton.click();

            // Wait for title to change (lesson navigation)
            // Since URL might not change in SPA, we rely on content update
            await expect(page.locator('main h1').last()).not.toHaveText(currentTitle, { timeout: 15000 });

            // Verify new title is different
            const newTitle = await page.locator('main h1').last().textContent();
            expect(newTitle).not.toBe(currentTitle);
        }
    });
});
