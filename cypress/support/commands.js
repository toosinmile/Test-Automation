// Reusable command to interact with elements inside an iframe
Cypress.Commands.add('getIframeBody', (iframeSelector = 'iframe') => {
  return cy
    .get(iframeSelector)
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap);
});

// Reusable command to interact with Shadow DOM elements
Cypress.Commands.add('getShadowElement', (hostSelector, shadowSelector) => {
  return cy.get(hostSelector).shadow().find(shadowSelector);
});

// Reusable command to handle window alerts
Cypress.Commands.add('handleAlert', (action = 'accept') => {
  cy.on('window:alert', () => {});
  cy.on('window:confirm', () => action === 'accept');
});

// Reusable command to wait for element visibility with custom timeout
Cypress.Commands.add('waitForVisible', (selector, timeout = 15000) => {
  cy.get(selector, { timeout }).should('be.visible');
});
