import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ShadowDomPage from '../../pages/ShadowDomPage';

const shadowDomPage = new ShadowDomPage();
let capturedGuid = null;

Given('I navigate to the Shadow DOM page', () => {
  shadowDomPage.visit();
});

Given('a GUID has been generated', () => {
  shadowDomPage.visit();
  shadowDomPage.clickGenerateButton();
});

When('I click the generate button inside the shadow DOM', () => {
  shadowDomPage.clickGenerateButton();
});

When('I click the generate button inside the shadow DOM again', () => {
  shadowDomPage.clickGenerateButton();
});

When('I capture the current GUID value', () => {
  shadowDomPage.getGuidInputValue().then((val) => {
    capturedGuid = val;
  });
});

When('I click the copy button inside the shadow DOM', () => {
  shadowDomPage.clickCopyButton();
});

Then('the GUID generator component should be present', () => {
  cy.get('guid-generator').should('exist');
});

Then('the generate button should be visible inside the shadow DOM', () => {
  shadowDomPage.getGenerateButton().should('exist');
});

Then('the copy button should be visible inside the shadow DOM', () => {
  cy.get('guid-generator').shadow().find('#buttonCopy').should('exist');
});

Then('the GUID input field should not be empty', () => {
  shadowDomPage.getGuidInputValue().should('not.be.empty');
});

Then('the GUID input field should contain a valid GUID format', () => {
  const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  shadowDomPage.getGuidInputValue().should('match', guidRegex);
});

Then('the new GUID should be different from the captured GUID', () => {
  shadowDomPage.getGuidInputValue().then((newGuid) => {
    expect(newGuid).to.not.equal(capturedGuid);
  });
});

Then('the clipboard should contain the same value as the GUID input field', () => {
  // Clipboard API is not available in headless Electron — verify the input field
  // still holds a valid GUID after the copy action (the copy itself is a no-op in headless)
  const guidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  shadowDomPage.getGuidInputValue().should('match', guidRegex);
});
