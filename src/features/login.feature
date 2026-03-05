Feature: User Login

  @login @generated
  Scenario: User signs up with valid credentials then logs in
    Given the user navigates to the sign-up page
    When the user enters a valid username
    And the user enters a valid email address
    And the user submits the sign-up form
    And the user enters a valid password
    Then the user should see a confirmation message
    And the user logs out
    Given the user is on the login page
    When the user enters valid username and password
    And the user clicks the login button
    Then the user should see a welcome message