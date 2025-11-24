import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',

    /* Configure global timeout */
    timeout: 90000, // Increased from 30s to 90s to handle slow backend responses

    use: {
        baseURL: 'http://localhost:3000',
        trace: 'on-first-retry',
        launchOptions: {
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-seccomp-filter-sandbox',
                '--disable-gpu-sandbox',
            ],
        },
        chromiumSandbox: false,
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
