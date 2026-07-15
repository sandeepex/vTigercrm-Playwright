import { ENV } from '../config/env';
import { test } from '../fixtures/baseFixture';
import { LoginData } from '../test-data/loginData';

test.describe('Vtiger CRM Login Tests', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open(ENV.BASE_URL);
    });

    test('Verify Login UI Elements @smoke', async ({ loginPage }) => {
        await loginPage.verifyLoginPageLoaded();
    });

    test('Successful Login @smoke @regression', async ({ loginPage, dashboardPage }) => {
        await loginPage.login(ENV.USERNAME, ENV.PASSWORD);
        await dashboardPage.verifyDashboardLoaded();
       await dashboardPage.logout();
    });

    // Best Pattern: Data-Driven for Negative Tests
    const invalidCredentials = [
        { desc: 'invalid password', user: ENV.USERNAME, pass: LoginData.invalidPassword },
        { desc: 'invalid username', user: LoginData.invalidUsername, pass: ENV.PASSWORD },
        { desc: 'blank credentials', user: '', pass: '' }
    ];

    for (const data of invalidCredentials) {
        test(`Negative Test: Should show error for ${data.desc} @regression`, async ({ loginPage }) => {
            await loginPage.login(data.user, data.pass);
            await loginPage.verifyErrorVisible();
        });
    }
});