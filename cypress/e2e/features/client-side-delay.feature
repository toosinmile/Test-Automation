Feature: Client Side Delay
  As a tester
  I want to interact with elements that appear after a client-side delay
  So that I can verify proper handling of asynchronous UI rendering

  Background:
    Given I navigate to the Client Side Delay page

  Scenario: Page loads with the trigger button visible
    Then the trigger button should be visible
    And the content area should be empty

  Scenario: Content appears after triggering client-side logic
    When I click the trigger button
    Then a spinner should appear
    And after the delay I should see a label in the content area

  Scenario: Trigger button is disabled while processing
    When I click the trigger button
    Then the trigger button should be disabled during processing

  Scenario: Content label is clickable after it appears
    When I click the trigger button
    And I wait for the content to load
    Then the content label should be visible and clickable
