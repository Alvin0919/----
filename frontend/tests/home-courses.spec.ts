import { test, expect } from '@playwright/test';

test.describe('Home Page - Course Cards', () => {
    test('H1: Home page shows course cards and navigates to detail (not logged in)', async ({ page }) => {
        // Given: User is not logged in
        await page.goto('/');

        // Then: Page shows course cards with title & price
        // Wait for courses section to load
        await page.waitForTimeout(1000);

        // Look for course links - they should be in a section with course cards
        const courseCards = page.locator('section a[href^="/courses/"]');
        await expect(courseCards.first()).toBeVisible({ timeout: 10000 });

        // Verify at least one card has price
        await expect(page.locator('text=/NT\\$|\\$\\d+/').first()).toBeVisible();

        // When: Click "Spring Boot 實戰" card CTA
        const springBootCard = page.locator('section a[href^="/courses/"]:has-text("Spring Boot 實戰")').first();
        await springBootCard.click();

        // Then: Navigate to course detail page
        await expect(page).toHaveURL(/.*\/courses\/\d+/);
        await expect(page.locator('h1:has-text("Spring Boot 實戰")')).toBeVisible();
    });

    test('H2: Not logged in → buy button prompts login', async ({ page }) => {
        // Given: User is not logged in
        await page.goto('/');
        await page.waitForTimeout(2000); // Increased from 1000 to 2000

        // When: Navigate from home to course detail page
        const courseCard = page.locator('section a[href^="/courses/"]').first();
        await expect(courseCard).toBeVisible({ timeout: 10000 });
        await courseCard.click();
        await expect(page).toHaveURL(/.*\/courses\/\d+/, { timeout: 10000 }); // Added explicit timeout

        // When: Click "Buy Now" or similar purchase button
        const buyButton = page.locator('button:has-text("Buy Now"), a:has-text("Login to Purchase")').first();
        await expect(buyButton).toBeVisible({ timeout: 10000 });

        // Check if it's a login link or button
        const isLoginLink = await page.locator('a:has-text("Login to Purchase")').count() > 0;

        if (isLoginLink) {
            // Click login link
            await page.click('a:has-text("Login to Purchase")');

            // Then: Redirected to login page
            await expect(page).toHaveURL(/.*\/login/);
        } else {
            // It's a buy button - clicking should also redirect to login
            await buyButton.click();
            // May redirect to login or show login modal
            await expect(page).toHaveURL(/.*\/login|.*\/register/);
        }
    });

    test('H3-1: Logged in + not purchased → "Buy Now"', async ({ page }) => {
        // Given: User is logged in but hasn't purchased target course
        const uniqueId = Date.now();
        const email = `home${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `HomeUser${uniqueId}`;

        // Register and login
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });

        // When: Navigate from home to a course detail page (not purchased)
        await page.goto('/');
        await page.waitForTimeout(1000);
        const courseCard = page.locator('section a[href^="/courses/"]:has-text("Spring Boot 實戰")').first();
        await expect(courseCard).toBeVisible({ timeout: 10000 });
        await courseCard.scrollIntoViewIfNeeded();
        await courseCard.click();

        // Then: Detail page CTA shows "Buy Now"
        await expect(page.locator('button:has-text("Buy Now")')).toBeVisible();
    });

    test('H3-2: Logged in + purchased → "Start Learning"', async ({ page }) => {
        // Given: User is logged in and has purchased target course
        const uniqueId = Date.now();
        const email = `homepurchase${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `HomePurchUser${uniqueId}`;

        // Register and login
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });

        // Purchase course from courses page
        await page.goto('/courses');
        // Wait for courses to load in grid
        await page.waitForSelector('.grid a[href^="/courses/"]', { state: 'visible', timeout: 15000 });
        const springBootCard = page.locator('.grid a:has-text("Spring Boot 實戰")').first();
        await expect(springBootCard).toBeVisible({ timeout: 10000 });
        await springBootCard.scrollIntoViewIfNeeded();
        await springBootCard.click();

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible();
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);

        // When: Navigate from home to purchased course detail page
        await page.goto('/');
        await page.waitForTimeout(1000);
        const purchasedCourseCard = page.locator('section a[href^="/courses/"]:has-text("Spring Boot 實戰")').first();
        await expect(purchasedCourseCard).toBeVisible({ timeout: 10000 });
        await purchasedCourseCard.scrollIntoViewIfNeeded();
        await purchasedCourseCard.click();

        // Then: Detail page CTA shows "Start" or "繼續學習"
        // After purchase, the course detail page should show "Start" buttons for lessons
        await expect(page.locator('a:has-text("Start"), button:has-text("Start")').first()).toBeVisible();
    });
});
