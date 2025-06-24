describe('F3.6', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1: should be able to open requirement browser from docplate', () => {
    cy.get('[data-test="btnOpenReqs"]').click();
    cy.contains('Project Eisen');
  });
  it('AC 2: should be able to copy requirement commando', () => {
    cy.get('[data-test="btnOpenReqs"]').click();
    cy.get('[data-test="btnReqItem"]').first().click();
    cy.get('[data-test="btnCopyCommandoCode"]').click();

    cy.contains('Code commando gekopieërd');
  });
  it('AC 3: x', () => {
    cy.wait(1000);
  });
  it('AC 4: should have a requirement verification table module', () => {
    cy.contains('Eisen Referentie Tabel');
  });
});
