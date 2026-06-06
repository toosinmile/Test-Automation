Feature: Shadow DOM GUID Generator
  As a tester
  I want to interact with elements inside a Shadow DOM component
  So that I can verify that shadow DOM encapsulation does not prevent automation

  Background:
    Given I navigate to the Shadow DOM page

  Scenario: Page loads with the GUID generator component
    Then the GUID generator component should be present
    And the generate button should be visible inside the shadow DOM
    And the copy button should be visible inside the shadow DOM

  Scenario: Generating a GUID populates the input field
    When I click the generate button inside the shadow DOM
    Then the GUID input field should not be empty
    And the GUID input field should contain a valid GUID format

  Scenario: Generating a new GUID changes the previous value
    When I click the generate button inside the shadow DOM
    And I capture the current GUID value
    And I click the generate button inside the shadow DOM again
    Then the new GUID should be different from the captured GUID

  Scenario: Copy button copies the GUID to clipboard
    Given a GUID has been generated
    When I click the copy button inside the shadow DOM
    Then the clipboard should contain the same value as the GUID input field
