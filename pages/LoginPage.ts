import { Page, Locator } from '@playwright/test';
export class LoginPage {
    readonly page: Page;
    readonly loginHeading: Locator;
    readonly usernameText: Locator;
    readonly passwordText: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordText: Locator;
    readonly companyWebsiteLink: Locator;
    readonly requiredErrorText: Locator;
    readonly linkedInLink: Locator;
    readonly facebookLink: Locator;
    readonly twitterLink: Locator;
    readonly youtubeLink: Locator;
    readonly invalidCredentialsText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginHeading = page.getByRole('heading', {name: 'Login'});
        this.usernameText = page.getByText('Username : Admin');
        this.passwordText = page.getByText('Password : admin123');
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name:'Login'});
        this.forgotPasswordText = page.getByText('Forgot your password?');
        this.companyWebsiteLink = page.getByRole('link', {name: 'OrangeHRM, Inc'});
        this.requiredErrorText = page.getByText('Required');
        this.linkedInLink = page.locator('a[href="https://www.linkedin.com/company/orangehrm/mycompany/"]');
        this.facebookLink = page.locator('a[href="https://www.facebook.com/OrangeHRM/"]');
        this.twitterLink = page.locator('a[href="https://twitter.com/orangehrm?lang=en"]');
        this.youtubeLink = page.locator('a[href="https://www.youtube.com/c/OrangeHRMInc"]');
        this.invalidCredentialsText = page.getByText('Invalid credentials');
    }   

    async navigate(): Promise<void> {
        await this.page.goto(this.getBaseUrl());
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    getUsername(): string {
        return this.getEnvVariable('APP_USERNAME');
    }

    getPassword(): string {
        return this.getEnvVariable('APP_PASSWORD');
    }

    getUsernameWrongCasing(): string {
        return this.getEnvVariable('APP_USERNAME_WRONG_CASING');
    }

    getPasswordWrongCasing(): string {
        return this.getEnvVariable('APP_PASSWORD_WRONG_CASING');
    }

    getBaseUrl(): string {
        return this.getEnvVariable('BASE_URL');
    }

    private getEnvVariable(name: string): string {
        const value = process.env[name];

        if (!value) {
            throw new Error (`Missing environmental variable ${name}`);
        }

        return value;
    }
}