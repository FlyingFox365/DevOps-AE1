// Integration tests: real Next.js server + real MySQL with the seed data.
describe('API integration', () => {
  it('health reports the database as connected', () => {
    cy.request('/api/health').then((r) => {
      expect(r.status).to.eq(200);
      expect(r.body).to.deep.eq({ status: 'ok', db: 'connected' });
    });
  });

  it('no longer exposes emails or passwords', () => {
  cy.request({ url: '/api/email', failOnStatusCode: false }).its('status').should('eq', 404);
  cy.request({ url: '/api/password?email=user1@example.com', failOnStatusCode: false }).its('status').should('eq', 404);
  });

  it('returns username, theme and role for user1', () => {
    cy.request('/api/usernameThemeRole?email=user1@example.com').its('body').should((b) => {
      expect(b.username).to.eq('User1');
      expect(b.theme).to.eq('light');
    });
  });

  it('400 / 404 for bad usernameThemeRole requests', () => {
    cy.request({ url: '/api/usernameThemeRole', failOnStatusCode: false }).its('status').should('eq', 400);
    cy.request({ url: '/api/usernameThemeRole?email=nobody@x.com', failOnStatusCode: false }).its('status').should('eq', 404);
  });

  it('lists recipes including Pasta', () => {
    cy.request('/api/getAllRecipes').its('body.RecipeDetails').should((list) => {
      expect(list.length).to.be.greaterThan(5);
      expect(list.map((r) => r.recipeName)).to.include('Pasta');
    });
  });

  it('returns recipe 1 with 5 steps', () => {
    cy.request('/api/getRecipeById?id=1').its('body').should((b) => {
      expect(b.RecipeDetails[0].title).to.eq('Pasta');
      expect(b.Steps).to.have.length(5);
      expect(b.Steps[0].instruction).to.eq('Cook the pasta');
      expect(b.Ingredients.length).to.be.greaterThan(3);
    });
  });

  it('returns only user1 recipes for getRecipeByEmail', () => {
    cy.request('/api/getRecipeByEmail?email=user1@example.com').its('body.RecipeDetails').should((l) => {
      expect(l.map((r) => r.recipeName)).to.include('Pizza');
      expect(l.map((r) => r.recipeName)).to.not.include('Pasta');
    });
  });

  it('serves a profile image and a recipe photo as real image bytes', () => {
    ['/api/images/user/1', '/api/images/recipe-photo/1'].forEach((url) => {
      cy.request({ url, encoding: 'binary' }).then((r) => {
        expect(r.status).to.eq(200);
        expect(r.headers['content-type']).to.match(/^image\//);
        expect(r.body.length).to.be.greaterThan(500);
      });
    });
  });

  it('404 for a missing image', () => {
    cy.request({ url: '/api/images/user/999999', failOnStatusCode: false }).its('status').should('eq', 404);
  });
});
