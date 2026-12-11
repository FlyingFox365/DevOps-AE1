/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET } from '../../app/api/health/route.js';
import { silenceConsoleError } from '../../test-utils/api.js';

describe('GET /api/health', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it('reports ok when the database answers', async () => {
    pool.query.mockResolvedValue([[{ 1: 1 }]]);
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok', db: 'connected' });
    expect(pool.query).toHaveBeenCalledWith('SELECT 1');
  });

  it('returns 503 when the database is unreachable', async () => {
    pool.query.mockRejectedValue(new Error('connect ECONNREFUSED'));
    const res = await GET();
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ status: 'error', db: 'unreachable' });
  });
});
