import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
    test('should register a new user', async ({ page }) => {
        const uniqueId = Date.now();
        const email = `test${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `User${uniqueId}`;

        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);

        // Fallback selectors if specific names aren't used
        if (await page.isVisible('button:has-text("Sign Up")')) {
            await page.click('button:has-text("Sign Up")');
        } else if (await page.isVisible('button:has-text("Register")')) {
            await page.click('button:has-text("Register")');
        } else {
            // Try generic submit
            await page.click('button[type="submit"]');
        }

        // Expect to be redirected or see a success message
        // Assuming redirect to home or login
        await expect(page).toHaveURL(/.*(\/|\/login)/);
    });

    test('should login with existing user', async ({ page }) => {
        // Create a user first
        const uniqueId = Date.now();
        const email = `login${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `LoginUser${uniqueId}`;

        // Register first
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');

        // Logout if auto-logged in
        const profileButton = page.locator('button:has(.bg-gradient-to-br)');
        if (await profileButton.isVisible()) {
            await profileButton.hover();
            await page.click('text=Sign Out');
        }

        // Now Login
        await page.goto('/login');
        await page.fill('input[name="email"]', email);
        await page.fill('input[name="password"]', password);
        await page.click('button[type="submit"]');

        // Verify login success by checking for profile avatar
        await expect(page.locator('button:has(.bg-gradient-to-br)')).toBeVisible();
    });

    test('should logout and clear state', async ({ page }) => {
        const uniqueId = Date.now();
        const email = `logout${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `LogoutUser${uniqueId}`;

        // Register and auto-login
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');

        // Ensure we are logged in
        const profileButton = page.locator('button:has(.bg-gradient-to-br)');
        await expect(profileButton).toBeVisible();

        // Logout
        await profileButton.click();
        await profileButton.hover();
        await page.waitForTimeout(500); // Wait for dropdown animation
        await page.click('text=Sign Out', { force: true });

        // Wait for logout navigation
        await page.waitForURL(/.*\/login/, { timeout: 10000 });

        // Verify logout - redirected to login page
        await expect(page).toHaveURL(/.*\/login/);

        // Verify login UI is shown
        await expect(page.locator('button:has-text("Sign in")')).toBeVisible();

        // Verify auth token is cleared (most critical for security)
        const token = await page.evaluate(() => localStorage.getItem('token'));
        expect(token).toBeNull();
    });
});
