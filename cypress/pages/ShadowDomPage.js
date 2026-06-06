const BasePage = require('./BasePage');

class ShadowDomPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      guidGenerator: 'guid-generator',
      generateButton: '#buttonGenerate',
      copyButton: '#buttonCopy',
      editField: '#editField',
    };
  }

  visit() {
    super.visit('/shadowdom');
  }

  clickGenerateButton() {
    cy.get(this.selectors.guidGenerator)
      .shadow()
      .find(this.selectors.generateButton)
      .click();
  }

  clickCopyButton() {
    cy.get(this.selectors.guidGenerator)
      .shadow()
      .find(this.selectors.copyButton)
      .click();
  }

  getGuidInputValue() {
    return cy.get(this.selectors.guidGenerator)
      .shadow()
      .find(this.selectors.editField)
      .invoke('val');
  }

  getGuidInputElement() {
    return cy.get(this.selectors.guidGenerator)
      .shadow()
      .find(this.selectors.editField);
  }

  getGenerateButton() {
    return cy.get(this.selectors.guidGenerator)
      .shadow()
      .find(this.selectors.generateButton);
  }
}

module.exports = ShadowDomPage;
