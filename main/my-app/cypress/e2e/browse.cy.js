describe('Browse and search', () => {
  it('home page lists recipes', () => {
    cy.visit('/');
    cy.contains('Browse Recipes');
    cy.contains('Pasta');
    cy.contains('Pizza');
  });

  it('does not show a "No Recipes Found" message when recipes exist', () => {
    cy.visit('/');
    cy.contains('Pasta');
    cy.contains('No Recipes Found!').should('not.exist');
  });

  it('search finds matching recipes (case-insensitive)', () => {
    cy.visit('/');
    cy.contains('Pasta');
    cy.wait(1500); // let React hydrate so the search handlers are attached
    cy.get('input[placeholder="Find Your Next Meal"]').type('pasta').should('have.value', 'pasta');
    cy.get('img[alt="Magnifying Glass Button"]').click({ force: true });
    cy.url({ timeout: 15000 }).should('include', '/recipe-search/pasta');
    cy.contains('Search Recipes Containing "pasta"');
    cy.contains('Pasta');
  });

  it('search with no matches shows the empty message', () => {
    cy.visit('/recipe-search/zzzznotarecipe');
    cy.contains('No Recipes Found!');
  });
});
