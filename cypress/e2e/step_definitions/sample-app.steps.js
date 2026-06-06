import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import SampleAppPage from '../../pages/SampleAppPage';

const sampleAppPage = new SampleAppPage();

Given('I navigate to the Sample App page', () => {
  sampleAppPage.visit();
});

Given('I am logged in as {string} with password {string}', (username, password) => {
  sampleAppPage.visit();
  sampleAppPage.login(username, password);
  sampleAppPage.getStatusElement().should('contain.text', `Welcome, ${username}!`);
});

When('I enter the username {string}', (username) => {
  sampleAppPage.enterUsername(username);
});

When('I enter the password {string}', (password) => {
  sampleAppPage.enterPassword(password);
});

When('I click the login button', () => {
  sampleAppPage.clickLoginButton();
});

Then('the login status should display {string}', (expectedText) => {
  sampleAppPage.getStatusElement().should('contain.text', expectedText);
});

Then('the login button should display {string}', (expectedText) => {
  sampleAppPage.getLoginButtonText().should('include', expectedText);
});
