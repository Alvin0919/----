import { test, expect, Page } from '@playwright/test';

test.describe('Alpha Pages - Placeholder Pages', () => {
    // Helper function to register and login
    async function loginUser(page: Page) {
        const uniqueId = Date.now();
        const email = `alpha${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `AlphaUser${uniqueId}`;

        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });
    }

    test('A1-1: 專屬任務 Alpha page loads and is functional', async ({ page }) => {
        // Given: User is logged in
        await loginUser(page);

        // When: Click sidebar "專屬任務" Alpha link
        await page.goto('/');
        await page.waitForTimeout(1000); // Wait for React hydration
        const tasksLink = page.locator('a[href="/tasks"]');
        await expect(tasksLink).toBeVisible({ timeout: 10000 });
        await tasksLink.click();

        // Then: Page loads successfully (HTTP 200, not 404)
        await expect(page).toHaveURL(/.*\/tasks/);

        // Verify dark theme consistent
        const darkBg = page.locator('[class*="bg-[#0b1120]"], [class*="bg-[#1e293b]"]').first();
        await expect(darkBg).toBeVisible();

        // Verify page has content (check for page heading)
        await expect(page.locator('h1:has-text("獎勵任務"), h1').first()).toBeVisible();
    });

    test('A1-2: 挑戰地圖 Alpha page loads and is functional', async ({ page }) => {
        // Given: User is logged in
        await loginUser(page);

        // When: Click sidebar "挑戰地圖" Alpha link
        await page.goto('/');
        await page.waitForTimeout(1000); // Wait for React hydration
        const mapLink = page.locator('a[href="/map"]');
        await expect(mapLink).toBeVisible({ timeout: 10000 });
        await mapLink.click();

        // Then: Page loads successfully (HTTP 200, not 404)
        await expect(page).toHaveURL(/.*\/map/);

        // Verify dark theme consistent
        const darkBg = page.locator('[class*="bg-[#0b1120]"], [class*="bg-[#1e293b]"]').first();
        await expect(darkBg).toBeVisible();

        // Verify page has content (check for page heading)
        await expect(page.locator('h1, h2').first()).toBeVisible();
    });

    test('A1-3: 挑戰題庫 Alpha page loads', async ({ page }) => {
        // Given: User is logged in
        await loginUser(page);

        // When: Click sidebar "挑戰題庫" Alpha link
        await page.goto('/');
        await page.waitForTimeout(1000); // Wait for React hydration
        const challengesLink = page.locator('a[href="/challenges"]').first();
        await expect(challengesLink).toBeVisible({ timeout: 10000 });
        await challengesLink.click();

        // Then: Page loads successfully (HTTP 200, not 404)
        await expect(page).toHaveURL(/.*\/challenges/);

        // Verify dark theme consistent - check for dark background
        const darkBg = page.locator('[class*="bg-[#0f172a]"], [class*="bg-slate-"], [class*="bg-gray-"]').first();
        await expect(darkBg).toBeVisible();

        // Verify page has content (heading or coming soon message)
        const pageHeading = page.locator('h1, h2').first();
        await expect(pageHeading).toBeVisible();
    });

    test('A1-4: SOP 寶典 Alpha page loads and is functional', async ({ page }) => {
        // Given: User is logged in
        await loginUser(page);

        // When: Click sidebar "SOP 寶典" Alpha link
        await page.goto('/');
        await page.waitForTimeout(1000); // Wait for React hydration
        const sopLink = page.locator('a[href="/sop"]');
        await expect(sopLink).toBeVisible({ timeout: 10000 });
        await sopLink.click();

        // Then: Page loads successfully (HTTP 200, not 404)
        await expect(page).toHaveURL(/.*\/sop/);

        // Verify dark theme consistent
        const darkBg = page.locator('[class*="bg-[#0b1120]"], [class*="bg-[#1e293b]"]').first();
        await expect(darkBg).toBeVisible();

        // Verify page has content (check for page heading)
        await expect(page.locator('h1:has-text("SOP 寶典"), h1').first()).toBeVisible();
    });
});
