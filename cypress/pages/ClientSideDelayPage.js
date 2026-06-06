const BasePage = require('./BasePage');

class ClientSideDelayPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      triggerButton: '#ajaxButton',
      spinner: '#spinner',
      contentDiv: '#content',
    };
  }

  visit() {
    super.visit('/clientdelay');
  }

  clickTriggerButton() {
    cy.get(this.selectors.triggerButton).click();
  }

  waitForContent(timeoutMs = 20000) {
    cy.get(`${this.selectors.contentDiv} p`, { timeout: timeoutMs })
      .should('be.visible');
  }

  getContentLabel() {
    return cy.get(`${this.selectors.contentDiv} p`, { timeout: 20000 });
  }

  getSpinner() {
    return cy.get(this.selectors.spinner);
  }

  getTriggerButton() {
    return cy.get(this.selectors.triggerButton);
  }
}

module.exports = ClientSideDelayPage;
