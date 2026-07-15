import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

    readonly homeIcon: Locator;
    readonly leadsLink: Locator;
    readonly logoutIcon: Locator;
    readonly signOut: Locator;

    constructor(page: Page) {

        super(page);

        this.homeIcon = page.locator("//img[@src='themes/softed/images/Home.PNG']");
        this.logoutIcon= page.locator("//img[@src='themes/softed/images/user.PNG']")
        this.signOut = page.locator("//a[normalize-space()='Sign Out']")

        //-Leads
         this.leadsLink = page.locator("//a[@href='index.php?module=Leads&action=index']");

    }

    async verifyDashboardLoaded() { 
        await expect(this.page).toHaveURL(/module=Home/);
        await expect(this.homeIcon).toBeVisible();
    }

    async logout() {
        this.hover(this.logoutIcon, "Logout Icon");
        this.click(this.signOut, "Sign Out Link");
    }
    
    /**
     * Navigate to Leads Page
     */
    async navigateToLeadsPage() {
        await this.click(this.leadsLink, "Leads Link");
        await expect(this.page).toHaveURL(/module=Leads/);
    }

}