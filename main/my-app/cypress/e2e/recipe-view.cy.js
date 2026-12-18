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
    cy.contains('Cook the pasta');
    cy.wait(1500); // let React hydrate so the form handler is attached
    cy.contains('button', 'Send').click();
    cy.contains('Please enter a comment of up to 30 characters.');
  });

  it('adds a comment and shows it in the list', () => {
    const text = `Looks great ${Date.now()}`; // unique, and under the 30 character limit
    cy.visit('/signed-in-only-pages/recipe-view/1');
    cy.contains('Cook the pasta');
    cy.wait(1500); // let React hydrate
    cy.get('textarea[placeholder^="Write a comment"]').type(text).should('have.value', text);
    cy.contains('button', 'Send').click();
    cy.contains(text);
  });
});
