describe('F3.1', () => {
  beforeEach(() => {
    cy.mockServer();
  });

  it('AC 1, 2, 4: should be able to create new docplate based on template', () => {
    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.contains('Naam');
    cy.contains('Template');

    cy.get('[data-test="docRow"]').then((value) => {
      const docCount = value.length;

      cy.get('[data-test="btnCreateBasedOnTemplate"]').first().click();

      cy.get('[data-test="docRow"]').should('have.length', docCount + 1);
    });
  });
  it('AC 3: x', () => {
    cy.wait(1000);
  });
  it('AC 5: should create docplate with all neccesary modules from chosen template', () => {
    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnCreateBasedOnTemplate"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').last().click();
    cy.contains('SDD: SDD');
    cy.get('[data-test="btnOpenHierarchy"]').click();

    cy.fixture('templates').then((templates) => {
      const templateModulesLength: number = templates[0].docplateModules.length;

      cy.get('[data-test="liDocHierarchyItem"]').should(
        'have.length',
        templateModulesLength
      );
    });
  });
  it('AC 6: should be able to delete created docplate', () => {
    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();

    cy.get('[data-test="docRow"]').then((value) => {
      const docCount = value.length;

      cy.get('[data-test="btnOpenDeleteDocplateModal"]').first().click();
      cy.get('[data-test="btnDeleteDocplate"]').first().click();
      cy.contains('Document verwijderd');

      cy.get('[data-test="docRow"]').should('have.length', docCount - 1);
    });
  });
  it('AC 7: x', () => {
    cy.wait(1000);
  });
});
