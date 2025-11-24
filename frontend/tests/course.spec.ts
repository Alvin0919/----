import { test, expect } from '@playwright/test';

test.describe('Course Flow', () => {
    let email: string;
    let password = 'password123';

    test.beforeEach(async ({ page }) => {
        // Register a new user for each test to ensure clean state
        const uniqueId = Date.now();
        email = `course${uniqueId}@example.com`;
        const nickname = `CourseUser${uniqueId}`;

        await page.goto('/register');
        await page.waitForLoadState('networkidle');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');

        // Wait for login/redirect
        await page.waitForURL('**/courses');

        // Debug console logs
        page.on('console', msg => console.log(`Browser Console: ${msg.text()}`));
    });

    test('should browse courses', async ({ page }) => {
        await page.goto('/courses');
        // Check if at least one course is visible
        // Using .grid > a as Link renders as a tag
        await expect(page.locator('.grid > a').first()).toBeVisible();
    });

    test('should purchase a course', async ({ page }) => {
        await page.goto('/courses');

        // Click on the first course
        await page.click('.grid > a:first-child');

        // Verify course detail page
        await expect(page.locator('main h1')).toBeVisible();

        // Click Buy Now
        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();

        // Click "前往付款" (Go to Payment)
        await page.click('button:has-text("前往付款")');

        // Should redirect to payment page
        await expect(page).toHaveURL(/.*\/orders\/.*\/pay/);

        // Wait for hydration/interactivity
        await page.waitForTimeout(1000);

        // Complete payment "確認付款"
        await page.click('button:has-text("確認付款")');

        // Wait for success page
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);

        // Wait for success page content with longer timeout
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible({ timeout: 10000 });

        // Verify success and return to course
        await page.click('a:has-text("開始課程")');
    });

    test('should access course after purchase', async ({ page }) => {
        await page.goto('/courses');
        await page.click('.grid > a:first-child');

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);

        // Click Start Learning on success page
        await expect(page.locator('h1:has-text("付款成功")')).toBeVisible({ timeout: 10000 });
        await page.click('a:has-text("開始課程")');

        // Verify we are back on course page
        await expect(page).toHaveURL(/.*\/courses\/\d+/);

        // Click "Start" on the first lesson to go to learning page
        await page.click('text=Start');

        // Verify learning page
        await expect(page).toHaveURL(/.*\/learn/);
        await expect(page.locator('video, iframe')).toBeVisible();
    });
});
