/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET } from '../../app/api/usernameThemeRole/route.js';
import { getRequest, silenceConsoleError } from '../../test-utils/api.js';

describe('GET /api/usernameThemeRole', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it('400 when no email is given', async () => {
    const res = await GET(getRequest('/api/usernameThemeRole'));
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  it('404 when the user does not exist', async () => {
    pool.query.mockResolvedValue([[]]);
    const res = await GET(getRequest('/api/usernameThemeRole?email=nobody@x.com'));
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'User not found' });
  });

  it('returns username, theme and role', async () => {
    pool.query.mockResolvedValue([[{ username: 'User1', theme: 'light', role: 'user' }]]);
    const res = await GET(getRequest('/api/usernameThemeRole?email=user1@example.com'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ username: 'User1', theme: 'light', role: 'user' });
    expect(pool.query.mock.calls[0][1]).toEqual(['user1@example.com']);
  });

  it('500 when the query fails', async () => {
    pool.query.mockRejectedValue(new Error('boom'));
    const res = await GET(getRequest('/api/usernameThemeRole?email=a@x.com'));
    expect(res.status).toBe(500);
  });
});
