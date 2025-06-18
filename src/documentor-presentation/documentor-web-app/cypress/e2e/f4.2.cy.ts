describe('F4.2', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be able to add rows to design choices module', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleDesignChoices"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDocModuleCollapse"]').last().click();

    cy.get('[data-test="docModule"]')
      .last()
      .find('[data-test="designChoiceItem"]')
      .then((value) => {
        const itemCountFirst = value.length;

        cy.get('[data-test="docModule"]')
          .last()
          .find('[data-test="btnDesignChoicesAddRow"]')
          .click();

        cy.get('[data-test="docModule"]')
          .last()
          .find('[data-test="designChoiceItem"]')
          .should('have.length', itemCountFirst + 1);
      });
  });

  it('AC 2: should have columns: number, designchoice, motivation and requirement reference on the design choices module table', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleDesignChoices"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDocModuleCollapse"]').last().click();

    cy.get('[data-test="docModule"]').last().contains('Nummer');
    cy.get('[data-test="docModule"]').last().contains('Ontwerpbeslissing');
    cy.get('[data-test="docModule"]').last().contains('Motivatie');
    cy.get('[data-test="docModule"]').last().contains('Eis Referentie');
  });
});
