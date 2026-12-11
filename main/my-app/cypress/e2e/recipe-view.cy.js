describe('Recipe view', () => {
  beforeEach(() => {
    cy.login();
    cy.request('/api/auth/session').its('body.user.email').should('eq', 'user1@example.com');
  });

  it('shows title, ingredients and steps for Pasta', () => {
    cy.visit('/signed-in-only-pages/recipe-view/1');
    cy.contains('Pasta');
    cy.contains('Steps');
    cy.contains('Cook the pasta');
    cy.contains('Done!');
  });

  it('refuses an empty comment', () => {
    cy.visit('/signed-in-only-pages/recipe-view/1');
    cy.contains('button', 'Send').click();
    cy.contains("Please don't leave the comment blank");
  });

  it('adds a comment (stored in page state only)', () => {
    cy.visit('/signed-in-only-pages/recipe-view/1');
    cy.get('textarea[placeholder="Write a comment..."]').type('Looks great');
    cy.contains('button', 'Send').click();
    cy.contains('Looks great');
  });
});
