import { pool } from '../../../../../lib/db.js';

export const dynamic = 'force-dynamic';

// GET /api/images/user/3  ->  the user's profile picture
export async function GET(request, { params }) {
  const { id } = await params;
  const [rows] = await pool.query(
    'SELECT profile_picture_data, profile_picture_type FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  if (rows.length === 0 || !rows[0].profile_picture_data) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(rows[0].profile_picture_data, {
    headers: {
      'Content-Type': rows[0].profile_picture_type || 'image/jpeg',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
