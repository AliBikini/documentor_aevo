describe('F3.8', () => {
  beforeEach(() => {
    cy.mockServer();

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();
    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');
  });

  it('AC 1, 2: should be able to download preview docx', () => {
    cy.get('[data-test="btnDownloadPreview"]').click();
    cy.wait(1000);
  });
});
