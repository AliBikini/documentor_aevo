describe('F5.2', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
  });

  it('AC 1, 2, 3: should create revision in other docplate containing the edited requirement', () => {
    cy.get('[data-test="btnReqItem"]').first().click();
    cy.get('[data-test="btnEditReq"]').click();
    cy.get('[formControlName="fcCode"]').clear().type('newCode');
    cy.get('[data-test="btnUpdateReq"]').click();

    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(2).click();
    cy.contains('Blanke document');

    cy.wait(3000);
    cy.get('[data-test="btnRevisions"]').click();
    cy.get('[data-test="revisionItem"]').contains('automatisch geüpdate.');
  });
});
