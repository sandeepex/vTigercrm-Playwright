import { test as base, expect } from './baseFixture';
import { ENV } from '../config/env';

type AuthFixtures = {
    authenticated: void;
};

export const test = base.extend<AuthFixtures>({
    authenticated: [
        async ({ loginPage, dashboardPage }, use) => {
            await loginPage.open(ENV.BASE_URL);
            await loginPage.login(ENV.USERNAME, ENV.PASSWORD);
            await dashboardPage.verifyDashboardLoaded();

            await use();
        },
        { auto: true },
    ],
});

export { expect };