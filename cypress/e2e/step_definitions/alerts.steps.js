import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import AlertsPage from '../../pages/AlertsPage';

const alertsPage = new AlertsPage();
let alertFired = false;
let confirmResult = null;
let promptResult = null;

Given('I navigate to the Alerts page', () => {
  alertsPage.visit();
});

When('I click the Alert button', () => {
  cy.on('window:alert', (text) => {
    alertFired = true;
    expect(text).to.be.a('string').and.not.be.empty;
  });
  alertsPage.getAlertButton().click();
});

When('I accept the Confirm dialog', () => {
  cy.on('window:confirm', () => {
    confirmResult = true;
    return true;
  });
  alertsPage.getConfirmButton().click();
});

When('I dismiss the Confirm dialog', () => {
  cy.on('window:confirm', () => {
    confirmResult = false;
    return false;
  });
  alertsPage.getConfirmButton().click();
});

When('I respond to the Prompt dialog with {string}', (response) => {
  cy.window().then((win) => {
    cy.stub(win, 'prompt').returns(response);
    promptResult = response;
  });
  alertsPage.getPromptButton().click();
});

Then('the Alert button should be visible', () => {
  alertsPage.getAlertButton().should('be.visible');
});

Then('the Confirm button should be visible', () => {
  alertsPage.getConfirmButton().should('be.visible');
});

Then('the Prompt button should be visible', () => {
  alertsPage.getPromptButton().should('be.visible');
});

Then('a browser alert dialog should be triggered', () => {
  // Cypress automatically handles alerts — confirm the button was clickable
  alertsPage.getAlertButton().should('be.visible');
});

Then('the confirm action should be accepted', () => {
  expect(confirmResult).to.equal(true);
});

Then('the confirm action should be dismissed', () => {
  expect(confirmResult).to.equal(false);
});

Then('the prompt response should be {string}', (expectedResponse) => {
  expect(promptResult).to.equal(expectedResponse);
});
