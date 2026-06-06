import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import DynamicTablePage from '../../pages/DynamicTablePage';

const dynamicTablePage = new DynamicTablePage();
let tableCpuValue = null;
let labelCpuValue = null;
let previousCpuValue = null;

Given('I navigate to the Dynamic Table page', () => {
  dynamicTablePage.visit();
});

When('I read the CPU value for Chrome from the table', () => {
  dynamicTablePage.getChromeCpuFromTable().then((val) => {
    tableCpuValue = val;
  });
});

When('I read the Chrome CPU value from the warning label', () => {
  dynamicTablePage.getCpuLabelText().then((text) => {
    // Label format: "Chrome CPU: 12.34%"
    const match = text.match(/[\d.]+%/);
    labelCpuValue = match ? match[0] : null;
  });
});

When('I record the current Chrome CPU value from the warning label', () => {
  dynamicTablePage.getCpuLabelText().then((text) => {
    const match = text.match(/[\d.]+%/);
    previousCpuValue = match ? match[0] : null;
  });
});

When('I reload the page', () => {
  cy.reload();
});

Then('the dynamic table should be visible', () => {
  dynamicTablePage.getTableElement().should('be.visible');
});

Then('the CPU warning label should be visible', () => {
  dynamicTablePage.getCpuLabelElement().should('be.visible');
});

Then('the table CPU value should match the label CPU value', () => {
  expect(tableCpuValue).to.not.be.null;
  expect(labelCpuValue).to.not.be.null;
  expect(tableCpuValue).to.equal(labelCpuValue);
});

Then('the table should contain the column header {string}', (headerName) => {
  dynamicTablePage.getTableElement()
    .find('[role="columnheader"]')
    .should('contain.text', headerName);
});

Then('the new Chrome CPU value may differ from the previous value', () => {
  dynamicTablePage.getCpuLabelElement().should('be.visible');
  // Values are random — just verify the label still exists after reload
  dynamicTablePage.getCpuLabelText().should('match', /Chrome CPU: [\d.]+%/);
});
