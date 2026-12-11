/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET } from '../../app/api/getRecipeById/route.js';
import { getRequest, silenceConsoleError } from '../../test-utils/api.js';

describe('GET /api/getRecipeById', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it('returns the recipe with its ingredients and steps', async () => {
    pool.query
      .mockResolvedValueOnce([[{ title: 'Pasta', description: 'A tomato pasta.', created_at: '2026-11-01' }]])
      .mockResolvedValueOnce([[{ name: 'Onions', quantity: '4', position: 1 }]])
      .mockResolvedValueOnce([[{ step_number: 1, instruction: 'Cook the pasta' }]]);

    const res = await GET(getRequest('/api/getRecipeById?id=1'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      RecipeDetails: [{ title: 'Pasta', description: 'A tomato pasta.', created_at: '2026-11-01' }],
      Ingredients: [{ name: 'Onions', quantity: '4', position: 1 }],
      Steps: [{ step_number: 1, instruction: 'Cook the pasta' }],
    });
  });

  it('runs three queries, each with the id as a bound parameter', async () => {
    pool.query.mockResolvedValue([[]]);
    await GET(getRequest('/api/getRecipeById?id=7'));
    expect(pool.query).toHaveBeenCalledTimes(3);
    pool.query.mock.calls.forEach(([sql, params]) => {
      expect(sql).toContain('?');
      expect(params).toEqual(['7']);
    });
  });

  it('orders ingredients by position and steps by step_number', async () => {
    pool.query.mockResolvedValue([[]]);
    await GET(getRequest('/api/getRecipeById?id=1'));
    expect(pool.query.mock.calls[1][0]).toMatch(/ORDER BY position ASC/);
    expect(pool.query.mock.calls[2][0]).toMatch(/ORDER BY step_number ASC/);
  });

  it('returns empty lists for an unknown recipe (currently 200, not 404)', async () => {
    pool.query.mockResolvedValue([[]]);
    const res = await GET(getRequest('/api/getRecipeById?id=9999'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ RecipeDetails: [], Ingredients: [], Steps: [] });
  });

  it('500 when the database fails', async () => {
    pool.query.mockRejectedValue(new Error('boom'));
    const res = await GET(getRequest('/api/getRecipeById?id=1'));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'Could not retrieve Recipe' });
  });
});
