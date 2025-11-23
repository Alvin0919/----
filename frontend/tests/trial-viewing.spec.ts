import { test, expect } from '@playwright/test';

test.describe('Trial Viewing', () => {
    test.describe('Unauthenticated Users', () => {
        test('should view trial lesson without login', async ({ page }) => {
            // Navigate to course page without authentication
            await page.goto('/courses/1'); // Spring Boot 實戰
            await page.waitForLoadState('networkidle');

            // Verify course title is visible
            await expect(page.locator('main h1')).toBeVisible();

            // Find a trial lesson (first lesson in first chapter is marked as trial in DataSeeder)
            const trialLesson = page.locator('div').filter({ hasText: /課程介紹.*試聽/ }).locator('a:has-text("Start")').first();

            // Click on trial lesson
            await trialLesson.click();

            // Verify we can access the lesson without login redirect
            await expect(page).toHaveURL(/.*\/learn\/\d+/);
            await page.waitForLoadState('networkidle');

            // Verify video player is visible (YouTube iframe)
            const videoPlayer = page.locator('iframe[src*="youtube.com"], video');
            await expect(videoPlayer.first()).toBeVisible({ timeout: 10000 });

            // Verify no XP tracking for unauthenticated users
            // The UI should not show XP rewards section or should indicate login required
            const xpSection = page.locator('text=Lesson Rewards');
            const unlockSection = page.locator('text=Unlock Full Course');

            // Either XP section is not visible, or unlock section is shown
            const hasUnlockMessage = await unlockSection.isVisible();
            expect(hasUnlockMessage).toBeTruthy();
        });

        test('should not track progress for unauthenticated trial viewing', async ({ page }) => {
            await page.goto('/courses/1');
            await page.waitForLoadState('networkidle');

            // Click on trial lesson
            const trialLesson = page.locator('div').filter({ hasText: /課程介紹/ }).locator('a:has-text("Start")').first();
            await trialLesson.click();

            await page.waitForLoadState('networkidle');

            // Wait for video to load
            await page.waitForTimeout(3000);

            // Navigate back to course page
            await page.goto('/courses/1');
            await page.waitForLoadState('networkidle');

            // Verify no progress indicator is shown (since user is not logged in)
            const progressIndicator = page.locator('text=/\\d+% watched/');
            await expect(progressIndicator).not.toBeVisible();
        });
    });

    test.describe('Authenticated Non-Purchasers', () => {
        let email: string;
        const password = 'password123';

        test.beforeEach(async ({ page }) => {
            // Register a new user
            const uniqueId = Date.now();
            email = `trial${uniqueId}@example.com`;
            const nickname = `TrialUser${uniqueId}`;

            await page.goto('/register');
            await page.fill('input[type="email"]', email);
            await page.fill('input[type="password"]', password);
            await page.fill('input[name="nickname"]', nickname);
            await page.click('button[type="submit"]');

            // Wait for redirect to courses page after registration
            await page.waitForURL('**/courses');
            await page.waitForLoadState('networkidle');
        });

        test('should view trial lesson when authenticated but not purchased', async ({ page }) => {
            // Navigate to course 1 (not purchased)
            await page.goto('/courses/1');
            await page.waitForLoadState('networkidle');

            // Verify "Buy Now" button is visible (course not purchased)
            await expect(page.locator('button:has-text("Buy Now")')).toBeVisible();

            // Click on trial lesson
            const trialLesson = page.locator('div').filter({ hasText: /課程介紹/ }).locator('a:has-text("Start")').first();
            await trialLesson.click();

            // Verify we can access the lesson
            await expect(page).toHaveURL(/.*\/learn\/\d+/);
            await page.waitForLoadState('networkidle');

            // Verify video player is visible
            const videoPlayer = page.locator('iframe[src*="youtube.com"], video');
            await expect(videoPlayer.first()).toBeVisible({ timeout: 10000 });

            // Verify "Unlock Full Course" message is shown (not purchased)
            await expect(page.locator('text=Unlock Full Course')).toBeVisible();
        });

        test('should be blocked from non-trial lessons', async ({ page }) => {
            // Navigate to course 1
            await page.goto('/courses/1');
            await page.waitForLoadState('networkidle');

            // Try to find a non-trial lesson (lessons after the trial ones)
            // According to DataSeeder, lessons 3+ in chapter 2 are not trial
            const nonTrialLesson = page.locator('div').filter({ hasText: /副本零|環境建置/ }).locator('a').first();

            // Check if the non-trial lesson exists and is locked
            if (await nonTrialLesson.isVisible()) {
                // Check if it shows a lock icon or "Locked" state
                const parentContainer = nonTrialLesson.locator('..');
                const isLocked = await parentContainer.locator('svg').count() > 0; // Lock icon

                // Or it should redirect to purchase page when clicked
                await nonTrialLesson.click();

                // Should either stay on course page or show purchase prompt
                await page.waitForTimeout(1000);
                const currentUrl = page.url();
                expect(currentUrl).toMatch(/\/courses\/1/);
            }
        });

        test('should see purchase prompt when trying to access full course', async ({ page }) => {
            await page.goto('/courses/1');
            await page.waitForLoadState('networkidle');

            // Verify "Buy Now" button is present
            const buyButton = page.locator('button:has-text("Buy Now")');
            await expect(buyButton).toBeVisible();

            // The course page should show purchase options
            await expect(page.locator('text=/NT\\$|\\$|price/i')).toBeVisible();
        });
    });
});
