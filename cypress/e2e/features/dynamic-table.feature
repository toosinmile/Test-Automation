Feature: Dynamic Table
  As a tester
  I want to verify data in a dynamically generated table
  So that I can ensure the table values match the reference label regardless of column order

  Background:
    Given I navigate to the Dynamic Table page

  Scenario: Page loads with the task manager table
    Then the dynamic table should be visible
    And the CPU warning label should be visible

  Scenario: Chrome CPU value in table matches the warning label
    When I read the CPU value for Chrome from the table
    And I read the Chrome CPU value from the warning label
    Then the table CPU value should match the label CPU value

  Scenario: Table contains expected column headers
    Then the table should contain the column header "Name"
    And the table should contain the column header "CPU"
    And the table should contain the column header "Memory"

  Scenario: Table refreshes with new values on page reload
    When I record the current Chrome CPU value from the warning label
    And I reload the page
    Then the new Chrome CPU value may differ from the previous value
