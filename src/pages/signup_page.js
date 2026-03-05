const { expect } = require('chai');
const config = require('../../config/config');

class SignupPage {
    constructor(page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto(`${config.baseUrl}/login`);
    }

    async enterUsername(username) {
        await this.page.fill('input[data-qa="signup-name"]', username);
        this.signupUsername = username; // Store for further use
    }

    async enterEmail(email) {
        await this.page.fill('input[data-qa="signup-email"]', email);
        this.signupEmail = email; // Store for later login
    }

    async enterPassword(password) {
        await this.page.fill('input[data-qa="password"]', password);
        this.signupPassword = password; // Store for later login
    }

    async submitForm() {
        await this.page.click('button[data-qa="signup-button"]');
    }

    async verifyConfirmation() {
        await this.page.waitForSelector('h2:has-text("ACCOUNT CREATED!")');
    }
}

module.exports = SignupPage;