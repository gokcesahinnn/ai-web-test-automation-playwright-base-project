const { expect } = require('chai');
const config = require('../../config/config');

class LoginPage {
    constructor(page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto(`${config.baseUrl}/login`);
    }

    async enterEmail(email) {
        await this.page.fill('input[data-qa="login-email"]', email);
    }

    async enterPassword(password) {
        await this.page.fill('input[data-qa="login-password"]', password);
    }

    async clickLogin() {
        await this.page.click('button[data-qa="login-button"]');
    }

    async verifyWelcomeMessage() {
        await this.page.waitForSelector('a:has-text("Logged in as")');
    }

    async logout() {
        await this.page.click('a[href="/logout"]');
    }
}

module.exports = LoginPage;