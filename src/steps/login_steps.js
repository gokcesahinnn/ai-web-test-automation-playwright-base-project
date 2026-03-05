const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/login_page');
const { expect } = require('chai');

Given('the user is on the login page', async function () {
    this.page = new LoginPage(this.page);
    await this.page.navigate();
});

When('the user enters valid username and password', async function () {
    if (!this.signupEmail || !this.signupPassword) {
        throw new Error('User email and password must be defined');
    }
    await this.page.enterEmail(this.signupEmail);
    await this.page.enterPassword(this.signupPassword);
});

When('the user clicks the login button', async function () {
    await this.page.clickLogin();
});

Then('the user should see a welcome message', async function () {
    await this.page.verifyWelcomeMessage();
});

Then('the user logs out', async function () {
    await this.page.logout();
});