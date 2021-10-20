describe('Movie detail', () => {
  before(() => {
    cy.visit('/movies/add', { timeout: 10000 });
  });

  it('visit movie detail', () => {
    cy.contains('Películas');
  });

  it('complete movie name form field', () => {
    cy.get('[ng-refñect-name="name"]').type('Movie name');
  });
});
