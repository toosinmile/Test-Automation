const BasePage = require('./BasePage');

class SampleAppPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      usernameInput: 'input[name="UserName"]',
      passwordInput: 'input[name="Password"]',
      loginButton: '#login',
      statusLabel: '#loginstatus',
    };
  }

  visit() {
    super.visit('/sampleapp');
  }

  enterUsername(username) {
    cy.get(this.selectors.usernameInput, { timeout: 15000 }).clear().type(username);
  }

  enterPassword(password) {
    cy.get(this.selectors.passwordInput, { timeout: 15000 }).clear().type(password);
  }

  clickLoginButton() {
    cy.get(this.selectors.loginButton, { timeout: 15000 }).click();
  }

  getStatusText() {
    return cy.get(this.selectors.statusLabel).invoke('text');
  }

  getStatusElement() {
    return cy.get(this.selectors.statusLabel);
  }

  getLoginButtonText() {
    return cy.get(this.selectors.loginButton).invoke('text');
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
  }
}

module.exports = SampleAppPage;
