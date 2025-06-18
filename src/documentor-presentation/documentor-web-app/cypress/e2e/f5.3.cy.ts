describe('F5.3', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1, 2: should be able to edit existing revision', () => {
    cy.get('[data-test="btnRevisions"]').click();
    cy.contains('Revisies');
    cy.get('[data-test="btnAddRevision"]').click();

    cy.get('[id="fcRevisionNumber"]').type('1.1');
    cy.get('[id="fcType"]').select(0);
    cy.get('[id="fcDescription"]').type('This is a test description.');
    cy.get('[data-test="btnCreateRevision"]').click();
    cy.get('[data-test="revisionItem"]').should('have.length', 1);
    cy.wait(1000);
    cy.get('[data-test="btnOpenEditRevisionModal"]').click();

    const newCode = '1.2';
    const newTypeIndex = 1;
    const newDescription = 'This is a new test description';

    cy.get('[id="fcRevisionNumber"]').clear().type(newCode);
    cy.get('[id="fcType"]').select(newTypeIndex);
    cy.get('[id="fcDescription"]').clear().type(newDescription);

    cy.get('[data-test="btnUpdateRevision"]').click();

    cy.contains('Revisie Geüpdate');
    cy.get('[data-test="revisionItem"]').contains(newCode);
    cy.get('[data-test="revisionItem"]').contains(newDescription);
  });
});
