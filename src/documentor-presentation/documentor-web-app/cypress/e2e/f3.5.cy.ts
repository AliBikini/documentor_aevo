describe('F3.5', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be able navigate through paragraphs', () => {
    cy.get('[data-test="btnDocModuleCollapse"]').eq(1).click();
    cy.get('[data-test="docModule"]')
      .eq(1)
      .find('[data-test="btnOpenParagraph"]')
      .click();

    cy.get('[data-test="paragraphHierarchyBar"]').contains(
      'Document Distributie'
    );
  });
  it('AC 2: should be a hierarchy browser with which can navigate through paragraphs', () => {
    cy.get('[data-test="btnOpenHierarchy"]').click();
    cy.get('[data-test="liDocHierarchyItem"]').eq(5).click();

    cy.get('[data-test="paragraphHierarchyBar"]').contains('Inleiding');
    cy.get('[data-test="paragraphHierarchyBar"]').contains('Systeemoverzicht');

    cy.get('[data-test="btnOpenHierarchy"]').click();
    cy.get('[data-test="liDocHierarchyItem"]').eq(15).click();

    cy.get('[data-test="paragraphHierarchyBar"]').contains('SDD');
    cy.get('[data-test="paragraphHierarchyBar"]').contains(
      'Aangehaalde documenten'
    );
    cy.get('[data-test="paragraphHierarchyBar"]').contains(
      'Normatieve documenten'
    );
  });
});
