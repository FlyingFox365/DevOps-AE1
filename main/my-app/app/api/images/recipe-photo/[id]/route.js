import { pool } from '../../../../../lib/db.js';

export const dynamic = 'force-dynamic';

// GET /api/images/recipe-photo/5  ->  one recipe photo
export async function GET(request, { params }) {
  const { id } = await params;
  const [rows] = await pool.query(
    'SELECT photo_data, photo_type FROM recipe_photos WHERE id = ? LIMIT 1',
    [id]
  );
  if (rows.length === 0 || !rows[0].photo_data) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(rows[0].photo_data, {
    headers: {
      'Content-Type': rows[0].photo_type || 'image/jpeg',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
