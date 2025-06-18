describe('F5.1', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be possible to add revision to a docplate', () => {
    cy.get('[data-test="btnRevisions"]').click();
    cy.contains('Revisies');
    cy.get('[data-test="btnAddRevision"]').click();

    cy.get('[id="fcRevisionNumber"]').type('1.1');
    cy.get('[id="fcType"]').select(0);
    cy.get('[id="fcDescription"]').type('This is a test description.');
    cy.get('[data-test="btnCreateRevision"]').click();
    cy.get('[data-test="revisionItem"]').should('have.length', 1);
  });
  it('AC 2, 3: should not be possible to add revision with invalid data to a docplate', () => {
    cy.get('[data-test="btnRevisions"]').click();
    cy.contains('Revisies');
    cy.get('[data-test="btnAddRevision"]').click();

    cy.get('[id="fcRevisionNumber"]').type('x');
    cy.get('[id="fcDescription"]').type('x');
    cy.get('[id="fcDescription"]').clear();

    cy.get('[data-test="btnCreateRevision"]').should('be.disabled');
    cy.contains('Revisie nummer heeft een verkeerde formaat.');
    cy.contains('Beschrijving is verplicht.');

    cy.get('[id="fcRevisionNumber"]').clear();
    cy.contains('Revisie nummer is verplicht.');
    cy.get('[data-test="btnCreateRevision"]').should('be.disabled');
  });
});
