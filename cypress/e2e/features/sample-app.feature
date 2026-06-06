Feature: Sample App Authentication
  As a user of the Sample Application
  I want to be able to log in and log out
  So that I can securely access and exit the application

  Background:
    Given I navigate to the Sample App page

  Scenario: Page loads with logged out state
    Then the login status should display "User logged out."
    And the login button should display "Log In"

  Scenario: Successful login with valid credentials
    When I enter the username "testuser"
    And I enter the password "pwd"
    And I click the login button
    Then the login status should display "Welcome, testuser!"
    And the login button should display "Log Out"

  Scenario: Failed login with invalid password
    When I enter the username "testuser"
    And I enter the password "wrongpassword"
    And I click the login button
    Then the login status should display "Invalid username/password"
    And the login button should display "Log In"

  Scenario: Successful logout after being logged in
    Given I am logged in as "testuser" with password "pwd"
    When I click the login button
    Then the login status should display "User logged out."
    And the login button should display "Log In"

  Scenario Outline: Login with various usernames
    When I enter the username "<username>"
    And I enter the password "pwd"
    And I click the login button
    Then the login status should display "Welcome, <username>!"

    Examples:
      | username  |
      | alice     |
      | bob       |
      | admin     |
