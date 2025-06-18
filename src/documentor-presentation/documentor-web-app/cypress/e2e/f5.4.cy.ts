describe('F5.4', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be able to download based on revision', () => {
    cy.get('[data-test="btnRevisions"]').click();
    cy.contains('Revisies');
    cy.get('[data-test="btnAddRevision"]').click();

    cy.get('[id="fcRevisionNumber"]').type('1.1');
    cy.get('[id="fcType"]').select(0);
    cy.get('[id="fcDescription"]').type('This is a test description.');
    cy.get('[data-test="btnCreateRevision"]').click();
    cy.get('[data-test="revisionItem"]').should('have.length', 1);

    cy.get('[data-test="btnDownloadRevision"]').click();
  });
});
