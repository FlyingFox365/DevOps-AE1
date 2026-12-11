import './commands';

// Known issue: React hydration mismatch (#418) on the live site. See docs/testing/TESTING.md.
Cypress.on('uncaught:exception', (err) => {
  if (/Minified React error #418|Hydration failed/.test(err.message)) return false;
});