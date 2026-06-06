Feature: JavaScript Alerts
  As a tester
  I want to handle browser alert, confirm, and prompt dialogs
  So that I can verify that JavaScript dialog interactions work correctly

  Background:
    Given I navigate to the Alerts page

  Scenario: Page loads with all three alert buttons visible
    Then the Alert button should be visible
    And the Confirm button should be visible
    And the Prompt button should be visible

  Scenario: Clicking Alert button triggers a browser alert
    When I click the Alert button
    Then a browser alert dialog should be triggered

  Scenario: Accepting a Confirm dialog
    When I accept the Confirm dialog
    Then the confirm action should be accepted

  Scenario: Dismissing a Confirm dialog
    When I dismiss the Confirm dialog
    Then the confirm action should be dismissed

  Scenario: Responding to a Prompt dialog
    When I respond to the Prompt dialog with "Cypress Test"
    Then the prompt response should be "Cypress Test"
