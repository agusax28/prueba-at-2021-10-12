describe('Movie list', () => {
  before(() => {
    cy.visit('/movies', { timeout: 10000 });
  });

  it('visit movie list', () => {
    cy.contains('Películas');
  });

  it('click add button', () => {
    cy.get('.add-button').click();
    cy.contains('Película');
  });
});
