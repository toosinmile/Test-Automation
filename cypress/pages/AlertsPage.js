const BasePage = require('./BasePage');

class AlertsPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      alertButton: '#alertButton',
      confirmButton: '#confirmButton',
      promptButton: '#promptButton',
    };
  }

  visit() {
    super.visit('/alerts');
  }

  acceptAlert() {
    cy.on('window:alert', (text) => {
      expect(text).to.include('Today is');
    });
    cy.get(this.selectors.alertButton).click();
  }

  acceptConfirm() {
    cy.on('window:confirm', () => true);
    cy.get(this.selectors.confirmButton).click();
  }

  dismissConfirm() {
    cy.on('window:confirm', () => false);
    cy.get(this.selectors.confirmButton).click();
  }

  respondToPrompt(response) {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(response);
    });
    cy.get(this.selectors.promptButton).click();
  }

  getAlertButton() {
    return cy.get(this.selectors.alertButton);
  }

  getConfirmButton() {
    return cy.get(this.selectors.confirmButton);
  }

  getPromptButton() {
    return cy.get(this.selectors.promptButton);
  }
}

module.exports = AlertsPage;
