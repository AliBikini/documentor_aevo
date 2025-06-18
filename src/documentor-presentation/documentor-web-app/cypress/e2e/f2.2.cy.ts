describe('F_2.2', () => {
  beforeEach(() => {
    cy.mockServer();
  });

  it('AC 1, 2, 3: should be able to create new project requirement with code, name, description and possible parent requirement', () => {
    const reqCode = 'testCode';

    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnNewReq"]').click();
    cy.get('[formControlName="fcCode"]').type(reqCode);
    cy.get('[formControlName="fcTitle"]').type('testTitle');
    cy.get('[formControlName="fcDesc"]').type('testDescription');
    cy.get('[data-test="btnAccordionReqParent"]').click();
    cy.get('[data-test="btnReqParentBrowser"]').first().click();
    cy.get('[data-test="btnCreateReq"]').click();

    cy.contains(reqCode);
    cy.contains('Eis is aangemaakt');
  });

  it('AC 2: should not be able to create new project requirement with invalid data', () => {
    cy.login('ali');
    cy.get('[data-test="btnOpenProject"]').first().click();
    cy.get('[data-test="btnNewReq"]').click();
    cy.get('[formControlName="fcCode"]').type('x');
    cy.get('[formControlName="fcTitle"]').type('x');
    cy.get('[formControlName="fcDesc"]').type('x');
    cy.get('[data-test="btnAccordionReqParent"]').click();
    cy.get('[data-test="btnReqParentBrowser"]').first().click();

    cy.get('[formControlName="fcCode"]').clear();
    cy.get('[formControlName="fcTitle"]').clear();
    cy.get('[formControlName="fcDesc"]').clear();

    cy.contains('Code is verplicht');
    cy.contains('Titel is verplicht');
    cy.contains('Beschrijving is verplicht');
    cy.get('[data-test="btnCreateReq"]').should('be.disabled');
  });
});
