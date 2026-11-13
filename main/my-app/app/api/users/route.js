import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [rows] = await pool.query(
      'SELECT username FROM users ORDER BY username'
    );

    return Response.json({ usernames: rows.map((row) => row.username) });
  } catch (err) {
    console.error('Failed to load usernames:', err);
    return Response.json(
      { error: 'Could not load usernames' },
      { status: 500 }
    );
  }
}
