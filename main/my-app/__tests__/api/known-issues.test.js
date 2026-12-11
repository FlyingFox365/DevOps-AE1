/** @jest-environment node */
//
// KNOWN ISSUES. These tests describe how the API SHOULD behave, but the current code does not do it yet.
// They use `it.failing`: they PASS while the bug exists and start FAILING once you fix it.
// When that happens, change `it.failing` to `it` so the fix stays protected. Good evidence for your report.
//
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET as getAllRecipes } from '../../app/api/getAllRecipes/route.js';
import { GET as getRecipeByEmail } from '../../app/api/getRecipeByEmail/route.js';
import { getRequest } from '../../test-utils/api.js';

const evil = encodeURIComponent('title; DROP TABLE users; --');

describe('known issues in the recipe API', () => {
  beforeEach(() => { pool.query.mockReset(); pool.query.mockResolvedValue([[]]); });

  // orderBy / direction are pasted straight into the SQL text (not bound parameters).
  // Fix: allow-list e.g. ['title','created_at'] and ['ASC','DESC'] and return 400 otherwise.
  it.failing('getAllRecipes rejects an orderBy that is not an allowed column', async () => {
    const res = await getAllRecipes(getRequest(`/api/getAllRecipes?orderBy=${evil}`));
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  it.failing('getAllRecipes rejects an unknown sort direction', async () => {
    const res = await getAllRecipes(getRequest('/api/getAllRecipes?direction=ASC;DROP'));
    expect(res.status).toBe(400);
  });

  it.failing('getRecipeByEmail rejects an orderBy that is not an allowed column', async () => {
    const res = await getRecipeByEmail(getRequest(`/api/getRecipeByEmail?email=a@x.com&orderBy=${evil}`));
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  // The seed data has private recipes (is_public = FALSE) but the browse query never filters on it.
  it.failing('getAllRecipes only lists public recipes', async () => {
    await getAllRecipes(getRequest('/api/getAllRecipes'));
    expect(pool.query.mock.calls[0][0]).toMatch(/is_public/i);
  });
});
