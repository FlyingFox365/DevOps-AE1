// Seed accounts from db/init/02_test_data.sql

// Logs in through NextAuth's own HTTP endpoints, without the form.
// Fast and reliable: use it for tests that only need to BE logged in.
Cypress.Commands.add('login', (email = 'user1@example.com', password = 'pass123') => {
  cy.request('/api/auth/csrf').then(({ body }) => {
    cy.request({
      method: 'POST',
      url: '/api/auth/callback/credentials',
      form: true,
      body: { email, password, csrfToken: body.csrfToken, json: 'true' },
      followRedirect: false,
      failOnStatusCode: false,
    });
  });
  cy.request('/api/auth/session').its('body.user.email').should('eq', email);
});

// Logs in by typing into the sign-in form. Use it only for tests of the form itself.
// The short wait lets the page finish loading its JavaScript (hydration) first;
// typing before that point is lost and the form then submits as empty.
Cypress.Commands.add('loginThroughForm', (email = 'user1@example.com', password = 'pass123') => {
  cy.visit('/guest-only-pages/signIn-page');
  cy.get('input[type="email"]').should('be.visible');
  cy.wait(1500);
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password, { log: false });
  cy.contains('button', /sign in/i).click();
});
