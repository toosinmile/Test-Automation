Feature: File Upload
  As a user
  I want to upload files using the file upload interface
  So that I can verify that file upload functionality works correctly

  Background:
    Given I navigate to the File Upload page

  Scenario: Page loads with the file upload iframe
    Then the file upload iframe should be present on the page
    And the iframe should load successfully

  Scenario: Upload a file using the Browse button
    When I select the file "sample-upload.txt" via the file input
    Then the uploaded file "sample-upload.txt" should appear in the upload list

  Scenario: Upload multiple file types
    When I select the file "sample-upload.txt" via the file input
    Then the file upload should complete successfully

  Scenario: Upload area is accessible inside the iframe
    Then the drop area should be visible inside the iframe
    And the browse button should be accessible inside the iframe
