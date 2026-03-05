module.exports = {
    featurePrompt: (requirement) => `
Generate files for a Playwright + Cucumber (JavaScript, CommonJS) project using Page Object Model.

OUTPUT FORMAT RULES (MUST FOLLOW):
- Output MUST be exactly 6 fenced code blocks total.
- Each fenced code block MUST be "plaintext" (so the model doesn't try to be clever).
- INSIDE each fenced block, the first non-empty line MUST be:
  FILE: <relative/path>
- After that line, output the full file content.

FILES TO GENERATE (FIXED NAMES, NO TIMESTAMP):
  1) src/features/signup.feature
  2) src/features/login.feature
  3) src/pages/signup_page.js
  4) src/pages/login_page.js
  5) src/steps/signup_steps.js
  6) src/steps/login_steps.js

ARCHITECTURE REQUIREMENTS (MUST FOLLOW):
1) Reusability: DO NOT keep selectors inside step files.
   - All selectors and page actions MUST be defined in "pages" files (Page Objects).
   - Step files MUST only call page methods (no raw selectors in steps).
2) Every step must have a page layer:
   - Each step definition MUST map to a method on an appropriate Page Object (signup_page or login_page).
3) Naming must follow the scenario’s MAIN FEATURE / PAGE:
   - Login related scenarios belong to login_page.js
   - Signup related scenarios belong to signup_page.js

SCENARIO TAGGING (MUST FOLLOW):
- Add tags right above each Scenario.
- For signup.feature scenario, add at least: @signup @generated
- For login.feature scenario, add at least: @login @generated

PROJECT CONVENTIONS:
- Step definitions must use:
  const { Given, When, Then } = require('@cucumber/cucumber');
- Use config only inside Page Objects (recommended) or where needed:
  const config = require('../../config/config');
- Use this.page (assume hooks initialize it). Do NOT launch browser in steps.
- Use chai expect:
  const { expect } = require('chai');

IMPLEMENTATION DETAILS (AutomationExercise):
- baseUrl from config.
- Signup starts from \`\${config.baseUrl}/login\` (New User Signup section).
- Prefer stable selectors (data-qa) in Page Objects.

Signup selectors:
- input[data-qa="signup-name"]
- input[data-qa="signup-email"]
- button[data-qa="signup-button"]

Account creation page (/signup) selectors (fill required):
- input[data-qa="password"], #days, #months, #years
- input[data-qa="first_name"], input[data-qa="last_name"], input[data-qa="company"]
- input[data-qa="address"], input[data-qa="address2"]
- select[data-qa="country"], input[data-qa="state"], input[data-qa="city"], input[data-qa="zipcode"], input[data-qa="mobile_number"]
- button[data-qa="create-account"]
- Confirmation: h2:has-text("ACCOUNT CREATED!")

Logout:
- a[href="/logout"]
- (if present) continue: a[data-qa="continue-button"], button[data-qa="continue-button"]

Login selectors:
- input[data-qa="login-email"], input[data-qa="login-password"], button[data-qa="login-button"]
- Welcome: a:has-text("Logged in as")

DATA SHARING (World):
- Signup flow MUST store on World:
  this.signupEmail, this.signupPassword
- Login flow MUST read those values and throw a helpful error if missing.

REQUIRED FEATURES:
A) src/features/signup.feature must contain EXACT steps (wording unchanged):
Feature: User Sign Up

  Scenario: User signs up with valid credentials
    Given the user navigates to the sign-up page
    When the user enters a valid username
    And the user enters a valid email address
    And the user enters a valid password
    And the user submits the sign-up form
    Then the user should see a confirmation message

B) src/features/login.feature must be "signup then logout then login" and include tags:
Feature: User Login

  Scenario: User signs up with valid credentials then logs in
    Given the user navigates to the sign-up page
    When the user enters a valid username
    And the user enters a valid email address
    And the user enters a valid password
    And the user submits the sign-up form
    Then the user should see a confirmation message
    And the user logs out
    Given the user is on the login page
    When the user enters valid username and password
    And the user clicks the login button
    Then the user should see a welcome message

Requirement (context only, do not echo it back):
${requirement}

Now output the 6 files.
`
}