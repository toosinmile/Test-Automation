const BasePage = require('./BasePage');

class FileUploadPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      uploadIframe: 'iframe',
      fileInput: 'input[type="file"]',
      dropArea: '#drop-area',
      uploadedFilesList: '#uploaded-files',
      browseButton: 'label[for="fileElem"]',
    };
  }

  visit() {
    super.visit('/upload');
  }

  getIframeBody() {
    return cy.get(this.selectors.uploadIframe)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap);
  }

  uploadFileViaInput(fileName) {
    this.getIframeBody().find(this.selectors.fileInput, { timeout: 10000 }).selectFile(
      `cypress/fixtures/${fileName}`,
      { force: true }
    );
  }

  getUploadedFilesSection() {
    return this.getIframeBody().find(this.selectors.uploadedFilesList);
  }

  getDropArea() {
    return this.getIframeBody().find(this.selectors.dropArea);
  }

  getBrowseButton() {
    return this.getIframeBody().find(this.selectors.browseButton);
  }

  getIframeElement() {
    return cy.get(this.selectors.uploadIframe);
  }
}

module.exports = FileUploadPage;
