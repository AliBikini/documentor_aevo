describe('F3.3', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be able to add a module to docplate', () => {
    cy.get('[data-test="docModuleParagraph"]').then((value) => {
      const docModuleParagraphCount = value.length;

      cy.get('[data-test="btnAddModule"]').click();
      cy.get('[data-test="btnAddModuleParagraph"]').click();
      cy.get('[data-test="btnCloseAddModuleModal"]').click();

      cy.get('[data-test="docModuleParagraph"]').should(
        'have.length',
        docModuleParagraphCount + 1
      );
    });
  });
  it('AC 2: should be able to edit a module', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDocModuleCollapse"]').last().click();
    cy.get('[data-test="docModuleParagraph"]')
      .last()
      .find('[id="fcHeader"]')
      .type('Test Paragraph Title');

    cy.get('[data-test="btnSaveDocModuleChanges"]').click();
    cy.contains('* Paragraaf').should('not.exist');
  });
  it('AC 3: should have the option to add paragraphs, alineas, images, tables, tocs, covers', () => {
    cy.get('[data-test="btnAddModule"]').click();

    cy.get('[data-test="btnAddModuleParagraph"]').should('exist');
    cy.get('[data-test="btnAddModuleAlinea"]').should('exist');
    cy.get('[data-test="btnAddModuleImage"]').should('exist');
    cy.get('[data-test="btnAddModuleTable"]').should('exist');
    cy.get('[data-test="btnAddModuleToc"]').should('exist');
    cy.get('[data-test="btnAddModuleCover"]').should('exist');
  });
  it('AC 4: x', () => {
    cy.wait(1000);
  });
  it('AC 5: should be able to save changes to docplate', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDocModuleCollapse"]').last().click();
    cy.get('[data-test="docModuleParagraph"]')
      .last()
      .find('[id="fcHeader"]')
      .type('Test Paragraph Title');

    cy.get('[data-test="btnSaveDocModuleChanges"]').click();
    cy.get('[data-test="btnSaveDocplateChanges"]').click();
    cy.contains('Docplate is opgeslagen');
  });
  it('AC 6: should be able undo and redo changes in module', () => {
    cy.get('[data-test="btnAddModule"]').click();
    cy.get('[data-test="btnAddModuleParagraph"]').click();
    cy.get('[data-test="btnCloseAddModuleModal"]').click();

    cy.get('[data-test="btnDocModuleCollapse"]').last().click();

    let valueInitial;
    const valueFirstEdit = 'First Edited Paragraph Title';
    const valueSecondEdit = 'Second Edited Paragraph Title';

    cy.get('[data-test="docModuleParagraph"]')
      .last()
      .find('[id="fcHeader"]')
      .invoke('val')
      .then((valueBefore) => {
        valueInitial = valueBefore;

        cy.get('[data-test="docModuleParagraph"]')
          .last()
          .find('[id="fcHeader"]')
          .clear()
          .type(valueFirstEdit)
          .invoke('val')
          .then(() => {
            cy.get('[data-test="btnSaveDocModuleChanges"]').click();

            cy.get('[data-test="docModuleParagraph"]')
              .last()
              .find('[id="fcHeader"]')
              .clear()
              .type(valueSecondEdit)
              .invoke('val')
              .then(() => {
                cy.get('[data-test="btnSaveDocModuleChanges"]').click();

                cy.get('[data-test="btnModuleUndo"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueFirstEdit);

                cy.get('[data-test="btnModuleUndo"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueInitial);

                cy.get('[data-test="btnModuleRedo"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueFirstEdit);

                cy.get('[data-test="btnModuleRedo"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueSecondEdit);

                cy.get('[data-test="btnModuleUndo"]').click();
                cy.get('[data-test="btnModuleUndo"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueInitial);

                cy.get('[data-test="btnCancelDocModuleChanges"]').click();

                cy.get('[data-test="docModuleParagraph"]')
                  .last()
                  .find('[id="fcHeader"]')
                  .invoke('val')
                  .should('equal', valueSecondEdit);
              });
          });
      });
  });
});
