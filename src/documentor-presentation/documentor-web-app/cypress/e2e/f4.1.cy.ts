describe('F4.1', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should have the option to add paragraphs, alineas, images, tables, tocs, covers', () => {
    cy.get('[data-test="btnAddModule"]').click();

    cy.get('[data-test="btnAddModuleParagraph"]').should('exist');
    cy.get('[data-test="btnAddModuleAlinea"]').should('exist');
    cy.get('[data-test="btnAddModuleImage"]').should('exist');
    cy.get('[data-test="btnAddModuleTable"]').should('exist');
    cy.get('[data-test="btnAddModuleToc"]').should('exist');
    cy.get('[data-test="btnAddModuleCover"]').should('exist');
  });
  it('AC 2: x', () => {
    cy.wait(1000);
  });
  it('AC 3: should be able to modify image width and height', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleImage"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnDocModuleCollapse"]').last().click();

    cy.get('[data-test="docModuleImage"]')
      .find('[id="fcUrl"]')
      .type(
        'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Test-Logo.svg/783px-Test-Logo.svg.png'
      );

    cy.get('[data-test="docModuleImage"]')
      .find('[id="fcWidth"]')
      .invoke('val', 75)
      .trigger('change');

    cy.wait(500);

    cy.get('[data-test="docModuleImage"]')
      .find('[id="fcHeight"]')
      .invoke('val', 25)
      .trigger('change');

    cy.wait(500);

    cy.get('[data-test="docModuleImage"]')
      .find('[id="fcHeight"]')
      .invoke('val', 75)
      .trigger('change');

    cy.wait(500);

    cy.get('[data-test="docModuleImage"]')
      .find('[id="fcWidth"]')
      .invoke('val', 100)
      .trigger('change');

    cy.contains('Breedte (100%)');
    cy.contains('Hoogte (75%)');
  });

  it('AC 4: should be able to add special characters', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleAlinea"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnDocModuleCollapse"]').last().click();
    cy.get('[data-test="docModule"]')
      .last()
      .find('[data-test="textArea"]')
      .type('ÆVO');

    cy.get('[data-test="docModule"]')
      .last()
      .find('[data-test="textArea"]')
      .contains('ÆVO');
  });

  it('AC 5: should always have subtekst fields present on table and image modules', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleTable"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnDocModuleCollapse"]').last().click();
    cy.get('[data-test="docModule"]').last().contains('Subtekst');

    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleImage"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnDocModuleCollapse"]').last().click();
    cy.get('[data-test="docModule"]').last().contains('Subtekst');
  });
});
