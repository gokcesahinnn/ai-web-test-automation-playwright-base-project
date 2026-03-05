Feature: User Sign Up

  @signup @generated
  Scenario: User signs up with valid credentials
    Given the user navigates to the sign-up page
    When the user enters a valid username
    And the user enters a valid email address
    And the user enters a valid password
    And the user submits the sign-up form
    Then the user should see a confirmation message