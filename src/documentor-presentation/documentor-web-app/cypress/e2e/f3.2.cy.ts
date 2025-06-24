describe('F3.2', () => {
  beforeEach(() => {
    cy.mockServer();
  });

  it('AC 1: should be able to browse through docplates within projects and open one', () => {
    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnProjectDocs"]').first().click();

    cy.contains('Naam');
    cy.contains('Template');

    cy.get('[data-test="btnOpenDoc"]').eq(1).click();
    cy.contains('SDD: SDD');

    cy.get('[data-test="btnDocplateEditorBack"]').last().click();
    cy.get('[data-test="btnProjectBack"]').last().click();

    cy.get('[data-test="btnOpenProject"]').eq(1).click();
    cy.get('[data-test="btnProjectDocs"]').first().click();

    cy.contains('Naam');
    cy.contains('Template');

    cy.get('[data-test="btnOpenDoc"]').last().click();
    cy.contains('SDD: SDD');
  });
  it('AC 2: x', () => {
    cy.wait(1000);
  });
});
