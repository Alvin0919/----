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
        await page.waitForLoadState('networkidle');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 30000 });
        await page.waitForLoadState('networkidle');

        // Purchase a course to get access
        await page.click('.grid > a:first-child');
        await page.waitForLoadState('networkidle');

        // Wait for course page to load
        await expect(page).toHaveURL(/.*\/courses\/\d+/);
        await expect(page.locator('main h1')).toBeVisible({ timeout: 10000 });

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible();
        await page.click('a:has-text("開始課程")');
        await page.waitForLoadState('networkidle');

        // Click Start on first lesson
        await page.click('text=Start');
        await page.waitForLoadState('networkidle');
    });

    test('should access learning page after purchase', async ({ page }) => {
        // Verify we are on the learning page
        await expect(page).toHaveURL(/.*\/courses\/\d+\/learn/);

        // Verify video player or iframe is present
        const videoPlayer = page.locator('video, iframe');
        await expect(videoPlayer).toBeVisible({ timeout: 10000 });

        // Verify lesson title is displayed
        await expect(page.locator('main h1').last()).toBeVisible();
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
        const currentURL = page.url();

        // Try to click Next button (might be disabled if it's the last lesson)
        const nextButton = page.locator('button:has-text("Next")');
        const isNextEnabled = await nextButton.isEnabled();

        if (isNextEnabled) {
            await nextButton.click();

            // Wait for URL to change (lesson navigation)
            await page.waitForFunction(
                (oldURL) => window.location.href !== oldURL,
                currentURL,
                { timeout: 15000 }
            );

            // Wait for page to stabilize after navigation
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(1000);

            // Verify lesson changed with longer timeout
            await page.locator('main h1').last().waitFor({ state: 'visible', timeout: 20000 });
            const newTitle = await page.locator('main h1').last().textContent();
            expect(newTitle).not.toBe(currentTitle);
        }
    });
});
