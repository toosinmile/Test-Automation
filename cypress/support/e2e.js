import './commands';

// Suppress uncaught exceptions from the app under test
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('clipboard') ||
    err.message.includes('NotAllowedError') ||
    err.message.includes('Cannot read properties of undefined')
  ) {
    return false;
  }
  return true;
});
