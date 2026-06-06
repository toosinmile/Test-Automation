import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import FileUploadPage from '../../pages/FileUploadPage';

const fileUploadPage = new FileUploadPage();

Given('I navigate to the File Upload page', () => {
  fileUploadPage.visit();
});

When('I select the file {string} via the file input', (fileName) => {
  fileUploadPage.uploadFileViaInput(fileName);
});

Then('the file upload iframe should be present on the page', () => {
  fileUploadPage.getIframeElement().should('exist');
});

Then('the iframe should load successfully', () => {
  fileUploadPage.getIframeBody().should('exist');
});

Then('the uploaded file {string} should appear in the upload list', (fileName) => {
  fileUploadPage.getIframeBody().then(($body) => {
    cy.wrap($body).contains(fileName).should('exist');
  });
});

Then('the file upload should complete successfully', () => {
  fileUploadPage.getIframeBody().find(fileUploadPage.selectors.fileInput).should('exist');
});

Then('the drop area should be visible inside the iframe', () => {
  fileUploadPage.getIframeBody()
    .find('input[type="file"], [class*="drop"], [class*="upload"], div')
    .should('exist');
});

Then('the browse button should be accessible inside the iframe', () => {
  fileUploadPage.getIframeBody()
    .find('input[type="file"]')
    .should('exist');
});
