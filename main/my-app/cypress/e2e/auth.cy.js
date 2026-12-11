describe('Authentication', () => {
  it('shows validation messages for an empty form', () => {
    cy.visit('/guest-only-pages/signIn-page');
    cy.contains('button', /sign in/i).click();
    cy.contains('Email address is required');
    cy.contains('Password is required');
  });

  it('wrong password stays on the sign-in page', () => {
    cy.login('user1@example.com', 'wrong-password');
    cy.url().should('include', '/guest-only-pages/signIn-page');
  });

  it('correct credentials create a session', () => {
    cy.login();
    // Do not assert the landing URL here: see the known /edit-profile bug in the README.
    cy.request('/api/auth/session').its('body.user.email').should('eq', 'user1@example.com');
  });

  it('guests see "not logged in" on the edit-profile page', () => {
    cy.visit('/signed-in-only-pages/edit-profile');
    cy.contains('You are not logged in!');
  });

  // Passes while the bug exists; flip to a normal assertion once the redirect is fixed.
  it('KNOWN BUG: successful login lands on /edit-profile (404)', () => {
    cy.login();
    cy.location('pathname', { timeout: 10000 }).should('eq', '/edit-profile');
  });
});
