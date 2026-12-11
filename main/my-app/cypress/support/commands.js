// Seed accounts from db/init/02_test_data.sql
Cypress.Commands.add('login', (email = 'user1@example.com', password = 'pass123') => {
  cy.visit('/guest-only-pages/signIn-page');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password, { log: false });
  cy.contains('button', /sign in/i).click();
});
