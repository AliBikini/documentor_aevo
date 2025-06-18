describe('F3.4', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1.1: should be able to drag and drop docmodules to rearrange them', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mousedown', { button: 0 });
    cy.wait(500);

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mousemove', 0, 100, { force: true });
    cy.wait(500);

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mousemove', 0, 100, { force: true });
    cy.wait(500);

    cy.scrollTo(0, -500); // Scroll the window 500px down
    cy.wait(500);

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mousemove', 0, 200, { force: true });
    cy.wait(500);

    cy.scrollTo(0, -500); // Scroll the window 500px down
    cy.wait(500);

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mousemove', 0, 300, { force: true });
    cy.wait(500);

    cy.get('[data-test="btnDragModule"]')
      .last()
      .trigger('mouseup', { button: 0, force: true });
    cy.wait(500);

    cy.get('[data-test="docModule"')
      .first()
      .contains('Paragraaf: ')
      .should('exist');
    cy.get('[data-test="docModule"')
      .last()
      .contains('Eisen Referentie Tabel')
      .should('exist');
  });
  it('AC 1.2: should be able to delete docmodule', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnDeleteModule"]').last().click();

    cy.get('[data-test="docModule"')
      .last()
      .contains('Paragraaf: ')
      .should('not.exist');

    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();
    cy.get('[data-test="btnSaveDocplateChanges"]').click();
    cy.contains('Docplate is opgeslagen');
    cy.get('[data-test="btnDeleteModule"]').last().click();
    cy.get('[data-test="btnSaveDocplateChanges"]').click();
    cy.contains('Docplate is opgeslagen');
    cy.get('[data-test="docModule"')
      .last()
      .contains('Paragraaf: ')
      .should('not.exist');
  });
  it('AC 2: should not be able to delete or move docmodules bound to template', () => {
    cy.get('[data-test="btnDragModule"]').first().should('be.disabled');
    cy.get('[data-test="btnDeleteModule"]').first().should('be.disabled');
  });
});
