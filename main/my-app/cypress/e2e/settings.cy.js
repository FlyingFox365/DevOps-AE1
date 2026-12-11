describe('Settings page', () => {
  it('loads with the accessibility controls', () => {
    cy.visit('/settings-page');
    cy.contains('Settings');
    cy.get('input[type="number"]').should('have.attr', 'min', '0.5').and('have.attr', 'max', '2');
    cy.get('input[type="checkbox"]').should('exist');
  });

  it('dark mode choice survives a reload (localStorage dishit-theme)', () => {
    cy.visit('/', { onBeforeLoad: (w) => w.localStorage.setItem('dishit-theme', 'dark') });
    cy.get('html').should('have.class', 'dark');
    cy.reload();
    cy.get('html').should('have.class', 'dark');
  });
});
