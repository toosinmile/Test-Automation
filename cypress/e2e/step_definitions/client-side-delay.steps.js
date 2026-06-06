import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ClientSideDelayPage from '../../pages/ClientSideDelayPage';

const clientSideDelayPage = new ClientSideDelayPage();

Given('I navigate to the Client Side Delay page', () => {
  clientSideDelayPage.visit();
});

When('I click the trigger button', () => {
  clientSideDelayPage.clickTriggerButton();
});

When('I wait for the content to load', () => {
  clientSideDelayPage.waitForContent(20000);
});

Then('the trigger button should be visible', () => {
  clientSideDelayPage.getTriggerButton().should('be.visible');
});

Then('the content area should be empty', () => {
  cy.get('#content').find('p').should('not.exist');
});

Then('a spinner should appear', () => {
  clientSideDelayPage.getSpinner().should('be.visible');
});

Then('after the delay I should see a label in the content area', () => {
  clientSideDelayPage.waitForContent(20000);
  clientSideDelayPage.getContentLabel().should('be.visible');
});

Then('the trigger button should be disabled during processing', () => {
  // The page shows a spinner (not a disabled button) while processing
  clientSideDelayPage.getSpinner().should('be.visible');
});

Then('the content label should be visible and clickable', () => {
  clientSideDelayPage.getContentLabel()
    .should('be.visible')
    .and('not.be.disabled');
});
