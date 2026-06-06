const BasePage = require('./BasePage');

class DynamicTablePage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      table: '[role="table"]',
      cpuWarningLabel: 'p.bg-warning',
      columnHeader: '[role="columnheader"]',
      row: '[role="row"]',
      cell: '[role="cell"]',
    };
  }

  visit() {
    super.visit('/dynamictable');
  }

  getCpuLabelText() {
    return cy.get(this.selectors.cpuWarningLabel).invoke('text');
  }

  getCpuLabelElement() {
    return cy.get(this.selectors.cpuWarningLabel);
  }

  getChromeCpuFromTable() {
    return cy.get(this.selectors.table).then(($table) => {
      const headerCells = $table.find('[role="row"]').first().find('[role="columnheader"]');
      let cpuColIndex = -1;
      headerCells.each((i, el) => {
        if (el.innerText.trim() === 'CPU') cpuColIndex = i;
      });

      let chromeCpuValue = null;
      $table.find('[role="row"]').not(':first').each((_, row) => {
        const cells = Cypress.$(row).find('[role="cell"]');
        if (cells.first().text().trim() === 'Chrome') {
          chromeCpuValue = Cypress.$(cells[cpuColIndex]).text().trim();
        }
      });

      return chromeCpuValue;
    });
  }

  getTableElement() {
    return cy.get(this.selectors.table);
  }
}

module.exports = DynamicTablePage;
