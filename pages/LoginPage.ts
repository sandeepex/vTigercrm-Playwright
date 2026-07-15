import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { DashboardPage } from './DashboardPage';

export class LoginPage extends BasePage {
    private readonly userNameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly errorMsg: Locator;

    constructor(page: Page) {
        super(page);
        this.userNameInput = page.locator('//input[@name="user_name"]');
        this.passwordInput = page.locator('//input[@name="user_password"]');
        this.loginButton = page.locator('//input[@id="submitButton"]');
        this.errorMsg = page.locator('//div[@class="errorMessage"]');
    }

    async open(url: string): Promise<void> {
        await this.goto(url);
    }

    async login(user: string, pass: string): Promise<DashboardPage>  {
        await this.fill(this.userNameInput, user, 'User Name Field');
        await this.fill(this.passwordInput, pass, 'Password Field');
        await this.click(this.loginButton, 'Login Button');

        return new DashboardPage(this.page);

    }

    // --- Verification Methods  ---
    async verifyUrl(expectedUrlPart: string): Promise<void> {
        await expect(this.page).toHaveURL(new RegExp(expectedUrlPart));
    }

    async verifyErrorVisible(): Promise<void> {
        await expect(this.errorMsg).toBeVisible();
    }

    async verifyLoginPageLoaded(): Promise<void> {
        await expect(this.userNameInput).toBeVisible();
    }
}