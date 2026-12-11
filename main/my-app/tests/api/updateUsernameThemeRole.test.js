/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { POST } from '../../app/api/updateUsernameThemeRole/route.js';
import { postRequest, silenceConsoleError } from '../../test-utils/api.js';

const URL_PATH = '/api/updateUsernameThemeRole';

describe('POST /api/updateUsernameThemeRole', () => {
  beforeEach(() => { pool.query.mockReset(); silenceConsoleError(); });
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['email', { username: 'New', theme: 'dark' }],
    ['username', { email: 'a@x.com', theme: 'dark' }],
    ['theme', { email: 'a@x.com', username: 'New' }],
  ])('400 when %s is missing', async (_field, body) => {
    const res = await POST(postRequest(URL_PATH, body));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Email, Username & Theme are required' });
    expect(pool.query).not.toHaveBeenCalled();
  });

  it('updates the user and reports how many rows changed', async () => {
    pool.query.mockResolvedValue([{ affectedRows: 1 }]);
    const res = await POST(postRequest(URL_PATH, { email: 'a@x.com', username: 'NewName', theme: 'dark' }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ message: 'User information updated', affectedRows: 1 });
    expect(pool.query).toHaveBeenCalledWith(
      'UPDATE users SET username = ?, theme = ? WHERE email = ?',
      ['NewName', 'dark', 'a@x.com']
    );
  });

  it('uses bound parameters, so SQL in a username stays data', async () => {
    pool.query.mockResolvedValue([{ affectedRows: 1 }]);
    const evil = "x'; DROP TABLE users; --";
    await POST(postRequest(URL_PATH, { email: 'a@x.com', username: evil, theme: 'dark' }));
    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).not.toContain('DROP TABLE');
    expect(params[0]).toBe(evil);
  });

  it('500 when the database fails', async () => {
    pool.query.mockRejectedValue(new Error('boom'));
    const res = await POST(postRequest(URL_PATH, { email: 'a@x.com', username: 'N', theme: 'dark' }));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: 'Could not update user information' });
  });

  it('500 on a malformed JSON body (currently no 400 for this case)', async () => {
    const res = await POST(postRequest(URL_PATH, '{not json'));
    expect(res.status).toBe(500);
  });
});
