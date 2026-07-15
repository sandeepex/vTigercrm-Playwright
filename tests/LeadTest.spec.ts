import { test } from '../fixtures/authFixture';
import leadsData from '../test-data/leadData.json';

test.describe('Vtiger CRM Lead Tests', () => {

    test('Create Lead @smoke @regression', async ({ dashboardPage, leadPage }) => {

        await dashboardPage.navigateToLeadsPage();

        await leadPage.clickOnCreateLeadsButton();

        await leadPage.createLead(
            leadsData.lead.firstName,
            leadsData.lead.lastName,
            leadsData.lead.company
        );

        await leadPage.verifyLeadCreated(leadsData.lead.lastName);

    });

});