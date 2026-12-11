/** @jest-environment node */
jest.mock('../../lib/db.js', () => ({ pool: { query: jest.fn() } }));
import { pool } from '../../lib/db.js';
import { GET as getUserImage } from '../../app/api/images/user/[id]/route.js';
import { GET as getRecipePhoto } from '../../app/api/images/recipe-photo/[id]/route.js';
import { getRequest, withParams } from '../../test-utils/api.js';

const bytes = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);

describe.each([
  ['user', getUserImage, { profile_picture_data: bytes, profile_picture_type: 'image/png' }, { profile_picture_data: bytes, profile_picture_type: null }],
  ['recipe-photo', getRecipePhoto, { photo_data: bytes, photo_type: 'image/png' }, { photo_data: bytes, photo_type: null }],
])('GET /api/images/%s/[id]', (_name, handler, rowWithType, rowWithoutType) => {
  beforeEach(() => pool.query.mockReset());

  it('serves the stored bytes with the stored content type', async () => {
    pool.query.mockResolvedValue([[rowWithType]]);
    const res = await handler(getRequest('/x'), withParams({ id: '1' }));
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toBe('image/png');
    expect(res.headers.get('Cache-Control')).toMatch(/max-age/);
    expect(Buffer.from(await res.arrayBuffer())).toEqual(bytes);
  });

  it('falls back to image/jpeg when no type is stored', async () => {
    pool.query.mockResolvedValue([[rowWithoutType]]);
    const res = await handler(getRequest('/x'), withParams({ id: '1' }));
    expect(res.headers.get('Content-Type')).toBe('image/jpeg');
  });

  it('404 when the row does not exist', async () => {
    pool.query.mockResolvedValue([[]]);
    const res = await handler(getRequest('/x'), withParams({ id: '999' }));
    expect(res.status).toBe(404);
  });

  it('404 when the row has no image data', async () => {
    pool.query.mockResolvedValue([[{ ...rowWithType, profile_picture_data: null, photo_data: null }]]);
    const res = await handler(getRequest('/x'), withParams({ id: '1' }));
    expect(res.status).toBe(404);
  });

  it('passes the id as a bound parameter', async () => {
    pool.query.mockResolvedValue([[]]);
    await handler(getRequest('/x'), withParams({ id: '5' }));
    expect(pool.query.mock.calls[0][1]).toEqual(['5']);
  });
});
