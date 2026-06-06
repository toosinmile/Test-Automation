class BasePage {
  visit(path) {
    cy.visit(path);
  }

  getPageTitle() {
    return cy.title();
  }

  getHeading() {
    return cy.get('h3').first();
  }
}

module.exports = BasePage;
