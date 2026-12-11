

describe('Authentication', () => {
  it('shows validation messages for an empty form', () => {
    cy.visit('/guest-only-pages/signIn-page');
    cy.get('input[type="email"]').should('be.visible');
    cy.wait(1500); // let the page finish loading its JavaScript
    cy.contains('button', /sign in/i).click();
    cy.contains('Email address is required');
    cy.contains('Password is required');
  });

  it('wrong password does not log the user in', () => {
    cy.loginThroughForm('user1@example.com', 'wrong-password');
    cy.wait(2000); // give the failed login time to finish
    cy.url().should('include', '/guest-only-pages/signIn-page');
    cy.request('/api/auth/session').then((res) => {
      expect(res.body?.user).to.not.exist;
    });
  });

  it('correct credentials create a session (API login)', () => {
    cy.login();
    cy.request('/api/auth/session').its('body.user').should((user) => {
      expect(user.email).to.eq('user1@example.com');
      expect(user.username).to.eq('User1');
      expect(user.role).to.eq('user');
    });
  });

  it('logging in through the form lands on the edit profile page', () => {
    cy.loginThroughForm();
    cy.location('pathname', { timeout: 15000 }).should('eq', '/signed-in-only-pages/edit-profile');
    cy.contains('Edit Profile');
  });

  it('guests see "not logged in" on the edit-profile page', () => {
    cy.visit('/signed-in-only-pages/edit-profile');
    cy.contains('You are not logged in!');
  });
});
