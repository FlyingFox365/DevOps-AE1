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
    cy.get('input[placeholder="Find Your Next Meal"]').type('pasta');
    cy.get('button').filter(':has(img[src*="search"])').first().click({ force: true });
    cy.url().should('include', '/recipe-search/pasta');
    cy.contains('Search Recipes Containing "pasta"');
    cy.contains('Pasta');
  });

  it('search with no matches shows the empty message', () => {
    cy.visit('/recipe-search/zzzznotarecipe');
    cy.contains('No Recipes Found!');
  });
});
