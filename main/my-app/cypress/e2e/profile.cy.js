describe('Logged-in features', () => {
  beforeEach(() => {
    cy.login();
    cy.request('/api/auth/session').its('body.user.email').should('eq', 'user1@example.com');
  });

  afterEach(() => {
    // put the seed data back so tests are repeatable
    cy.request('POST', '/api/updateUsernameThemeRole', { email: 'user1@example.com', username: 'User1', theme: 'light' });
  });

  it('edit profile shows the account details', () => {
    cy.visit('/signed-in-only-pages/edit-profile');
    cy.contains('Edit Profile');
    cy.get('input[readonly]').should('have.value', 'user1@example.com');
  });

  it('browse page shows Upload Recipe and My Recipes buttons', () => {
    cy.visit('/');
    cy.contains('button', 'Upload Recipe');
    cy.contains('button', 'My Recipes');
  });

  it('my recipes lists user1 recipes', () => {
    cy.visit('/signed-in-only-pages/my-recipes');
    cy.contains('Pizza');
  });
});
