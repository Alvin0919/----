import { test, expect } from '@playwright/test';

test.describe('Edge Cases - Lesson Submission & XP', () => {
    let email: string;
    const password = 'password123';

    test.beforeEach(async ({ page }) => {
        test.setTimeout(90000); // Increase timeout for complex flows

        const uniqueId = Date.now();
        email = `edgecase${uniqueId}@example.com`;
        const nickname = `EdgeUser${uniqueId}`;

        // Register and purchase course
        await page.goto('/register');
        await page.waitForLoadState('networkidle');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 30000 });

        // Purchase course
        await page.click('.grid > a:first-child');
        await page.waitForLoadState('networkidle');

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible();
        await page.click('a:has-text("開始課程")');
        await page.waitForLoadState('networkidle');
    });

    test('Scenario 8: Should block submission attempt for incomplete lesson (UI level)', async ({ page }) => {
        // Navigate to learning page
        await page.click('text=Start');
        await page.waitForLoadState('networkidle');

        // Verify we're on learning page
        await expect(page).toHaveURL(/.*\/courses\/\d+\/learn/);

        // Wait a bit but don't complete the video (< 90%)
        await page.waitForTimeout(3000);

        // Verify "Claim XP" button is NOT visible for incomplete lesson
        const claimButton = page.locator('button:has-text("Claim XP")');
        await expect(claimButton).not.toBeVisible();

        // Verify "Watch to Unlock" or similar lock message is shown
        const lockMessage = page.locator('text=/Watch to Unlock|Lock/i');
        await expect(lockMessage.first()).toBeVisible();

        console.log('✅ Scenario 8 (UI): Incomplete lesson blocked from submission');
    });

    test('Scenario 8: Should block API submission attempt for incomplete lesson', async ({ page }) => {
        // Navigate to learning page
        await page.click('text=Start');
        await page.waitForLoadState('networkidle');

        // Get the lesson ID from URL
        const url = page.url();
        const lessonMatch = url.match(/lessonId=(\d+)/);
        const lessonId = lessonMatch ? lessonMatch[1] : null;

        if (!lessonId) {
            throw new Error('Could not extract lesson ID from URL');
        }

        // Wait a bit but don't complete (< 90%)
        await page.waitForTimeout(3000);

        // Try to submit via API directly
        const response = await page.request.post(`http://localhost:8080/api/progress/${lessonId}/submit`);

        // Should return error (400 or 403)
        expect(response.status()).toBeGreaterThanOrEqual(400);
        expect(response.status()).toBeLessThan(500);

        const body = await response.json();
        console.log('API Response:', body);

        // Verify error message indicates incomplete lesson
        expect(body.message || body.error || '').toMatch(/complete|finish|100|not eligible/i);

        console.log('✅ Scenario 8 (API): Backend correctly blocks incomplete lesson submission');
    });

    test('Scenario 9: Should prevent duplicate XP claim and maintain XP value', async ({ page }) => {
        // Navigate to learning page
        await page.click('text=Start');
        await page.waitForLoadState('networkidle');

        // Complete the lesson by triggering video end event
        await page.evaluate(async () => {
            const video = document.querySelector('video');
            if (video) {
                video.dispatchEvent(new Event('ended'));
            }
        });

        // Wait for "Claim XP" button to appear
        const claimButton = page.locator('button:has-text("Claim XP")');
        await expect(claimButton).toBeVisible({ timeout: 20000 });

        // Get initial XP from navbar (if visible)
        const navbarXP = page.locator('text=/\\d+ XP/i');
        let initialXP = null;
        if (await navbarXP.isVisible()) {
            const xpText = await navbarXP.textContent();
            const match = xpText?.match(/(\d+)/);
            initialXP = match ? parseInt(match[1]) : null;
            console.log('Initial XP:', initialXP);
        }

        // First claim - should succeed
        page.once('dialog', dialog => {
            console.log('First claim dialog:', dialog.message());
            dialog.dismiss();
        });

        await claimButton.click();

        // Wait for XP claimed status
        await expect(page.locator('text=XP Claimed').first()).toBeVisible();
        await expect(claimButton).not.toBeVisible();

        // Get XP after first claim
        let xpAfterFirstClaim = null;
        if (await navbarXP.isVisible()) {
            const xpText = await navbarXP.textContent();
            const match = xpText?.match(/(\d+)/);
            xpAfterFirstClaim = match ? parseInt(match[1]) : null;
            console.log('XP after first claim:', xpAfterFirstClaim);
        }

        // Verify XP increased (if we could read it)
        if (initialXP !== null && xpAfterFirstClaim !== null) {
            expect(xpAfterFirstClaim).toBeGreaterThan(initialXP);
        }

        // Try to claim again by clicking the "XP Claimed" area or refreshing
        // First, let's try clicking where the button was
        const claimedIndicator = page.locator('text=XP Claimed').first();

        // Set up dialog handler for potential error/duplicate message
        let dialogMessage = '';
        page.on('dialog', dialog => {
            dialogMessage = dialog.message();
            console.log('Second claim attempt dialog:', dialogMessage);
            dialog.dismiss();
        });

        // Click on the claimed indicator (should not do anything)
        await claimedIndicator.click({ force: true });
        await page.waitForTimeout(1000);

        // Get XP after second attempt
        let xpAfterSecondAttempt = null;
        if (await navbarXP.isVisible()) {
            const xpText = await navbarXP.textContent();
            const match = xpText?.match(/(\d+)/);
            xpAfterSecondAttempt = match ? parseInt(match[1]) : null;
            console.log('XP after second attempt:', xpAfterSecondAttempt);
        }

        // Verify XP did NOT increase again
        if (xpAfterFirstClaim !== null && xpAfterSecondAttempt !== null) {
            expect(xpAfterSecondAttempt).toBe(xpAfterFirstClaim);
            console.log('✅ XP remained unchanged after duplicate claim attempt');
        }

        // Verify dialog message if shown
        if (dialogMessage) {
            expect(dialogMessage).toMatch(/already|claimed|duplicate/i);
        }

        console.log('✅ Scenario 9: Duplicate XP claim prevented successfully');
    });

    test('Scenario 9: Should block duplicate API submission', async ({ page }) => {
        // Navigate to learning page
        await page.click('text=Start');
        await page.waitForLoadState('networkidle');

        const url = page.url();
        const lessonMatch = url.match(/lessonId=(\d+)/);
        const lessonId = lessonMatch ? lessonMatch[1] : null;

        if (!lessonId) {
            throw new Error('Could not extract lesson ID from URL');
        }

        // Complete the lesson
        await page.evaluate(async () => {
            const video = document.querySelector('video');
            if (video) {
                video.dispatchEvent(new Event('ended'));
            }
        });

        const claimButton = page.locator('button:has-text("Claim XP")');
        await expect(claimButton).toBeVisible({ timeout: 20000 });

        // First API submission
        const firstResponse = await page.request.post(`http://localhost:8080/api/progress/${lessonId}/submit`);
        expect(firstResponse.ok()).toBeTruthy();
        const firstBody = await firstResponse.json();
        const initialXP = firstBody.newXp;
        console.log('First submission XP:', initialXP);

        // Second API submission (duplicate)
        const secondResponse = await page.request.post(`http://localhost:8080/api/progress/${lessonId}/submit`);

        // Should either return error OR return same XP (idempotent)
        if (secondResponse.ok()) {
            const secondBody = await secondResponse.json();
            expect(secondBody.newXp).toBe(initialXP); // XP should not change
            console.log('✅ API is idempotent - XP unchanged on duplicate submission');
        } else {
            expect(secondResponse.status()).toBeGreaterThanOrEqual(400);
            const errorBody = await secondResponse.json();
            expect(errorBody.message || errorBody.error || '').toMatch(/already|claimed|duplicate/i);
            console.log('✅ API correctly rejects duplicate submission');
        }
    });
});
