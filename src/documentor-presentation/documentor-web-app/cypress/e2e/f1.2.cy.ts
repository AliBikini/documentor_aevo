describe('F_1.2', () => {
  beforeEach(() => {
    cy.mockServer();
  });

  it('AC_1: should not see logout button when not logged in', () => {
    cy.get('[data-test="btnLogout"]').should('not.exist');
  });

  it('AC_1: should logout when clicking logout while logged in', () => {
    cy.login('ali');
    cy.get('[data-test="liProjectItem"]').should('be.visible');

    cy.get('[data-test="btnLogout"]').click();
    cy.get('[data-test="liProjectItem"]').should('not.exist');
  });
});
