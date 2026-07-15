import { defineConfig } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({
    //============== Test Directory ==============//
    testDir: './tests',
    testMatch: '**/*.spec.ts',

    //============== Global Timeouts ==============//
    timeout: 60 * 1000,

    expect: {
        timeout: ENV.EXPECT_TIMEOUT,
    },

    //============== Execution Settings ==============//
    workers:  1 ,
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    

    //============== Output Directory ==============//
    outputDir: 'reports/test-results',

    //============== Reporters ==============//
    reporter: [
        ['list'],
        ['html', { outputFolder: 'reports/html-report', open: 'never' }],
        ['allure-playwright', { outputFolder: 'reports/allure-results' }],
    ],

    //============== Global Test Configuration ==============//
    use: {
        // Base URL
        baseURL: ENV.BASE_URL,

        // Browser Settings
        headless: ENV.HEADLESS,

        // Browser maximize ke liye
        viewport: null,
        launchOptions: {
            args: ['--start-maximized'],
        },

        // Timeouts
        actionTimeout: ENV.ACTION_TIMEOUT,
        navigationTimeout: ENV.NAVIGATION_TIMEOUT,

        // Artifacts
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',

        // Ignore HTTPS Certificate Errors
        ignoreHTTPSErrors: true,
    },

    //============== Browser Projects ==============//
    projects: [
        {
            name: 'Browser',
            use: {
                browserName: ENV.BROWSER as 'chromium' | 'firefox' | 'webkit',
            },
        },
    ],
});