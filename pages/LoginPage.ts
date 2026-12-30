import { Page, Locator } from '@playwright/test';
import {BasePage } from './BasePage';
export class LoginPage extends BasePage {
    readonly loginHeading: Locator;
    readonly usernameText: Locator;
    readonly passwordText: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordText: Locator;
    readonly companyWebsiteLink: Locator;
    readonly linkedInLink: Locator;
    readonly facebookLink: Locator;
    readonly twitterLink: Locator;
    readonly youtubeLink: Locator;

    constructor(page: Page) {
        super(page);
        this.loginHeading = page.getByRole('heading', {name: 'Login'});
        this.usernameText = page.getByText('Username : Admin');
        this.passwordText = page.getByText('Password : admin123');
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name:'Login'});
        this.forgotPasswordText = page.getByText('Forgot your password?');
        this.companyWebsiteLink = page.getByRole('link', {name: 'OrangeHRM, Inc'});
        this.linkedInLink = page.locator('a[href="https://www.linkedin.com/company/orangehrm/mycompany/"]');
        this.facebookLink = page.locator('a[href="https://www.facebook.com/OrangeHRM/"]');
        this.twitterLink = page.locator('a[href="https://twitter.com/orangehrm?lang=en"]');
        this.youtubeLink = page.locator('a[href="https://www.youtube.com/c/OrangeHRMInc"]');
    }   

    async navigate(): Promise<void> {
        await this.page.goto(this.getBaseUrl());
        await this.waitForLoad();
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}