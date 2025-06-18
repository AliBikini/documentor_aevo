describe('F_1.1', () => {
  it('AC_1: should login when clicking login ali', () => {
    cy.mockServer();
    cy.login('ali');
    cy.get('[data-test="liProjectItem"]').should('exist');
  });
});
