/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET } from '../../app/api/getAllRecipes/route.js';
import { getRequest, silenceConsoleError } from '../../test-utils/api.js';

describe('GET /api/getAllRecipes', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it('returns the recipe list', async () => {
    const rows = [{ recipeID: 1, recipeName: 'Pasta', photoID: 3 }];
    pool.query.mockResolvedValue([rows]);
    const res = await GET(getRequest('/api/getAllRecipes'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ RecipeDetails: rows });
  });

  it('sorts by title ascending by default', async () => {
    pool.query.mockResolvedValue([[]]);
    await GET(getRequest('/api/getAllRecipes'));
    expect(pool.query.mock.calls[0][0]).toMatch(/ORDER BY recipes\.title ASC/);
  });

  it('uses the requested sort column and direction', async () => {
    pool.query.mockResolvedValue([[]]);
    await GET(getRequest('/api/getAllRecipes?orderBy=created_at&direction=desc'));
    expect(pool.query.mock.calls[0][0]).toMatch(/ORDER BY recipes\.created_at desc/);
  });

  it('joins photos so each recipe carries a photoID', async () => {
    pool.query.mockResolvedValue([[]]);
    await GET(getRequest('/api/getAllRecipes'));
    expect(pool.query.mock.calls[0][0]).toMatch(/LEFT JOIN recipe_photos/);
  });

  it('500 when the database fails', async () => {
    pool.query.mockRejectedValue(new Error('boom'));
    const res = await GET(getRequest('/api/getAllRecipes'));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'Could not retrieve Recipes' });
  });
});
