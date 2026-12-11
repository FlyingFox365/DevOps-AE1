/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET } from '../../app/api/getRecipeByEmail/route.js';
import { getRequest, silenceConsoleError } from '../../test-utils/api.js';

describe('GET /api/getRecipeByEmail', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it('400 when no email is given', async () => {
    const res = await GET(getRequest('/api/getRecipeByEmail'));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Email is required' });
    expect(pool.query).not.toHaveBeenCalled();
  });

  it("returns only that user's recipes, using the email as a bound parameter", async () => {
    const rows = [{ recipeID: 2, recipeName: 'Pizza', photoID: 4 }];
    pool.query.mockResolvedValue([rows]);
    const res = await GET(getRequest('/api/getRecipeByEmail?email=user1%40example.com'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ RecipeDetails: rows });
    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toContain('WHERE users.email = ?');
    expect(params).toEqual(['user1@example.com']);
  });

  it('500 when the database fails', async () => {
    pool.query.mockRejectedValue(new Error('boom'));
    const res = await GET(getRequest('/api/getRecipeByEmail?email=a@x.com'));
    expect(res.status).toBe(500);
  });
});
