import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LeadsPage } from '../pages/LeadsPage';

// Page Objects Type
type Pages = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    leadPage: LeadsPage;
};

// Extend Playwright Test
export const test = base.extend<Pages>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },

     leadPage: async ({ page }, use) => {
        await use(new LeadsPage(page));
    },

});

// Export expect
export { expect };