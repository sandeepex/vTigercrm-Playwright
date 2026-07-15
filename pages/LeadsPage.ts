import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeadsPage extends BasePage {

readonly createLeadButton :Locator;
readonly firstNameInput: Locator;
readonly lastNameInput: Locator 
readonly companyInput: Locator;
readonly saveButton: Locator;

readonly leadInfo: Locator;

    constructor(page: Page) {
        super(page);
        this.createLeadButton = page.locator("//img[@title='Create Lead...']");
//--Create Leads
        this.firstNameInput = page.locator('input[name="firstname"]');
        this.lastNameInput = page.locator('input[name="lastname"]');
        this.companyInput = page.locator('input[name="company"]');
        this.saveButton = page.locator("//input[contains(@class,'crmbutton small save')]");




        
        this.leadInfo = page.locator("//span[@class='dvHeaderText']");

    }

    async clickOnCreateLeadsButton() {
        await this.createLeadButton.click();
       
    }

    async createLead(firstName: string, lastName: string, company: string) {
       await this.fill(this.firstNameInput, firstName, 'First Name Input');
       await this.fill(this.lastNameInput, lastName, 'Last Name Input');
       await this.fill(this.companyInput, company, 'Company Input');
       await this.click(this.saveButton, 'Save Button');
    }

    async verifyLeadCreated(name: string) {
        await expect(this.leadInfo).toContainText(name);
    }
}