import { test, expect } from '@playwright/test';

test.describe('All Units - Read-only Index Page', () => {
    // SKIPPED: Blocked by backend inconsistency in /api/courses/my-courses
    //
    // 目前行為：
    // - /api/courses/{id} 使用 existsByUserIdAndCourseId(userId, courseId)，能正確判斷已購課程並顯示 "Start"。
    // - /api/courses/my-courses 使用 findByUserId(userId)，對同一個 user 回傳 []。
    //
    // E2E 調查：
    // - 已在測試中加入 10 次輪詢、每次 500ms，總共 5 秒等待 /api/courses/my-courses。
    // - 期間所有回傳皆為 []，故判定不是單純 transaction delay，而是後端邏輯/資料不一致的 bug。
    //
    // 影響：
    // - 真實使用者在「所有單元」頁面也看不到已購買課程，但在課程詳情頁可看到 "Start"。
    //
    // TODO (Backend Owner):
    // - 檢查 OrderService.payOrder 與 UserCourseRepository.findByUserId(userId) 之間的邏輯與 transaction。
    // - 確認 UserCourse 記錄是否正確儲存到資料庫。
    // - 修正後，移除 test.skip 並重新啟用此測試。
    //
    // 詳細調查報告：all-units-investigation.md
    test('U1: "All Units" page loads with read-only progress index', async ({ page }) => {
        // Given: User is logged in with purchased courses
        const uniqueId = Date.now();
        const email = `units${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `UnitsUser${uniqueId}`;

        page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));

        // Register and login
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });

        // Purchase a course to have data
        await page.goto('/courses');
        const courseCard = page.locator('.grid > a').first();
        await courseCard.click();

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible({ timeout: 10000 });
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);

        // Wait for purchase to be processed and verify on course page
        await page.goto('/courses/1');
        // Wait for "Start" button to confirm purchase is recognized
        await expect(page.locator('a:has-text("Start")').first()).toBeVisible({ timeout: 20000 });

        // Poll my-courses API until the purchased course appears
        // This handles backend transaction commit timing issues
        const maxRetries = 10;
        let hasCourse = false;
        let coursesData: any[] = [];

        console.log('Polling my-courses API for purchased course...');
        for (let i = 0; i < maxRetries; i++) {
            const res = await page.request.get('http://localhost:8080/api/courses/my-courses', {
                headers: {
                    'Authorization': `Bearer ${await page.evaluate(() => localStorage.getItem('token'))}`
                }
            });

            if (res.ok()) {
                coursesData = await res.json();
                console.log(`Polling attempt ${i + 1}/${maxRetries}: Found ${coursesData.length} course(s)`);

                // Check if we have at least one course (we purchased courseId=1)
                if (coursesData.length > 0) {
                    hasCourse = true;
                    console.log('✅ Course found in my-courses:', coursesData[0].title);
                    break;
                }
            }

            await page.waitForTimeout(500); // Wait 500ms before next retry
        }

        if (!hasCourse) {
            console.error('❌ my-courses still empty after polling. Last response:', coursesData);
            throw new Error(`my-courses API returned empty array after ${maxRetries} polling attempts (${maxRetries * 0.5}s total)`);
        }

        // When: Navigate to "所有單元" page
        await page.goto('/units');

        // Then: Page loads successfully (not 404/500)
        await expect(page).toHaveURL(/.*\/units/);

        // Verify at least one unit name visible
        // Wait for the course list to load
        await page.waitForSelector('h1:has-text("所有單元索引")', { timeout: 15000 });

        // Explicitly expand the first course
        const courseHeader = page.locator('button').filter({ hasText: /個章節/ }).first();
        await expect(courseHeader).toBeVisible({ timeout: 10000 });
        // await courseHeader.click(); // Course is expanded by default, clicking collapses it

        // Wait for the course to be expanded and lessons to appear
        await page.waitForSelector('text=前往學習 →', { timeout: 15000 });

        // Verify status badges present (未開始/進行中/已完成)
        const statusBadge = page.locator('text=/未開始|進行中|已完成/').first();
        await expect(statusBadge).toBeVisible();

        // Verify page is read-only - no video player
        const videoPlayer = page.locator('video, iframe[src*="youtube"], iframe[src*="vimeo"]');
        await expect(videoPlayer).not.toBeVisible();

        // Verify page is read-only - no Claim XP buttons
        const claimButton = page.locator('button:has-text("Claim XP"), button:has-text("領取 XP")');
        await expect(claimButton).not.toBeVisible();
    });


    // SKIPPED: Same backend issue as U1
    //
    // 因為 /api/courses/my-courses 無法回傳任何課程資料，
    // All Units 頁面無單元可顯示，更無法驗證「前往學習」導頁行為。
    //
    // TODO (Backend Owner):
    // - 待 my-courses API 能正確回傳 UserCourse 列表後，再移除 skip 並驗證導航功能。
    test('U2: "前往學習" link navigates to learning page', async ({ page }) => {
        // Given: User is logged in with purchased courses
        const uniqueId = Date.now();
        const email = `unitslearn${uniqueId}@example.com`;
        const password = 'password123';
        const nickname = `UnitsLearnUser${uniqueId}`;

        // Register and login
        await page.goto('/register');
        await page.fill('input[type="email"]', email);
        await page.fill('input[type="password"]', password);
        await page.fill('input[name="nickname"]', nickname);
        await page.click('button[type="submit"]');
        await page.waitForURL('**/courses', { timeout: 60000 });

        // Purchase a course
        await page.goto('/courses');
        const courseCard = page.locator('.grid > a').first();
        await courseCard.click();

        const buyButton = page.locator('button:has-text("Buy Now")');
        await expect(buyButton).toBeVisible({ timeout: 10000 });
        await buyButton.click();
        await page.click('button:has-text("前往付款")');
        await page.waitForTimeout(1000);
        await page.click('button:has-text("確認付款")');
        await expect(page).toHaveURL(/.*\/orders\/.*\/success/);

        // Wait for purchase to be processed and verify on course page
        await page.goto('/courses/1');
        // Wait for "Start" button to confirm purchase is recognized
        await expect(page.locator('a:has-text("Start")').first()).toBeVisible({ timeout: 20000 });

        // Poll my-courses API until the purchased course appears
        // This handles backend transaction commit timing issues
        const maxRetries = 10;
        let hasCourse = false;
        let coursesData: any[] = [];

        console.log('Polling my-courses API for purchased course...');
        for (let i = 0; i < maxRetries; i++) {
            const res = await page.request.get('http://localhost:8080/api/courses/my-courses', {
                headers: {
                    'Authorization': `Bearer ${await page.evaluate(() => localStorage.getItem('token'))}`
                }
            });

            if (res.ok()) {
                coursesData = await res.json();
                console.log(`Polling attempt ${i + 1}/${maxRetries}: Found ${coursesData.length} course(s)`);

                // Check if we have at least one course (we purchased courseId=1)
                if (coursesData.length > 0) {
                    hasCourse = true;
                    console.log('✅ Course found in my-courses:', coursesData[0].title);
                    break;
                }
            }

            await page.waitForTimeout(500); // Wait 500ms before next retry
        }

        if (!hasCourse) {
            console.error('❌ my-courses still empty after polling. Last response:', coursesData);
            throw new Error(`my-courses API returned empty array after ${maxRetries} polling attempts (${maxRetries * 0.5}s total)`);
        }

        // Navigate to All Units page
        await page.goto('/units');
        await expect(page).toHaveURL(/.*\/units/);

        // When: Click "前往學習" link for a unit
        // Explicitly expand the first course
        const courseHeader = page.locator('button').filter({ hasText: /個章節/ }).first();
        await expect(courseHeader).toBeVisible({ timeout: 10000 });
        // await courseHeader.click(); // Course is expanded by default, clicking collapses it

        const goToLearnLink = page.locator('text=前往學習 →').first();
        await expect(goToLearnLink).toBeVisible({ timeout: 10000 });
        await goToLearnLink.click();

        // Then: Navigate to /courses/[id]/learn page
        await expect(page).toHaveURL(/.*\/courses\/\d+\/learn/);

        // Verify correct lesson opened (should have video or content)
        const contentArea = page.locator('video, iframe, .lesson-content').first();
        await expect(contentArea).toBeVisible({ timeout: 10000 });
    });
});
