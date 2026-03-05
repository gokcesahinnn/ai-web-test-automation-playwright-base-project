const { Given, When, Then } = require('@cucumber/cucumber');
const SignupPage = require('../pages/signup_page');
const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
    constructor() {
        this.signupEmail = '';
        this.signupPassword = '';
    }
}

setWorldConstructor(CustomWorld);

Given('the user navigates to the sign-up page', async function () {
    this.page = new SignupPage(this.page);
    await this.page.navigate();
});

When('the user enters a valid username', async function () {
    await this.page.enterUsername('testuser');
});

When('the user enters a valid email address', async function () {
    this.signupEmail = 'test88887778878@example.com';
    await this.page.enterEmail(this.signupEmail);
});

When('the user enters a valid password', async function () {
    this.signupPassword = 'P@ssw0rd';
    await this.page.enterPassword(this.signupPassword);
});

When('the user submits the sign-up form', async function () {
    await this.page.submitForm();
});

Then('the user should see a confirmation message', async function () {
    await this.page.verifyConfirmation();
});